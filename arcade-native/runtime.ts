import {
  FONT5,
  PALETTE_U32,
  PxtImage,
  createImage,
  parseHexTemplate,
  parseImgTemplate,
} from './image';
import {
  InterpolationCurve,
  NativeAudio,
  SoundExpressionEffect,
  WaveShape,
} from './audio';

export enum SpriteFlag {
  Ghost = 1 << 0,
  AutoDestroy = 1 << 1,
  Invisible = 1 << 2,
  RelativeToCamera = 1 << 3,
  StayInScreen = 1 << 4,
  DestroyOnWall = 1 << 5,
  ShowPhysics = 1 << 6,
}

export enum ControllerButtonEvent {
  Pressed = 1,
  Released = 2,
}

class ResetAbort {
  readonly isResetAbort = true;
}

function ensurePxtArrayPolyfills(): void {
  const proto = Array.prototype as unknown as {
    removeAt?: (i: number) => unknown;
    get?: (i: number) => unknown;
  };
  if (!proto.removeAt) {
    Object.defineProperty(Array.prototype, 'removeAt', {
      value: function removeAt(this: unknown[], index: number) {
        if (index >= 0 && index < this.length) return this.splice(index, 1)[0];
        return undefined;
      },
      configurable: true,
      writable: true,
    });
  }
  if (!proto.get) {
    Object.defineProperty(Array.prototype, 'get', {
      value: function get(this: unknown[], index: number) {
        return this[index];
      },
      configurable: true,
      writable: true,
    });
  }
}

export interface SpriteEffect {
  kind: 'disintegrate' | 'ashes';
  colorPool?: number[];
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: number;
  remainMs: number;
}

interface PendingPause {
  remainMs: number;
  generation: number;
  resolve: () => void;
  reject: (err: unknown) => void;
}

type ButtonName = 'A' | 'B' | 'up' | 'down' | 'left' | 'right';

export class NativeSprite {
  x = 80;
  y = 60;
  vx = 0;
  vy = 0;
  ax = 0;
  ay = 0;
  z = 0;
  scale = 1;
  lifespan = 0;
  data: Record<string, unknown> = {};

  private _image: PxtImage;
  private _kind: number;
  private _flags = 0;
  private _destroyed = false;
  private readonly rt: NativeArcadeRuntime;

  constructor(rt: NativeArcadeRuntime, img: PxtImage, kind: number) {
    this.rt = rt;
    this._image = img;
    this._kind = kind;
  }

  get image(): PxtImage {
    return this._image;
  }
  set image(v: PxtImage) {
    this._image = v;
  }
  get width(): number {
    return this._image ? this._image.width : 0;
  }
  get height(): number {
    return this._image ? this._image.height : 0;
  }
  get left(): number {
    return this.x - this.width / 2;
  }
  set left(v: number) {
    this.x = v + this.width / 2;
  }
  get right(): number {
    return this.x + this.width / 2;
  }
  set right(v: number) {
    this.x = v - this.width / 2;
  }
  get top(): number {
    return this.y - this.height / 2;
  }
  set top(v: number) {
    this.y = v + this.height / 2;
  }
  get bottom(): number {
    return this.y + this.height / 2;
  }
  set bottom(v: number) {
    this.y = v - this.height / 2;
  }
  get flags(): number {
    return this._flags;
  }

  setPosition(x: number, y: number): void {
    this.x = x;
    this.y = y;
  }

  setVelocity(vx: number, vy: number): void {
    this.vx = vx;
    this.vy = vy;
  }

  setImage(img: PxtImage): void {
    this._image = img;
  }

  setFlag(flag: SpriteFlag, on: boolean): void {
    if (on) this._flags |= flag;
    else this._flags &= ~flag;
  }

  hasFlag(flag: SpriteFlag): boolean {
    return (this._flags & flag) !== 0;
  }

  setStayInScreen(on: boolean): void {
    this.setFlag(SpriteFlag.StayInScreen, on);
  }

  kind(): number {
    return this._kind;
  }

  setKind(kind: number): void {
    this._kind = kind;
  }

  overlapsWith(other: NativeSprite): boolean {
    if (!other || this._destroyed || other.isDestroyed()) return false;
    if (!this._image || !other._image) return false;
    if (this === other) return false;
    // The simulator truncates relative offsets in ImageMethods.overlapsWith.
    const dx = Math.trunc(other.left - this.left);
    const dy = Math.trunc(other.top - this.top);
    return this._image.overlapsWith(other._image, dx, dy);
  }

  startEffect(eff: SpriteEffect, duration = 500): void {
    this.rt.spawnEffect(this, eff, duration);
  }

  isDestroyed(): boolean {
    return this._destroyed;
  }

  destroy(eff?: SpriteEffect, duration = 250): void {
    if (this._destroyed) return;
    if (eff) this.rt.spawnEffect(this, eff, duration);
    this._destroyed = true;
    this.rt.handleSpriteDestroyed(this);
  }
}

export type GameFactory = (env: Record<string, unknown>) => Promise<void> | void;

export class NativeArcadeRuntime {
  readonly screen = createImage(160, 120);
  readonly audio = new NativeAudio();

  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly frameImg: ImageData;
  private readonly frameU32: Uint32Array;
  private factory: GameFactory | null = null;

  private generation = 0;
  private paused = false;
  private disposed = false;
  private runtimeMs = 0;
  private bgColor = 15; // MakeCode default background is black
  private camX = 0;
  private camY = 0;
  private shakeAmp = 0;
  private shakeRemainMs = 0;

  private allSprites: NativeSprite[] = [];
  private particles: Particle[] = [];
  private pendingPauses: PendingPause[] = [];
  private updateHandlers: (() => void)[] = [];
  private paintHandlers: (() => void)[] = [];
  private createdHandlers = new Map<number, ((s: NativeSprite) => void)[]>();
  private destroyedHandlers = new Map<number, ((s: NativeSprite) => void)[]>();
  private overlapHandlers: { a: number; b: number; cb: (sa: NativeSprite, sb: NativeSprite) => void }[] = [];
  private controlledSprites: { sprite: NativeSprite; vx: number; vy: number }[] = [];

  private bulletBatch?: { activeCount(): number; collisionProxyCount(): number };
  private nextKindId = 10;
  private spriteKindObj: Record<string, number | ((() => number))> = {};

  private keyState: Record<ButtonName, boolean> = {
    A: false,
    B: false,
    up: false,
    down: false,
    left: false,
    right: false,
  };
  private virtualState: Record<ButtonName, boolean> = {
    A: false,
    B: false,
    up: false,
    down: false,
    left: false,
    right: false,
  };
  private gamepadState: Record<ButtonName, boolean> = {
    A: false,
    B: false,
    up: false,
    down: false,
    left: false,
    right: false,
  };
  private prevPressed: Record<ButtonName, boolean> = {
    A: false,
    B: false,
    up: false,
    down: false,
    left: false,
    right: false,
  };
  private buttonListeners: Record<ButtonName, { pressed: (() => void)[]; released: (() => void)[] }> = {
    A: { pressed: [], released: [] },
    B: { pressed: [], released: [] },
    up: { pressed: [], released: [] },
    down: { pressed: [], released: [] },
    left: { pressed: [], released: [] },
    right: { pressed: [], released: [] },
  };

  private rafId: number | null = null;
  private lastRafTime = 0;
  private resetPending = false;
  private onUiButtonChange?: (btn: ButtonName, pressed: boolean) => void;

  // Perf metrics for diagnostics
  private perfFrameDeltas: number[] = [];
  private perfWorkSamples: number[] = [];
  private lastRenderStamp = 0;
  private frameCounter = 0;

  constructor(canvas: HTMLCanvasElement, onUiButtonChange?: (btn: ButtonName, pressed: boolean) => void) {
    ensurePxtArrayPolyfills();
    this.canvas = canvas;
    this.canvas.width = 160;
    this.canvas.height = 120;
    const ctx = this.canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Unable to acquire 2D context');
    this.ctx = ctx;
    this.frameImg = ctx.createImageData(160, 120);
    this.frameU32 = new Uint32Array(this.frameImg.data.buffer);
    this.onUiButtonChange = onUiButtonChange;
    this.initSpriteKinds();
  }

  private initSpriteKinds(): void {
    this.nextKindId = 10;
    this.spriteKindObj = {
      Player: 1,
      Projectile: 2,
      Food: 3,
      Enemy: 4,
      create: () => ++this.nextKindId,
    };
  }

  private makeButtonApi(name: ButtonName) {
    return {
      isPressed: () => this.isButtonPressed(name),
      onEvent: (ev: ControllerButtonEvent, cb: () => void) => {
        if (ev === ControllerButtonEvent.Pressed) this.buttonListeners[name].pressed.push(cb);
        else if (ev === ControllerButtonEvent.Released) this.buttonListeners[name].released.push(cb);
      },
    };
  }

  isButtonPressed(name: ButtonName): boolean {
    return Boolean(this.keyState[name] || this.virtualState[name] || this.gamepadState[name]);
  }

  setVirtualButton(name: ButtonName, pressed: boolean): void {
    if (this.virtualState[name] === pressed) return;
    this.virtualState[name] = pressed;
    if (pressed) this.audio.resumeOnGesture();
    this.syncButtonEdge(name);
  }

  setKeyboardButton(name: ButtonName, pressed: boolean): void {
    if (this.keyState[name] === pressed) return;
    this.keyState[name] = pressed;
    if (pressed) this.audio.resumeOnGesture();
    this.syncButtonEdge(name);
  }

  clearAllInputs(): void {
    (['A', 'B', 'up', 'down', 'left', 'right'] as ButtonName[]).forEach(name => {
      this.keyState[name] = false;
      this.virtualState[name] = false;
      this.gamepadState[name] = false;
      this.syncButtonEdge(name);
    });
  }

  private syncButtonEdge(name: ButtonName): void {
    const now = this.isButtonPressed(name);
    const prev = this.prevPressed[name];
    if (now === prev) return;
    this.prevPressed[name] = now;
    this.onUiButtonChange?.(name, now);
    if (this.paused) return;
    const list = now ? this.buttonListeners[name].pressed : this.buttonListeners[name].released;
    for (let i = 0; i < list.length; i++) list[i]();
  }

  private pollGamepad(): void {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return;
    const pads = navigator.getGamepads();
    if (!pads) return;
    let A = false, B = false, up = false, down = false, left = false, right = false;
    for (let i = 0; i < pads.length; i++) {
      const gp = pads[i];
      if (!gp || !gp.buttons) continue;
      if (gp.buttons[0]?.pressed) A = true;
      if (gp.buttons[1]?.pressed) B = true;
      if (gp.buttons[12]?.pressed || (gp.axes[1] ?? 0) < -0.5) up = true;
      if (gp.buttons[13]?.pressed || (gp.axes[1] ?? 0) > 0.5) down = true;
      if (gp.buttons[14]?.pressed || (gp.axes[0] ?? 0) < -0.5) left = true;
      if (gp.buttons[15]?.pressed || (gp.axes[0] ?? 0) > 0.5) right = true;
    }
    const next: Record<ButtonName, boolean> = { A, B, up, down, left, right };
    (['A', 'B', 'up', 'down', 'left', 'right'] as ButtonName[]).forEach(name => {
      if (this.gamepadState[name] !== next[name]) {
        this.gamepadState[name] = next[name];
        this.syncButtonEdge(name);
      }
    });
  }

  private resetStateForReboot(): void {
    this.generation++;
    const gen = this.generation;
    const oldPauses = this.pendingPauses;
    this.pendingPauses = [];
    for (const p of oldPauses) {
      if (p.generation !== gen) p.reject(new ResetAbort());
    }

    this.audio.stopAll();
    this.bulletBatch = undefined;
    this.runtimeMs = 0;
    this.bgColor = 15;
    this.camX = 0;
    this.camY = 0;
    this.shakeAmp = 0;
    this.shakeRemainMs = 0;
    this.allSprites = [];
    this.particles = [];
    this.updateHandlers = [];
    this.paintHandlers = [];
    this.createdHandlers.clear();
    this.destroyedHandlers.clear();
    this.overlapHandlers = [];
    this.controlledSprites = [];
    for (const name of ['A', 'B', 'up', 'down', 'left', 'right'] as ButtonName[]) {
      this.buttonListeners[name].pressed = [];
      this.buttonListeners[name].released = [];
    }
    this.initSpriteKinds();
    this.screen.fill(this.bgColor);
  }

  // Settings survive an Arcade reset even if the browser denies local storage.
  private readonly transientSettings = new Map<string, string | null>();

  private rogueValidator?: (data: number[], offset: number) => boolean;

  canResumeRogue(data: number[], offset: number): boolean {
    return this.rogueValidator?.(data, offset) === true;
  }

  storedRecord(id: string): number[] | null {
    return this.arcadeSettings().readNumberArray(id);
  }

  reloadImportedRecords(): void {
    this.transientSettings.clear();
    this.clearAllInputs();
    this.reset();
  }

  private arcadeSettings() {
    const key = (id: string) => 'arcade.boss-rush.' + id;
    const read = (id: string): number[] | null => {
      try {
        const raw = this.transientSettings.has(id)
          ? this.transientSettings.get(id) : globalThis.localStorage?.getItem(key(id));
        if (!raw || raw.length > 4096) return null;
        const value = JSON.parse(raw);
        return Array.isArray(value) && value.every(Number.isFinite) ? value : null;
      } catch { return null; }
    };
    const store = (id: string, value: string | null) => {
      try {
        if (value === null) globalThis.localStorage.removeItem(key(id));
        else globalThis.localStorage.setItem(key(id), value);
        this.transientSettings.delete(id);
      } catch { this.transientSettings.set(id, value); }
    };
    return {
      exists: (id: string) => read(id) !== null,
      readNumberArray: read,
      writeNumberArray: (id: string, values: number[]) => store(id, JSON.stringify(values)),
      remove: (id: string) => store(id, null),
    };
  }

  private buildEnv(): Record<string, unknown> {
    const pxtMath = Object.create(Math);
    pxtMath.idiv = (a: number, b: number) => ((a | 0) / (b | 0)) | 0;

    const pause = (ms: number): Promise<void> => {
      const gen = this.generation;
      const delay = Math.max(0, Number(ms) || 0);
      return new Promise((resolve, reject) => {
        this.pendingPauses.push({ remainMs: delay, generation: gen, resolve, reject });
      });
    };

    const runInParallel = (fn: () => unknown): void => {
      try {
        const res = fn();
        if (res && typeof (res as Promise<unknown>).catch === 'function') {
          (res as Promise<unknown>).catch(err => {
            if (err && (err as ResetAbort).isResetAbort) return;
            console.error('[NativeArcade runInParallel]', err);
          });
        }
      } catch (err) {
        if (err && (err as ResetAbort).isResetAbort) return;
        console.error('[NativeArcade runInParallel]', err);
      }
    };

    const numberFormat = { UInt8LE: 2, UInt16LE: 4 };
    const env: Record<string, unknown> = {
      settings: this.arcadeSettings(),
      registerRogueValidator: (fn: (data: number[], offset: number) => boolean) => {
        this.rogueValidator = fn;
      },
      Math: pxtMath,
      randint: (min: number, max: number) => {
        const a = Math.ceil(min);
        const b = Math.floor(max);
        return a >= b ? a : a + Math.floor(Math.random() * (b - a + 1));
      },
      img: parseImgTemplate,
      hex: parseHexTemplate,
      pause,
      screen: this.screen,
      Image: PxtImage,
      Sprite: NativeSprite,
      SpriteFlag: {
        Ghost: SpriteFlag.Ghost,
        AutoDestroy: SpriteFlag.AutoDestroy,
        Invisible: SpriteFlag.Invisible,
        RelativeToCamera: SpriteFlag.RelativeToCamera,
        StayInScreen: SpriteFlag.StayInScreen,
        DestroyOnWall: SpriteFlag.DestroyOnWall,
        ShowPhysics: SpriteFlag.ShowPhysics,
      },
      ControllerButtonEvent: {
        Pressed: ControllerButtonEvent.Pressed,
        Released: ControllerButtonEvent.Released,
      },
      WaveShape: {
        Sine: WaveShape.Sine,
        Sawtooth: WaveShape.Sawtooth,
        Triangle: WaveShape.Triangle,
        Square: WaveShape.Square,
        Noise: WaveShape.Noise,
      },
      InterpolationCurve: {
        Linear: InterpolationCurve.Linear,
        Curve: InterpolationCurve.Curve,
        Logarithmic: InterpolationCurve.Logarithmic,
      },
      SoundExpressionEffect: {
        None: SoundExpressionEffect.None,
        Vibrato: SoundExpressionEffect.Vibrato,
        Tremolo: SoundExpressionEffect.Tremolo,
        Warble: SoundExpressionEffect.Warble,
      },
      SpriteKind: this.spriteKindObj,
      registerBulletBatch: (batch: NativeArcadeRuntime['bulletBatch']) => {
        this.bulletBatch = batch;
      },
      image: {
        create: createImage,
        font5: FONT5,
        width: () => this.screen.width,
        height: () => this.screen.height,
      },
      scene: {
        setBackgroundColor: (c: number) => {
          this.bgColor = c & 15;
        },
        centerCameraAt: (x: number, y: number) => {
          this.camX = Math.round(x - 80);
          this.camY = Math.round(y - 60);
        },
        cameraShake: (amp = 4, ms = 500) => {
          this.shakeAmp = Math.max(this.shakeAmp, Number(amp) || 0);
          this.shakeRemainMs = Math.max(this.shakeRemainMs, Number(ms) || 0);
        },
      },
      effects: {
        disintegrate: { kind: 'disintegrate' } as SpriteEffect,
        ashes: { kind: 'ashes' } as SpriteEffect,
      },
      sprites: {
        create: (img: PxtImage, kind = 0) => {
          const sp = new NativeSprite(this, img, kind);
          this.allSprites.push(sp);
          const handlers = this.createdHandlers.get(kind);
          if (handlers) {
            for (let i = 0; i < handlers.length; i++) handlers[i](sp);
          }
          return sp;
        },
        createProjectileFromSprite: (img: PxtImage, src: NativeSprite, vx: number, vy: number) => {
          const kind = (this.spriteKindObj.Projectile as number) || 2;
          const sp = new NativeSprite(this, img, kind);
          sp.setPosition(src ? src.x : 80, src ? src.y : 60);
          sp.setVelocity(vx, vy);
          sp.setFlag(SpriteFlag.AutoDestroy, true);
          this.allSprites.push(sp);
          const handlers = this.createdHandlers.get(kind);
          if (handlers) {
            for (let i = 0; i < handlers.length; i++) handlers[i](sp);
          }
          return sp;
        },
        allOfKind: (kind: number) => this.allSprites.filter(s => !s.isDestroyed() && s.kind() === kind),
        onCreated: (kind: number, cb: (s: NativeSprite) => void) => {
          let list = this.createdHandlers.get(kind);
          if (!list) {
            list = [];
            this.createdHandlers.set(kind, list);
          }
          list.push(cb);
        },
        onDestroyed: (kind: number, cb: (s: NativeSprite) => void) => {
          let list = this.destroyedHandlers.get(kind);
          if (!list) {
            list = [];
            this.destroyedHandlers.set(kind, list);
          }
          list.push(cb);
        },
        onOverlap: (a: number, b: number, cb: (sa: NativeSprite, sb: NativeSprite) => void) => {
          this.overlapHandlers.push({ a, b, cb });
        },
      },
      controller: {
        A: this.makeButtonApi('A'),
        B: this.makeButtonApi('B'),
        up: this.makeButtonApi('up'),
        down: this.makeButtonApi('down'),
        left: this.makeButtonApi('left'),
        right: this.makeButtonApi('right'),
        moveSprite: (sprite: NativeSprite, vx = 100, vy = 100) => {
          const previous = this.controlledSprites.find(entry => entry.sprite === sprite);
          if (previous) {
            if (previous.vx && !vx) sprite.vx = 0;
            if (previous.vy && !vy) sprite.vy = 0;
            this.controlledSprites.splice(this.controlledSprites.indexOf(previous), 1);
          }
          if (sprite && (vx || vy)) this.controlledSprites.push({ sprite, vx, vy });
        },
      },
      music: this.audio.api,
      NumberFormat: numberFormat,
      control: {
        deviceDalVersion: () => 'sim',
        createBuffer: (size: number) => {
          const bytes = new Uint8Array(size);
          const view = new DataView(bytes.buffer);
          return Object.assign(bytes, {
            setNumber(format: number, offset: number, value: number): void {
              if (format === numberFormat.UInt8LE) view.setUint8(offset, value);
              else if (format === numberFormat.UInt16LE) view.setUint16(offset, value, true);
              else throw new RangeError('Unsupported MakeCode number format: ' + format);
            },
          });
        },
        runInParallel,
      },
      game: {
        runtime: () => Math.round(this.runtimeMs),
        onUpdate: (cb: () => void) => {
          this.updateHandlers.push(cb);
        },
        onPaint: (cb: () => void) => {
          this.paintHandlers.push(cb);
        },
        reset: () => {
          this.resetPending = true;
        },
      },
    };
    return env;
  }

  handleSpriteDestroyed(sp: NativeSprite): void {
    const idx = this.allSprites.indexOf(sp);
    if (idx >= 0) this.allSprites.splice(idx, 1);
    const controlled = this.controlledSprites.findIndex(entry => entry.sprite === sp);
    if (controlled >= 0) this.controlledSprites.splice(controlled, 1);
    const list = this.destroyedHandlers.get(sp.kind());
    if (list) {
      for (let i = 0; i < list.length; i++) list[i](sp);
    }
  }

  spawnEffect(sp: NativeSprite, eff: SpriteEffect, durationMs: number): void {
    const img = sp.image;
    const count = eff.kind === 'disintegrate' ? 16 : 8;
    const dur = Math.max(40, durationMs || 150);
    for (let i = 0; i < count; i++) {
      let c = 1;
      if (img && img.width > 0 && img.height > 0) {
        for (let t = 0; t < 4; t++) {
          const rx = Math.floor(Math.random() * img.width);
          const ry = Math.floor(Math.random() * img.height);
          const px = img.getPixel(rx, ry);
          if (px) { c = px; break; }
        }
      }
      const speed = eff.kind === 'disintegrate' ? 45 + Math.random() * 55 : 20 + Math.random() * 35;
      const ang = Math.random() * Math.PI * 2;
      this.particles.push({
        x: sp.left + Math.random() * Math.max(1, sp.width),
        y: sp.top + Math.random() * Math.max(1, sp.height),
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        color: c,
        remainMs: dur * (0.5 + Math.random() * 0.6),
      });
    }
  }

  start(factory: GameFactory): void {
    this.factory = factory;
    this.boot();
    if (this.rafId === null) {
      this.lastRafTime = performance.now();
      this.lastRenderStamp = this.lastRafTime;
      const tick = (now: number) => {
        if (this.disposed) return;
        this.rafId = requestAnimationFrame(tick);
        this.onAnimationFrame(now);
      };
      this.rafId = requestAnimationFrame(tick);
    }
  }

  private boot(): void {
    this.resetStateForReboot();
    if (!this.factory) return;
    try {
      const p = this.factory(this.buildEnv());
      if (p && typeof (p as Promise<void>).catch === 'function') {
        (p as Promise<void>).catch(err => {
          if (err && (err as ResetAbort).isResetAbort) return;
          console.error('[NativeArcade mountGame]', err);
        });
      }
    } catch (err) {
      if (err && (err as ResetAbort).isResetAbort) return;
      console.error('[NativeArcade mountGame]', err);
    }
  }

  reset(): void {
    this.paused = false;
    this.audio.setPaused(false);
    this.resetPending = false;
    this.boot();
  }

  setPaused(next: boolean): void {
    this.paused = Boolean(next);
    this.audio.setPaused(this.paused);
    if (!this.paused) {
      this.lastRafTime = performance.now();
    }
  }

  isPaused(): boolean {
    return this.paused;
  }

  private onAnimationFrame(now: number): void {
    if (this.paused) {
      this.lastRafTime = now;
      return;
    }
    const elapsed = now - this.lastRafTime;
    this.lastRafTime = now;
    const dtMs = Math.min(50, Math.max(0, elapsed));
    if (dtMs <= 0) return;

    const workStart = performance.now();
    this.stepFrame(dtMs);
    const workEnd = performance.now();

    if (this.lastRenderStamp > 0) {
      this.perfFrameDeltas.push(workEnd - this.lastRenderStamp);
      if (this.perfFrameDeltas.length > 240) this.perfFrameDeltas.shift();
    }
    this.lastRenderStamp = workEnd;
    this.perfWorkSamples.push(workEnd - workStart);
    if (this.perfWorkSamples.length > 240) this.perfWorkSamples.shift();
    this.frameCounter++;

    if (this.resetPending) {
      this.resetPending = false;
      this.boot();
    }
  }

  private stepFrame(dtMs: number): void {
    this.runtimeMs += dtMs;
    const dtSec = dtMs / 1000;

    this.pollGamepad();

    // Advance pending pause() coroutines
    if (this.pendingPauses.length > 0) {
      const gen = this.generation;
      const due: PendingPause[] = [];
      let keep = 0;
      for (let i = 0; i < this.pendingPauses.length; i++) {
        const p = this.pendingPauses[i];
        if (p.generation !== gen) continue;
        p.remainMs -= dtMs;
        if (p.remainMs <= 0) due.push(p);
        else this.pendingPauses[keep++] = p;
      }
      this.pendingPauses.length = keep;
      for (let i = 0; i < due.length; i++) due[i].resolve();
    }

    // Apply controller.moveSprite
    for (let i = 0; i < this.controlledSprites.length; i++) {
      const { sprite, vx, vy } = this.controlledSprites[i];
      if (sprite.isDestroyed()) continue;
      let dx = 0;
      let dy = 0;
      if (this.isButtonPressed('left')) dx -= 1;
      if (this.isButtonPressed('right')) dx += 1;
      if (this.isButtonPressed('up')) dy -= 1;
      if (this.isButtonPressed('down')) dy += 1;
      // Arcade normalizes two-axis input in 8-bit fractional units.
      const unit = vx && vy && dx && dy ? Math.trunc(256 * Math.SQRT1_2) : 256;
      if (vx) sprite.vx = Math.imul(dx * unit, vx) / 256;
      if (vy) sprite.vy = Math.imul(dy * unit, vy) / 256;
    }

    // Integrate physics + lifespan + StayInScreen + AutoDestroy
    const camLeft = this.camX;
    const camTop = this.camY;
    for (let i = this.allSprites.length - 1; i >= 0; i--) {
      const s = this.allSprites[i];
      if (s.isDestroyed()) continue;
      if (s.ax) s.vx += s.ax * dtSec;
      if (s.ay) s.vy += s.ay * dtSec;
      if (s.vx) s.x += s.vx * dtSec;
      if (s.vy) s.y += s.vy * dtSec;

      if (s.hasFlag(SpriteFlag.StayInScreen)) {
        const baseX = s.hasFlag(SpriteFlag.RelativeToCamera) ? 0 : camLeft;
        const baseY = s.hasFlag(SpriteFlag.RelativeToCamera) ? 0 : camTop;
        const hw = s.width / 2;
        const hh = s.height / 2;
        if (s.x < baseX + hw) s.x = baseX + hw;
        else if (s.x > baseX + 160 - hw) s.x = baseX + 160 - hw;
        if (s.y < baseY + hh) s.y = baseY + hh;
        else if (s.y > baseY + 120 - hh) s.y = baseY + 120 - hh;
      }

      if (s.lifespan > 0) {
        s.lifespan -= dtMs;
        if (s.lifespan <= 0) {
          s.destroy();
          continue;
        }
      }

      if (s.hasFlag(SpriteFlag.AutoDestroy)) {
        const baseX = s.hasFlag(SpriteFlag.RelativeToCamera) ? 0 : camLeft;
        const baseY = s.hasFlag(SpriteFlag.RelativeToCamera) ? 0 : camTop;
        if (s.right < baseX || s.left > baseX + 160 || s.bottom < baseY || s.top > baseY + 120) {
          s.destroy();
          continue;
        }
      }
    }

    // Run game.onUpdate callbacks
    for (let i = 0; i < this.updateHandlers.length; i++) {
      this.updateHandlers[i]();
    }

    // Run sprites.onOverlap handlers
    for (let h = 0; h < this.overlapHandlers.length; h++) {
      const { a, b, cb } = this.overlapHandlers[h];
      const list = this.allSprites;
      for (let i = 0; i < list.length; i++) {
        const sa = list[i];
        if (sa.isDestroyed() || sa.kind() !== a || sa.hasFlag(SpriteFlag.Ghost)) continue;
        for (let j = 0; j < list.length; j++) {
          const sb = list[j];
          if (sb === sa || sb.isDestroyed() || sb.kind() !== b || sb.hasFlag(SpriteFlag.Ghost)) continue;
          if (sa.right <= sb.left || sa.left >= sb.right || sa.bottom <= sb.top || sa.top >= sb.bottom) continue;
          if (sa.overlapsWith(sb)) cb(sa, sb);
          if (sa.isDestroyed()) break;
        }
      }
    }

    // Render frame into 160x120 indexed screen
    this.screen.fill(this.bgColor);

    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeRemainMs > 0) {
      this.shakeRemainMs -= dtMs;
      const amp = this.shakeAmp;
      shakeX = Math.round((Math.random() * 2 - 1) * amp);
      shakeY = Math.round((Math.random() * 2 - 1) * amp);
      if (this.shakeRemainMs <= 0) {
        this.shakeAmp = 0;
        this.shakeRemainMs = 0;
      }
    }

    const drawList = this.allSprites
      .filter(s => !s.isDestroyed() && !s.hasFlag(SpriteFlag.Invisible) && s.image)
      .sort((p, q) => p.z - q.z);

    const effCamX = this.camX + shakeX;
    const effCamY = this.camY + shakeY;

    // Sprite.__drawCore floors the offset after camera subtraction. Rounding
    // here makes odd-width sprites oscillate against a rounded camera.
    // MakeCode: game.onPaint (z = -20) draws after background sprites (z < -20) and before foreground sprites (z >= -20)
    let spriteIdx = 0;
    while (spriteIdx < drawList.length && drawList[spriteIdx].z < -20) {
      const s = drawList[spriteIdx++];
      const rel = s.hasFlag(SpriteFlag.RelativeToCamera);
      const dx = Math.floor(s.left - (rel ? 0 : effCamX));
      const dy = Math.floor(s.top - (rel ? 0 : effCamY));
      this.screen.drawTransparentImage(s.image, dx, dy);
    }

    for (let i = 0; i < this.paintHandlers.length; i++) {
      this.paintHandlers[i]();
    }

    while (spriteIdx < drawList.length) {
      const s = drawList[spriteIdx++];
      const rel = s.hasFlag(SpriteFlag.RelativeToCamera);
      const dx = Math.floor(s.left - (rel ? 0 : effCamX));
      const dy = Math.floor(s.top - (rel ? 0 : effCamY));
      this.screen.drawTransparentImage(s.image, dx, dy);
    }

    // Update & render particles
    if (this.particles.length > 0) {
      let keepP = 0;
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.remainMs -= dtMs;
        if (p.remainMs <= 0) continue;
        p.x += p.vx * dtSec;
        p.y += p.vy * dtSec;
        this.screen.setPixel(Math.round(p.x - effCamX), Math.round(p.y - effCamY), p.color);
        this.particles[keepP++] = p;
      }
      this.particles.length = keepP;
    }


    // Blit indexed pixels -> Canvas ImageData (direct Uint32 palette lookup)
    const src = this.screen.data;
    const dst = this.frameU32;
    const len = src.length;
    for (let i = 0; i < len; i++) {
      dst[i] = PALETTE_U32[src[i] & 15];
    }
    this.ctx.putImageData(this.frameImg, 0, 0);
  }

  get renderedFrames() {
    return this.frameCounter;
  }

  getBulletCount() {
    const { PlayerBullet, BossBullet, RasterBulletBatch } = this.spriteKindObj;
    // Never report a partial count when an older game module lacks the bridge.
    if (RasterBulletBatch && !this.bulletBatch) return null;
    let count = 0;
    for (const sprite of this.allSprites) {
      const kind = sprite.kind();
      if (kind === PlayerBullet || kind === BossBullet) count++;
    }
    // A nearby raster bullet also has one invisible BossBullet collision proxy.
    if (this.bulletBatch) count += this.bulletBatch.activeCount() - this.bulletBatch.collisionProxyCount();
    return count;
  }

  getPerfStats() {
    const deltas = this.perfFrameDeltas;
    const works = this.perfWorkSamples;
    const sorted = [...deltas].sort((a, b) => a - b);
    const meanDelta = deltas.length ? deltas.reduce((a, b) => a + b, 0) / deltas.length : 0;
    const p95Delta = sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] : 0;
    const maxDelta = sorted.length ? sorted[sorted.length - 1] : 0;
    const avgWork = works.length ? works.reduce((a, b) => a + b, 0) / works.length : 0;
    return {
      frameCounter: this.frameCounter,
      fps: meanDelta > 0 ? Number((1000 / meanDelta).toFixed(2)) : 0,
      meanDeltaMs: Number(meanDelta.toFixed(2)),
      p95DeltaMs: Number(p95Delta.toFixed(2)),
      maxDeltaMs: Number(maxDelta.toFixed(2)),
      avgWorkMs: Number(avgWork.toFixed(2)),
      spriteCount: this.allSprites.length,
    };
  }

  dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.generation++;
    const oldPauses = this.pendingPauses;
    this.pendingPauses = [];
    for (const p of oldPauses) p.reject(new ResetAbort());
    this.audio.dispose();
    this.allSprites = [];
    this.particles = [];
  }
}

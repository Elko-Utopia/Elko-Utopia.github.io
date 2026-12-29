import { takeArcadeAudio } from './arcade-audio-entry.js';
import { bindBossSaves } from './boss-rush-saves';
import { bindArcadeRecording } from './arcade-recording';
import fullscreenStyle from './arcade-fullscreen.css?raw';
import nativeStyle from './arcade-native.css?raw';
import { NativeArcadeRuntime } from './runtime';
import { installArcadeLayout } from './arcade-layout.js';

function ensureStyleTag() {
  if (document.getElementById('portfolio-arcade-native-style')) return;
  const style = document.createElement('style');
  style.id = 'portfolio-arcade-native-style';
  style.textContent = nativeStyle + fullscreenStyle;
  document.head.append(style);
}

const KEY_TO_BTN = {
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  KeyZ: 'A',
  KeyJ: 'A',
  Space: 'A',
  Enter: 'A',
  KeyX: 'B',
  KeyK: 'B',
  ShiftLeft: 'B',
  ShiftRight: 'B',
};

export async function mountNativeArcadePlayer({
  screen,
  nativeUrl,
  gameId,
  title,
  text,
  layout,
  onSaveLayout,
  audio,
  signal,
  onStatus,
  onReady,
}) {
  ensureStyleTag();
  onStatus(text.loading);

  const wrap = document.createElement('div');
  wrap.id = 'wrap';
  wrap.className = 'arcade-native-wrap';
  wrap.innerHTML = `
    <div class="game-player">
      <div class="game-embed">
        <canvas id="game-screen" width="160" height="120" tabindex="0" role="application" aria-label=""></canvas>
      </div>
      <div class="game-sys-button-group">
        <button type="button" class="game-sys-button game-pause-button no-select"></button>
        <button type="button" class="game-sys-button game-reset-button no-select">
          <svg class="game-reset-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
        </button>
      </div>
      <div id="game-buttons-container" class="game-buttons">
        <svg xmlns="http://www.w3.org/2000/svg" class="game-button-svg" viewBox="0 0 40 40" width="200px" height="200px">
          <circle class="button-b" cx="13" cy="28" r="9" />
          <text class="label-b no-select" x="13" y="28" text-anchor="middle" dy="2.5" font-size="8">X</text>
          <circle class="button-a" cx="28" cy="12.5" r="9" />
          <text class="label-a no-select" x="28" y="12.5" text-anchor="middle" dy="2.5" font-size="8">Z</text>
        </svg>
      </div>
      <div id="joystick-container" class="game-joystick">
        <svg xmlns="http://www.w3.org/2000/svg" class="game-joystick-svg" viewBox="0 0 40 40" width="200px" height="200px">
          <circle class="joystick-background" cx="20" cy="20" r="16" />
          <rect class="dpad-up" x="16" y="6" width="8" height="12" rx="2" />
          <rect class="dpad-down" x="16" y="22" width="8" height="12" rx="2" />
          <rect class="dpad-right" x="22" y="16" width="12" height="8" ry="2" />
          <rect class="dpad-left" x="6" y="16" width="12" height="8" ry="2" />
          <circle cx="20" cy="20" r="6" />
          <circle class="joystick-handle" cx="20" cy="20" r="6" />
        </svg>
      </div>
    </div>
  `;

  const canvas = wrap.querySelector('#game-screen');
  canvas.setAttribute('aria-label', title || 'Game');
  const group = wrap.querySelector('.game-sys-button-group');
  const tools = screen.closest('arcade-player').querySelector('[data-tools]');
  const pauseBtn = wrap.querySelector('.game-pause-button');
  const resetBtn = wrap.querySelector('.game-reset-button');
  resetBtn.title = text.reset;
  resetBtn.setAttribute('aria-label', text.reset);

  const btnA = wrap.querySelector('.button-a');
  const btnB = wrap.querySelector('.button-b');
  const joy = wrap.querySelector('.game-joystick');
  const dpadUp = wrap.querySelector('.dpad-up');
  const dpadDown = wrap.querySelector('.dpad-down');
  const dpadLeft = wrap.querySelector('.dpad-left');
  const dpadRight = wrap.querySelector('.dpad-right');
  const joyHandle = wrap.querySelector('.joystick-handle');

  const runtime = new NativeArcadeRuntime(canvas, (btn, pressed) => {
    if (btn === 'A') btnA.classList.toggle('pressed', pressed);
    else if (btn === 'B') btnB.classList.toggle('pressed', pressed);
    else if (btn === 'up') dpadUp.classList.toggle('active', pressed);
    else if (btn === 'down') dpadDown.classList.toggle('active', pressed);
    else if (btn === 'left') dpadLeft.classList.toggle('active', pressed);
    else if (btn === 'right') dpadRight.classList.toggle('active', pressed);
  });

  // Expose runtime handle on screen container for diagnostics/benchmarking
  screen.__nativeRuntime = runtime;

  const updatePauseUi = paused => {
    pauseBtn.textContent = paused ? text.resume : text.pause;
    pauseBtn.setAttribute('aria-pressed', String(paused));
  };
  updatePauseUi(false);

  pauseBtn.addEventListener('click', () => {
    runtime.setPaused(!runtime.isPaused());
    updatePauseUi(runtime.isPaused());
  }, { signal });

  resetBtn.addEventListener('click', () => {
    runtime.audio.resumeOnGesture();
    updatePauseUi(false);
    runtime.reset();
    canvas.focus();
  }, { signal });

  // Track physical keys separately when multiple bindings share a direction.
  const heldCodes = new Set();
  window.addEventListener('keydown', event => {
    if (wrap.querySelector('.arcade-editing') || event.target?.closest?.('.boss-saves, .arcade-page-actions, .arcade-bottom-actions')) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const btn = KEY_TO_BTN[event.code];
    if (!btn) return;
    event.preventDefault();
    heldCodes.add(event.code);
    runtime.setKeyboardButton(btn, true);
  }, { signal });

  window.addEventListener('keyup', event => {
    const btn = KEY_TO_BTN[event.code];
    if (!btn) return;
    heldCodes.delete(event.code);
    for (const code of heldCodes) if (KEY_TO_BTN[code] === btn) return;
    runtime.setKeyboardButton(btn, false);
  }, { signal });

  window.addEventListener('blur', () => {
    heldCodes.clear();
    joyPointer = null;
    runtime.clearAllInputs();
    setJoyDirs(0, 0);
  }, { signal });

  // Virtual A / B buttons (pointer capture for crisp touch/mouse release)
  function bindActionButton(el, btnName) {
    let activePointer = null;
    const release = () => {
      if (activePointer === null) return;
      activePointer = null;
      runtime.setVirtualButton(btnName, false);
    };
    el.addEventListener('pointerdown', e => {
      if (wrap.querySelector('.arcade-editing')) return;
      e.preventDefault();
      activePointer = e.pointerId;
      el.setPointerCapture?.(e.pointerId);
      runtime.setVirtualButton(btnName, true);
    }, { signal });
    el.addEventListener('pointerup', e => { if (e.pointerId === activePointer) release(); }, { signal });
    el.addEventListener('lostpointercapture', e => { if (e.pointerId === activePointer) release(); }, { signal });
    el.addEventListener('pointercancel', e => { if (e.pointerId === activePointer) release(); }, { signal });
  }
  bindActionButton(btnA, 'A');
  bindActionButton(btnB, 'B');

  // Virtual 8-way D-pad joystick
  let joyPointer = null;
  const setJoyDirs = (dx, dy) => {
    const dead = 0.28;
    runtime.setVirtualButton('left', dx < -dead);
    runtime.setVirtualButton('right', dx > dead);
    runtime.setVirtualButton('up', dy < -dead);
    runtime.setVirtualButton('down', dy > dead);
    if (joyHandle) {
      joyHandle.setAttribute('cx', String(20 + dx * 6));
      joyHandle.setAttribute('cy', String(20 + dy * 6));
    }
  };
  const updateJoyFromEvent = e => {
    const rect = joy.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.max(1, Math.min(rect.width, rect.height) * 0.4);
    let dx = (e.clientX - cx) / radius;
    let dy = (e.clientY - cy) / radius;
    const mag = Math.hypot(dx, dy);
    if (mag > 1) {
      dx /= mag;
      dy /= mag;
    }
    setJoyDirs(dx, dy);
  };
  joy.addEventListener('pointerdown', e => {
    if (joyPointer !== null || wrap.querySelector('.arcade-editing')) return;
    e.preventDefault();
    joyPointer = e.pointerId;
    joy.setPointerCapture?.(e.pointerId);
    updateJoyFromEvent(e);
  }, { signal });
  joy.addEventListener('pointermove', e => {
    if (e.pointerId === joyPointer) updateJoyFromEvent(e);
  }, { signal });
  const endJoy = e => {
    if (e.pointerId !== joyPointer) return;
    joyPointer = null;
    setJoyDirs(0, 0);
  };
  joy.addEventListener('pointerup', endJoy, { signal });
  joy.addEventListener('pointercancel', endJoy, { signal });
  joy.addEventListener('lostpointercapture', endJoy, { signal });

  screen.replaceChildren(wrap);
  installArcadeLayout(group, text, location.origin, layout, msg => {
    if (msg?.type === 'portfolio-arcade:layout') onSaveLayout(msg.layout);
  });

  const editBtn = group.querySelector('.arcade-layout-edit');
  editBtn.textContent = document.documentElement.lang.startsWith('zh') ? '布局' : 'Layout';
  editBtn.title = text.editLayout;
  resetBtn.textContent = text.reset;
  const toolButtons = [pauseBtn, resetBtn, editBtn];
  tools.querySelector('[data-run-tools]').append(pauseBtn, resetBtn);
  const viewTools = tools.querySelector('[data-view-tools]');
  viewTools.prepend(editBtn);

  let debugTimer;
  if (gameId === 'boss-rush') {
    const stats = document.createElement('div');
    stats.className = 'arcade-stats';
    stats.innerHTML = `<span><b>–</b> FPS</span><span>${text.bullets} <b>–</b></span>`;
    const [rate, count] = stats.querySelectorAll('b');
    const wide = matchMedia('(min-width: 640px) and (min-aspect-ratio: 135/100)');
    const footer = screen.closest('arcade-player').querySelector('.arcade-bottom-actions');
    const place = () => wide.matches ? viewTools.append(stats) : footer.insertBefore(stats, footer.lastElementChild);
    place();
    wide.addEventListener('change', place, { signal });
    toolButtons.push(stats);
    let lastTime = performance.now(), lastFrames = runtime.renderedFrames;
    debugTimer = setInterval(() => {
      const now = performance.now();
      const frames = runtime.renderedFrames;
      rate.textContent = runtime.isPaused() ? '0' : Math.round((frames - lastFrames) * 1000 / Math.max(1, now - lastTime));
      count.textContent = runtime.getBulletCount() ?? '–';
      lastTime = now;
      lastFrames = frames;
    }, 500);
    signal.addEventListener('abort', () => clearInterval(debugTimer), { once: true });
  }

  // Load compiled native module and boot
  const unlock = () => runtime.audio.resumeOnGesture();
  for (const type of ['pointerdown', 'pointerup', 'keydown', 'click']) {
    window.addEventListener(type, unlock, { capture: true, passive: true, signal });
  }
  const mod = await import(/* @vite-ignore */ nativeUrl);
  if (signal.aborted) {
    runtime.dispose();
    return null;
  }

  runtime.audio.setHostAudio(audio.volume, audio.muted || audio.volume <= 0);
  runtime.audio.startAudio(takeArcadeAudio());
  runtime.start(mod.mountGame);
  const removeSaves = gameId === 'boss-rush' ? bindBossSaves(screen, runtime, signal, () => {
    heldCodes.clear();
    updatePauseUi(false);
  }) : null;
  const removeRecording = gameId === 'boss-rush'
    ? bindArcadeRecording(canvas, runtime, onStatus) : null;
  onStatus('');
  onReady?.();
  canvas.focus();

  const host = screen.closest('arcade-player');
  const alignTools = () => {
    const game = canvas.getBoundingClientRect();
    const frame = host.getBoundingClientRect();
    if (!game.width || !frame.width) return;
    host.style.setProperty('--game-gutter', Math.max(0, Math.min(game.left - frame.left, frame.right - game.right)) + 'px');
    host.style.setProperty('--game-top', Math.max(0, game.top - frame.top) + 'px');
    host.style.setProperty('--game-bottom-gap', Math.max(0, frame.bottom - game.bottom) + 'px');
  };
  const boundsObserver = new ResizeObserver(alignTools);
  boundsObserver.observe(canvas);
  boundsObserver.observe(screen);
  host.dataset.alignedTools = '';
  alignTools();

  return {
    syncAudio: (vol, muted) => runtime.audio.setHostAudio(vol, muted),
    focus: () => canvas.focus(),
    dispose: () => {
      boundsObserver.disconnect();
      delete host.dataset.alignedTools;
      host.style.removeProperty('--game-gutter');
      host.style.removeProperty('--game-top');
      host.style.removeProperty('--game-bottom-gap');
      toolButtons.forEach(button => button.remove());
      removeRecording?.();
      removeSaves?.();
      clearInterval(debugTimer);
      runtime.dispose();
      screen.__nativeRuntime = null;
      wrap.remove();
    },
  };
}

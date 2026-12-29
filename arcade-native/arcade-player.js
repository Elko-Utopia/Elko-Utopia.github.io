import fullscreenStyle from './arcade-fullscreen.css?raw';
import frameStyle from './makecode-frame.css?raw';
import { arcadeLabels } from './arcade-games';
import { installArcadeLayout } from './arcade-layout.js';
import { mountNativeArcadePlayer } from './arcade-native-player.js';

// Run inside the pinned MakeCode frame. Change presentation only: MakeCode
// continues to bind its own input, menu and reset controls.
function setupFrame(css, controls, hostOrigin, savedLayout, initialAudio, installLayout) {
  const root = document.documentElement;
  root.dataset.portfolioArcade = '';
  root.dataset.arcadeControls = '';
  document.querySelector('.game-player')?.classList.remove('no-padding');
  if (!document.getElementById('portfolio-arcade-style')) {
    const styles = document.createElement('style');
    styles.id = 'portfolio-arcade-style';
    styles.textContent = css;
    document.head.append(styles);
  }
  document.querySelector('.label-a').textContent = 'Z';
  document.querySelector('.label-b').textContent = 'X';

  // Master audio bridge: routes every Web Audio connection to ctx.destination
  // through a per-context GainNode so host volume & mute work across all sounds.
  if (!globalThis.__portfolioAudioBridge) {
    const state = { volume: 0.8, muted: false, paused: false };
    const gains = new WeakMap();
    const contexts = new Set();
    const sequencers = new Set();
    const nativeConnect = globalThis.AudioNode?.prototype?.connect;
    const effectiveGain = () => (state.muted ? 0 : Math.max(0, Math.min(1, state.volume)));

    const musicApi = globalThis.pxsim?.music;
    if (musicApi && !musicApi.__portfolioSequencerPatched) {
      musicApi.__portfolioSequencerPatched = true;
      if (typeof musicApi._createSequencer === 'function') {
        const createSequencer = musicApi._createSequencer;
        musicApi._createSequencer = function (...args) {
          const id = createSequencer.apply(this, args);
          sequencers.add(id);
          return id;
        };
      }
      if (typeof musicApi._sequencerDispose === 'function') {
        const disposeSequencer = musicApi._sequencerDispose;
        musicApi._sequencerDispose = function (id, ...rest) {
          sequencers.delete(id);
          return disposeSequencer.call(this, id, ...rest);
        };
      }
    }

    function getMasterGain(ctx) {
      let master = gains.get(ctx);
      if (!master) {
        master = ctx.createGain();
        master.gain.value = effectiveGain();
        nativeConnect.call(master, ctx.destination);
        gains.set(ctx, master);
        contexts.add(ctx);
      }
      return master;
    }

    if (nativeConnect) {
      globalThis.AudioNode.prototype.connect = function patchedConnect(destination, ...rest) {
        const ctx = this?.context;
        if (ctx && destination === ctx.destination) {
          const master = getMasterGain(ctx);
          if (this !== master) {
            nativeConnect.call(this, master, ...rest);
            return destination;
          }
        }
        return nativeConnect.call(this, destination, ...rest);
      };
    }

    function resumeContexts() {
      if (state.paused || state.muted || state.volume <= 0) return;
      contexts.forEach(ctx => {
        if (ctx.state === 'suspended') ctx.resume?.().catch(() => {});
      });
      const pxCtx = globalThis.pxsim?.AudioContextManager?.context?.();
      if (pxCtx && pxCtx.state === 'suspended') pxCtx.resume?.().catch(() => {});
    }

    function suspendContexts() {
      contexts.forEach(ctx => {
        if (ctx.state === 'running') ctx.suspend?.().catch(() => {});
      });
      const pxCtx = globalThis.pxsim?.AudioContextManager?.context?.();
      if (pxCtx && pxCtx.state === 'running') pxCtx.suspend?.().catch(() => {});
    }

    function setPaused(paused) {
      state.paused = Boolean(paused);
      if (state.paused) suspendContexts();
      else resumeContexts();
    }

    function stopAllAudio() {
      const sim = globalThis.pxsim;
      for (const id of [...sequencers]) {
        try { sim?.music?._sequencerStop?.(id); } catch { /* ignore */ }
        try { sim?.music?._sequencerDispose?.(id); } catch { /* ignore */ }
      }
      sequencers.clear();
      try { sim?.music?.stopPlaying?.(); } catch { /* ignore */ }
      try { sim?.codal?.music?.__stopSoundExpressions?.(); } catch { /* ignore */ }
      try { sim?.AudioContextManager?.stopAll?.(); } catch { /* ignore */ }
      try { sim?.AudioContextManager?.SpatialAudioPlayer?.disposeAll?.(); } catch { /* ignore */ }
    }

    function applyAudio(volume, muted) {
      if (typeof volume === 'number' && Number.isFinite(volume)) {
        state.volume = Math.max(0, Math.min(1, volume));
      }
      if (typeof muted === 'boolean') state.muted = muted;
      const gainValue = effectiveGain();
      contexts.forEach(ctx => {
        const master = gains.get(ctx);
        if (master) master.gain.setTargetAtTime(gainValue, ctx.currentTime, 0.015);
      });
      globalThis.pxsim?.AudioContextManager?.mute?.(state.muted || state.volume <= 0);
      if (!state.paused && gainValue > 0) resumeContexts();
    }

    globalThis.addEventListener('message', event => {
      if (event.origin !== hostOrigin) return;
      if (event.data?.type === 'portfolio-arcade:audio') {
        applyAudio(event.data.volume, event.data.muted);
      }
    });
    globalThis.addEventListener('pointerdown', resumeContexts, { capture: true, passive: true });
    globalThis.addEventListener('keydown', resumeContexts, { capture: true, passive: true });
    globalThis.__portfolioAudioBridge = { applyAudio, setPaused, suspendContexts, stopAllAudio, state };
  }
  globalThis.__portfolioAudioBridge.stopAllAudio();
  globalThis.__portfolioAudioBridge.setPaused(false);
  globalThis.__portfolioAudioBridge.applyAudio(initialAudio?.volume ?? 0.8, Boolean(initialAudio?.muted));

  const group = document.querySelector('.game-sys-button-group');
  installLayout(group, controls, hostOrigin, savedLayout);
  const reset = group.querySelector('.game-reset-button');
  let pause = group.querySelector('.game-pause-button');
  if (!pause) {
    pause = document.createElement('button');
    pause.type = 'button';
    pause.className = 'game-sys-button game-pause-button no-select';
    group.prepend(pause);
  }
  reset.title = controls.reset;
  const updatePause = paused => {
    pause.textContent = paused ? controls.resume : controls.pause;
    pause.setAttribute('aria-pressed', String(paused));
  };
  updatePause(false);
  globalThis.__portfolioOnReset = () => {
    globalThis.__portfolioAudioBridge.stopAllAudio();
    globalThis.__portfolioAudioBridge.setPaused(true);
    updatePause(false);
  };
  if (reset && !reset.dataset.portfolioAudioReset) {
    reset.dataset.portfolioAudioReset = '1';
    reset.addEventListener('click', () => globalThis.__portfolioOnReset?.(), true);
  }
  pause.onclick = () => {
    const runtime = globalThis.pxsim?.runtime;
    if (!runtime?.running || runtime.dead) return;
    if (runtime.pausedOnBreakpoint) {
      runtime.resumeAllPausedScheduled();
      runtime.board?.onDebuggerResume?.();
      globalThis.__portfolioAudioBridge.setPaused(false);
    } else {
      runtime.pauseScheduled();
      runtime.board?.onDebuggerPause?.();
      globalThis.__portfolioAudioBridge.setPaused(true);
    }
    updatePause(runtime.pausedOnBreakpoint);
  };
}

class ArcadePlayer extends HTMLElement {
  connectedCallback() {
    if (this.lifecycle) return;
    const lifecycle = this.lifecycle = new AbortController();
    const { signal } = lifecycle;
    const button = this.querySelector('[data-start]');
    const screen = this.querySelector('[data-screen]');
    const status = this.querySelector('[data-status]');
    const text = arcadeLabels(document.documentElement.lang.startsWith('zh'));
    const fullscreen = this.querySelector('[data-fullscreen]');
    const back = this.querySelector('[data-back]');
    const tools = this.querySelector('[data-tools]');
    const audioWrap = this.querySelector('[data-audio]');
    const audioToggle = this.querySelector('[data-audio-toggle]');
    const volumeSlider = this.querySelector('[data-volume]');
    const volumeValue = this.querySelector('[data-volume-value]');
    const frameButtons = new Map();
    const clearFrameButtons = () => {
      for (const button of frameButtons.values()) button.remove();
      frameButtons.clear();
    };
    const syncFrameButtons = () => {
      for (const [selector, label] of [
        ['.game-pause-button', text.pause],
        ['.game-reset-button', text.reset],
        ['.arcade-layout-edit', document.documentElement.lang.startsWith('zh') ? '布局' : 'Layout'],
      ]) {
        const target = frame?.contentDocument?.querySelector(selector);
        if (!target) continue;
        target.hidden = true;
        target.style.display = 'none';
        let control = frameButtons.get(selector);
        if (!control) {
          control = document.createElement('button');
          control.type = 'button';
          frameButtons.set(selector, control);
          tools.querySelector(selector === '.arcade-layout-edit' ? '[data-view-tools]' : '[data-run-tools]').append(control);
          control.addEventListener('click', () => {
            frame?.contentDocument?.querySelector(selector)?.click();
            syncFrameButtons();
          }, { signal });
        }
        const paused = selector === '.game-pause-button' && target.getAttribute('aria-pressed') === 'true';
        control.textContent = paused ? text.resume : label;
        if (selector === '.arcade-layout-edit') control.title = text.editLayout;
        if (selector === '.game-pause-button') control.setAttribute('aria-pressed', String(paused));
      }
    };
    tools.addEventListener('click', event => {
      if (!event.target.closest('button') || event.target.closest('[data-audio]')) return;
      if (!this.querySelector('dialog[open]')) focusGame();
    }, { signal });

    const goBack = () => {
      const previous = document.referrer ? new URL(document.referrer) : null;
      const fallback = location.pathname.replace(/\/play\/[^/]+\/?$/, this.dataset.game === 'boss-rush' ? '/portfolio/personal/boss-rush-2/' : this.dataset.game === 'boss-rush-1' ? '/portfolio/personal/boss-rush/' : '/portfolio/scad/game121/');
      // Astro pushes a history entry without changing document.referrer.
      const fromSite = previous?.origin === location.origin;
      if (history.length > 1 && (history.state?.index > 0 || fromSite)) history.back();
      else if (fromSite && previous.href !== location.href) location.assign(previous.href);
      else location.assign(fallback);
    };
    back.addEventListener('click', goBack, { signal });

    const updateFullscreen = () => {
      const active = document.fullscreenElement === this || document.webkitFullscreenElement === this;
      this.toggleAttribute('data-game-fullscreen', active);
      frame?.contentDocument?.documentElement.toggleAttribute('data-game-fullscreen', active);
      renderAudioUI();
      const label = active ? text.exitFullscreen : text.fullscreen;
      fullscreen.textContent = active
        ? (document.documentElement.lang.startsWith('zh') ? '退出' : 'Window')
        : text.fullscreen;
      fullscreen.title = label;
      fullscreen.setAttribute('aria-label', label);
      fullscreen.setAttribute('aria-pressed', String(active));
    };
    const requestFullscreen = this.requestFullscreen || this.webkitRequestFullscreen;
    fullscreen.disabled = !requestFullscreen || (document.fullscreenEnabled === false && !document.webkitFullscreenEnabled);
    fullscreen.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else {
          await requestFullscreen.call(this);
        }
      } catch (error) { console.warn('Fullscreen unavailable', error); }
      updateFullscreen();
      if (nativeCtrl) nativeCtrl.focus();
      else frame?.focus();
    }, { signal });
    document.addEventListener('fullscreenchange', updateFullscreen, { signal });
    document.addEventListener('webkitfullscreenchange', updateFullscreen, { signal });

    const key = 'portfolio-arcade:' + this.dataset.game;
    const layoutKey = this.dataset.engine === 'native' ? 'portfolio-arcade-layout-native' : 'portfolio-arcade-layout';
    const audioKey = 'portfolio-arcade-audio';
    const state = Object.create(null);
    let layout = null;
    const audio = { volume: 0.8, muted: false, lastVolume: 0.8 };
    try {
      Object.assign(state, JSON.parse(localStorage.getItem(key)));
      layout = JSON.parse(localStorage.getItem(layoutKey));
      const savedAudio = JSON.parse(localStorage.getItem(audioKey));
      if (savedAudio && typeof savedAudio.volume === 'number' && Number.isFinite(savedAudio.volume)) {
        const clamped = Math.max(0.05, Math.min(1, savedAudio.volume));
        audio.volume = clamped;
        audio.lastVolume = clamped;
      }
    } catch { /* storage can be disabled */ }

    let frame, meta, factory, simulator;
    let load, timer, simReady = false, nativeCtrl = null;
    const focusGame = () => {
      if (nativeCtrl) nativeCtrl.focus();
      else frame?.focus();
    };
    const about = this.querySelector('#makecode-about');
    this.querySelector('.makecode-info').addEventListener('click', () => about.showModal(), { signal });
    about.addEventListener('click', event => {
      if (event.target !== about) return;
      const bounds = about.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) about.close();
    }, { signal });
    about.addEventListener('close', focusGame, { signal });
    const isNative = this.dataset.engine === 'native' && Boolean(this.dataset.native);
    const send = message => frame?.contentWindow?.postMessage(message, simulator.origin);
    const maybeRun = () => { if (simReady && factory && meta) run(); };
    const message = value => { status.textContent = value; status.hidden = !value; };

    const saveAudio = () => {
      try { localStorage.setItem(audioKey, JSON.stringify({ volume: audio.lastVolume })); } catch { /* storage can be disabled */ }
    };
    const syncAudioToFrame = () => {
      const effectiveMuted = audio.muted || audio.volume <= 0;
      if (nativeCtrl) {
        nativeCtrl.syncAudio(audio.volume, effectiveMuted);
        return;
      }
      if (!frame || !simulator) return;
      send({ type: 'mute', mute: effectiveMuted });
      send({ type: 'portfolio-arcade:audio', volume: audio.volume, muted: effectiveMuted });
    };
    if (!isNative) {
      const unlockSimulator = () => frame?.contentWindow?.__portfolioAudioBridge?.applyAudio(audio.volume, audio.muted);
      for (const type of ['pointerdown', 'pointerup', 'keydown', 'click']) {
        window.addEventListener(type, unlockSimulator, { capture: true, passive: true, signal });
      }
    }
    const renderAudioUI = () => {
      if (!audioWrap) return;
      const effectiveMuted = audio.muted || audio.volume <= 0;
      const pct = effectiveMuted ? 0 : Math.round(audio.volume * 100);
      const iconState = effectiveMuted ? 'muted' : pct <= 50 ? 'low' : 'high';
      const muteLabel = effectiveMuted ? text.unmute : text.mute;
      audioWrap.dataset.audioState = iconState;
      if (volumeSlider) {
        volumeSlider.value = String(pct);
        volumeSlider.setAttribute('aria-label', text.volume);
        volumeSlider.setAttribute('aria-valuetext', pct + '%');
      }
      if (volumeValue) volumeValue.textContent = pct + '%';
      if (audioToggle) {
        audioToggle.title = muteLabel;
        audioToggle.setAttribute('aria-label', muteLabel);
        audioToggle.setAttribute('aria-pressed', String(effectiveMuted));
      }
    };
    const toggleMute = () => {
      const effectiveMuted = audio.muted || audio.volume <= 0;
      if (effectiveMuted) {
        audio.muted = false;
        if (audio.volume <= 0) audio.volume = audio.lastVolume || 0.8;
      } else {
        audio.muted = true;
      }
      renderAudioUI();
      syncAudioToFrame();
    };

    audioToggle?.addEventListener('click', toggleMute, { signal });
    if (volumeSlider) {
      volumeSlider.addEventListener('input', () => {
        const pct = Math.max(0, Math.min(100, Number(volumeSlider.value) || 0));
        audio.volume = pct / 100;
        if (pct > 0) {
          audio.muted = false;
          audio.lastVolume = audio.volume;
          saveAudio();
        } else {
          audio.muted = true;
        }
        renderAudioUI();
        syncAudioToFrame();
      }, { signal });
      volumeSlider.addEventListener('change', () => {
        focusGame();
      }, { signal });
    }

    renderAudioUI();

    function run() {
      const initialAudio = { volume: audio.volume, muted: audio.muted || audio.volume <= 0 };
      const setup = [frameStyle + fullscreenStyle, text, location.origin, layout, initialAudio].map(value => JSON.stringify(value)).join(',');
      send({
        type: 'run',
        mute: initialAudio.muted,
        code: '(function(context) { (' + setupFrame.toString() + ')(' + setup + ', ' + installArcadeLayout.toString() + '); const factory = ' + factory + '\n; return factory(context); })',
        cdnUrl: meta.cdnUrl,
        version: meta.target,
        options: { theme: 'green', player: '' },
        storedState: state,
        frameCounter: 1,
        parts: [],
        partDefinitions: {},
        id: 'portfolio-' + key,
      });
    }

    function fail() {
      clearTimeout(timer);
      load?.abort();
      nativeCtrl?.dispose();
      nativeCtrl = null;
      frame?.remove();
      frame = undefined;
      clearFrameButtons();
      button.textContent = text.retry;
      button.hidden = false;
      message(text.error);
    }

    const loadGame = async () => {
      button.hidden = true;
      message(text.loading);
      simReady = false;
      factory = undefined;
      meta = undefined;
      load = new AbortController();
      timer = setTimeout(fail, 25000);
      try {
        if (isNative) {
          nativeCtrl?.dispose();
          nativeCtrl = null;
          nativeCtrl = await mountNativeArcadePlayer({
            screen,
            gameId: this.dataset.game,
            nativeUrl: new URL(this.dataset.native, location.href).href,
            title: this.dataset.title,
            text,
            layout,
            onSaveLayout: nextLayout => {
              layout = nextLayout;
              try { localStorage.setItem(layoutKey, JSON.stringify(layout)); } catch { /* storage can be disabled */ }
            },
            audio,
            signal,
            onStatus: message,
            onReady: () => {
              clearTimeout(timer);
              syncAudioToFrame();
            },
          });
          clearTimeout(timer);
          return;
        }
        simulator = new URL(this.dataset.sim || '/games/sim/simulator.html', location.href);
        if (simulator.origin !== location.origin) throw new Error('Unexpected simulator origin');
        frame = document.createElement('iframe');
        frame.title = this.dataset.title;
        frame.allow = "autoplay; gamepad; fullscreen 'none'";
        frame.setAttribute('allowtransparency', 'true');
        frame.style.colorScheme = 'normal';
        frame.style.background = 'transparent';
        frame.style.opacity = '0';
        frame.style.transition = 'opacity 180ms ease';
        frame.src = simulator.href;
        screen.replaceChildren(frame);

        const response = await fetch(this.dataset.build, { signal: load.signal });
        if (!response.ok) throw new Error('Missing compiled game');
        const code = await response.text();
        const header = code.match(/^\/\/\s+meta=([^\r\n]+)/m);
        if (!header) throw new Error('Missing MakeCode metadata');
        meta = JSON.parse(header[1]);
        factory = code;
        maybeRun();
      } catch (error) {
        if (!signal.aborted && error.name !== 'AbortError') fail();
      }
    };
    button.addEventListener('click', loadGame, { signal });

    window.addEventListener('message', event => {
      if (!frame || event.source !== frame.contentWindow || event.origin !== simulator.origin) return;
      const data = event.data;
      if (data?.type === 'ready') {
        simReady = true;
        maybeRun();
      } else if (data?.type === 'status' && data.state === 'running') {
        clearTimeout(timer);
        message('');
        updateFullscreen();
        frame.style.opacity = '1';
        syncFrameButtons();
        syncAudioToFrame();
        frame.focus();
      } else if (data?.type === 'simulator' && data.command === 'restart') {
        run();
      } else if (data?.type === 'portfolio-arcade:layout') {
        layout = data.layout;
        try { localStorage.setItem(layoutKey, JSON.stringify(layout)); } catch { /* storage can be disabled */ }
      } else if (data?.type === 'portfolio-arcade:back') {
        goBack();
      } else if (data?.type === 'simulator' && data.command === 'setstate') {
        if (data.stateValue == null) delete state[data.stateKey];
        else state[data.stateKey] = data.stateValue;
        try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* storage can be disabled */ }
      }
    }, { signal });

    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      load?.abort();
      nativeCtrl?.dispose();
      nativeCtrl = null;
      frame?.remove();
      clearFrameButtons();
    }, { once: true });
    void loadGame();
  }

  disconnectedCallback() {
    this.lifecycle?.abort();
    this.lifecycle = null;
  }
}
if (!customElements.get('arcade-player')) customElements.define('arcade-player', ArcadePlayer);
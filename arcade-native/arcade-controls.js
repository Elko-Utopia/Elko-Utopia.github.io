import { bindArcadeRecording } from './arcade-recording.js';
import { prepareMixerRecording } from './audio';

// Keep MakeCode's input and scheduler inside the frame. The host owns the UI.
export function simulatorControls(frame) {
  const win = frame.contentWindow;
  const doc = frame.contentDocument;
  const canvas = doc.querySelector('#game-screen');
  const pause = doc.querySelector('.game-pause-button');
  const reset = doc.querySelector('.game-reset-button');
  const editBtn = doc.querySelector('.arcade-layout-edit');
  for (const control of [pause, reset, editBtn]) control.style.display = 'none';

  const state = () => win.pxsim.runtime?.board?.screenState;
  const width = state()?.width || 160;
  const height = state()?.height || 120;
  const isPaused = () => pause.getAttribute('aria-pressed') === 'true';
  const runtime = {
    screen: {
      width, height,
      get data() {
        const pixels = state()?.screen;
        return pixels?.length === width * height ? pixels : new Uint32Array(width * height);
      },
    },
    audio: {
      prepareRecording(url) {
        const master = win.__portfolioAudioBridge.recordingGain();
        return master ? prepareMixerRecording(master.context, master, url) : null;
      },
    },
    renderedFrames: 0,
  };
  // Count displayed simulator updates, not the refresh rate of the host page.
  let previous, raf;
  function countFrames() {
    const stamp = state()?.lastImageFlushTime;
    if (stamp && stamp !== previous && !isPaused()) runtime.renderedFrames++;
    previous = stamp;
    raf = requestAnimationFrame(countFrames);
  }
  countFrames();
  return {
    canvas, runtime, editBtn, frame, isPaused,
    togglePause: () => pause.click(),
    reset: () => reset.click(),
    disposeMetrics: () => cancelAnimationFrame(raf),
  };
}

export function bindArcadeControls(host, controller, text, onStatus) {
  const { canvas, frame, runtime, editBtn, isPaused } = controller;
  const run = host.querySelector('[data-run-tools]');
  const view = host.querySelector('[data-view-tools]');
  const footer = host.querySelector('.arcade-bottom-actions');
  const wide = matchMedia('(min-width: 640px) and (min-aspect-ratio: 135/100)');
  const makeButton = (className, label) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = label;
    return button;
  };
  const pause = makeButton('game-pause-button', text.pause);
  const reset = makeButton('game-reset-button', text.reset);
  const edit = makeButton('arcade-layout-edit', document.documentElement.lang.startsWith('zh') ? '布局' : 'Layout');
  edit.title = text.editLayout;
  edit.setAttribute('aria-label', text.editLayout);
  const syncPause = () => {
    const paused = isPaused();
    if (pause.getAttribute('aria-pressed') === String(paused)) return;
    pause.textContent = paused ? text.resume : text.pause;
    pause.setAttribute('aria-pressed', String(paused));
  };
  pause.onclick = () => { controller.togglePause(); syncPause(); };
  reset.onclick = () => { controller.reset(); syncPause(); };
  edit.onclick = () => editBtn.click();
  const syncEdit = () => edit.setAttribute('aria-expanded', editBtn.getAttribute('aria-expanded'));
  const editObserver = new MutationObserver(syncEdit);
  editObserver.observe(editBtn, { attributes: true, attributeFilter: ['aria-expanded'] });
  syncEdit();
  syncPause();
  run.append(pause, reset);
  view.prepend(edit);

  const stats = document.createElement('div');
  stats.className = 'arcade-stats';
  stats.innerHTML = '<span><b>–</b> FPS</span>';
  const rate = stats.querySelector('b');
  let count;
  if (runtime.getBulletCount) {
    const bullets = document.createElement('span');
    count = document.createElement('b');
    bullets.append(text.bullets + ' ', count);
    stats.append(bullets);
  }
  const wrap = canvas.closest('#wrap');
  const place = () => {
    wrap.toggleAttribute('data-side-rails', wide.matches);
    if (wide.matches) view.append(stats);
    else footer.insertBefore(stats, footer.lastElementChild);
  };
  place();
  wide.addEventListener('change', place);
  let lastTime = performance.now(), lastFrames = runtime.renderedFrames;
  const timer = setInterval(() => {
    const now = performance.now(), frames = runtime.renderedFrames;
    syncPause();
    rate.textContent = isPaused() ? '0' : Math.round(Math.max(0, frames - lastFrames) * 1000 / Math.max(1, now - lastTime));
    if (count) count.textContent = runtime.getBulletCount() ?? '–';
    lastTime = now;
    lastFrames = frames;
  }, 500);

  const align = () => {
    const game = canvas.getBoundingClientRect();
    const bounds = host.getBoundingClientRect();
    if (!game.width || !bounds.width) return;
    const offset = frame?.getBoundingClientRect();
    const x = offset?.left ?? 0, y = offset?.top ?? 0;
    const gutter = Math.min(game.left + x - bounds.left, bounds.right - game.right - x);
    host.style.setProperty('--game-gutter', Math.max(0, gutter) + 'px');
    host.style.setProperty('--game-top', Math.max(0, game.top + y - bounds.top) + 'px');
    host.style.setProperty('--game-bottom-gap', Math.max(0, bounds.bottom - game.bottom - y) + 'px');
  };
  const observer = new ResizeObserver(align);
  observer.observe(canvas);
  observer.observe(host.querySelector('[data-screen]'));
  host.dataset.alignedTools = '';
  align();
  const removeRecording = bindArcadeRecording(host, canvas, runtime, onStatus);

  return () => {
    observer.disconnect();
    editObserver.disconnect();
    wide.removeEventListener('change', place);
    clearInterval(timer);
    controller.disposeMetrics?.();
    removeRecording?.();
    for (const element of [pause, reset, edit, stats]) element.remove();
    delete host.dataset.alignedTools;
    for (const name of ['--game-gutter', '--game-top', '--game-bottom-gap']) host.style.removeProperty(name);
  };
}

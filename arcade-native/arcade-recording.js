import pcmModule from './recording-pcm.js?url&no-inline';


function recordingOptions(actions, canvas, zh) {
  const key = 'boss-rush-recording-options';
  const scales = [1, 2, 3, 4];
  const rates = [24, 60, 120];
  let scale = 1, fps = 60;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (scales.includes(saved?.scale)) scale = saved.scale;
    if (rates.includes(saved?.fps)) fps = saved.fps;
  } catch { /* Storage may be unavailable. */ }

  const title = zh ? '录制设置' : 'Recording settings';
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'record-options';
  trigger.setAttribute('aria-label', title);
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', 'record-settings');
  trigger.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
    <path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>
  </svg>`;
  const panel = document.createElement('div');
  panel.id = 'record-settings';
  panel.hidden = true;
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', title);
  panel.innerHTML = `<header><strong>${title}</strong><span>MP4</span></header>
    <fieldset><legend>${zh ? '放大倍率' : 'Scale'}</legend><small></small><div data-scale></div></fieldset>
    <fieldset><legend>${zh ? '录制帧率' : 'Frame rate'} (FPS)</legend><div data-fps></div></fieldset>`;
  actions.append(trigger, panel);
  const resolution = panel.querySelector('small');
  const scaleGroup = panel.querySelector('[data-scale]');
  const fpsGroup = panel.querySelector('[data-fps]');
  function refresh() {
    resolution.textContent = canvas.width * scale + ' × ' + canvas.height * scale;
    trigger.title = title + ' · ' + scale + '× · ' + fps + ' FPS';
    for (const group of [scaleGroup, fpsGroup]) {
      const current = group === scaleGroup ? scale : fps;
      for (const option of group.children) option.setAttribute('aria-pressed', String(+option.value === current));
    }
  }
  for (const group of [scaleGroup, fpsGroup]) {
    for (const value of group === scaleGroup ? scales : rates) {
      const option = document.createElement('button');
      option.type = 'button';
      option.value = String(value);
      option.textContent = value + (group === scaleGroup ? '×' : '');
      option.onclick = () => {
        if (group === scaleGroup) scale = value;
        else fps = value;
        refresh();
        try { localStorage.setItem(key, JSON.stringify({scale, fps})); } catch {}
      };
      group.append(option);
    }
  }
  refresh();
  const setOpen = open => {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.onclick = () => setOpen(panel.hidden);
  const controller = new AbortController();
  const { signal } = controller;
  const outside = e => { if (!panel.hidden && !actions.contains(e.target)) setOpen(false); };
  document.addEventListener('pointerdown', outside, {capture: true, signal});
  document.addEventListener('focusin', outside, {signal});
  document.addEventListener('keydown', e => {
    if (!panel.hidden && e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      trigger.focus();
    }
  }, {signal});
  return {
    lock(active) { setOpen(false); trigger.disabled = active; },
    get selected() { return {scale, fps}; },
    dispose() { controller.abort(); panel.remove(); trigger.remove(); },
  };
}

export function bindArcadeRecording(canvas, runtime, onStatus) {
  const actions = canvas.closest('arcade-player')?.querySelector('[data-recording-controls]');
  if (!actions) return null;
  const zh = document.documentElement.lang.startsWith('zh');
  const label = zh ? '录制' : 'Record';
  const stopLabel = zh ? '停止录制并下载视频' : 'Stop recording and download';
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.recording = 'idle';
  button.textContent = label;
  actions.append(button);
  const options = recordingOptions(actions, canvas, zh);
  let recording;

  function reset(session) {
    recording = null;
    cancelAnimationFrame(session.frame);
    clearInterval(session.timer);
    session.disconnect?.();
    session.worker?.terminate();
    options.lock(false);
    button.disabled = false;
    button.dataset.recording = 'idle';
    button.textContent = label;
    button.removeAttribute('aria-label');
    button.removeAttribute('title');
  }

  function fail(session, error) {
    if (session !== recording) return;
    console.error('[Boss Rush MP4]', error);
    reset(session);
    onStatus(zh ? 'MP4 编码失败，请重试。' : 'MP4 encoding failed. Try again.');
  }

  function download(bytes) {
    const url = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'boss-rush-' + new Date().toISOString().replace(/[:.]/g, '-') + '.mp4';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  function begin(session, mixer) {
    const {worker, fps} = session;
    const start = performance.now();
    let previous = 0;
    // Sample the game's indexed framebuffer directly. Bound the worker queue
    // on slow devices and keep elapsed video time aligned with the mixer.
    function capture() {
      const endFrame = 1 + Math.floor((performance.now() - start) * fps / 1000);
      if (endFrame > previous && session.pending < fps * 4) {
        const indices = runtime.screen.data.slice();
        worker.postMessage({type: 'frame', indices, endFrame}, [indices.buffer]);
        previous = endFrame;
        session.pending++;
      }
      session.frame = requestAnimationFrame(capture);
    }
    session.disconnect = mixer?.connect(samples => {
      if (session !== recording) return;
      const offset = Math.round((performance.now() - start) * mixer.sampleRate / 1000) - samples.length;
      worker.postMessage({type: 'audio', samples, offset}, [samples.buffer]);
    });
    capture();
    button.disabled = false;
    button.dataset.recording = 'active';
    button.setAttribute('aria-label', stopLabel);
    button.title = stopLabel;
    button.textContent = '0:00';
    session.timer = setInterval(() => {
      const seconds = Math.floor((performance.now() - start) / 1000);
      button.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    }, 1000);
  }

  async function stop(session) {
    if (button.dataset.recording !== 'active') return;
    button.disabled = true;
    button.dataset.recording = 'encoding';
    button.textContent = zh ? '导出中' : 'Saving';
    cancelAnimationFrame(session.frame);
    clearInterval(session.timer);
    const disconnect = session.disconnect;
    session.disconnect = null;
    try {
      await disconnect?.();
      if (session === recording) session.worker.postMessage({type: 'finish'});
    } catch (error) { fail(session, error); }
  }

  button.addEventListener('click', async () => {
    canvas.focus();
    if (recording) return stop(recording);
    onStatus('');
    const session = recording = {...options.selected, pending: 0};
    options.lock(true);
    button.dataset.recording = 'loading';
    button.textContent = zh ? '准备中' : 'Loading';
    button.disabled = true;
    try {
      const worker = session.worker = new Worker(new URL('./recording-worker.js', import.meta.url), {type: 'module'});
      worker.onerror = event => fail(session, event.message);
      const mixer = await runtime.audio.prepareRecording(pcmModule);
      if (recording !== session) return;
      worker.onmessage = ({data}) => {
        if (recording !== session) return;
        try {
          switch (data.type) {
            case 'ready': begin(session, mixer); break;
            case 'consumed': session.pending--; break;
            case 'limit':
              onStatus(zh ? '已达到录制大小限制，正在导出。' : 'Recording size limit reached. Saving.');
              stop(session);
              break;
            case 'done':
              download(data.bytes);
              reset(session);
              break;
            case 'error': fail(session, data.message); break;
          }
        } catch (error) { fail(session, error); }
      };
      worker.postMessage({
        type: 'start', scale: session.scale, fps: session.fps,
        width: runtime.screen.width, height: runtime.screen.height,
        sampleRate: mixer?.sampleRate,
      });
    } catch (error) { fail(session, error); }
  });

  return () => {
    if (recording) reset(recording);
    options.dispose();
    button.remove();
  };
}

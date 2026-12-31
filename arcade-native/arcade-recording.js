import pcmModule from './recording-pcm.js?url&no-inline';
import { RecordingCapture } from './recording-capture.js';
import { getRecording, listRecordings, deleteRecording } from './recording-storage.js';
import {listRawRecordings, deleteRawRecording} from './recording-raw.js';
import {RECORDING_FORMATS, exportRecording} from './recording-export.js';


function recordingOptions(actions, canvas, zh, onOpen) {
  const key = 'boss-rush-recording-options';
  const scales = [1, 2, 3, 4];
  const rates = [24, 60, 120];
  let scale = 1, fps = 60, format = 'mp4';
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (scales.includes(saved?.scale)) scale = saved.scale;
    if (rates.includes(saved?.fps)) fps = saved.fps;
    if (RECORDING_FORMATS.includes(saved?.format)) format = saved.format;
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
  panel.innerHTML = `<header><strong>${title}</strong><span data-format-label>MP4</span></header>
    <fieldset><legend>${zh ? '放大倍率' : 'Scale'}</legend><small></small><div data-scale></div></fieldset>
    <fieldset><legend>${zh ? '录制帧率' : 'Frame rate'} (FPS)</legend><div data-fps></div></fieldset>
    <fieldset><legend>${zh ? '导出格式' : 'Export format'}</legend><div data-format></div><small data-webm-hint hidden>${zh ? 'WebM：无损 VP9 画面 / Opus 音频；原始音频备份不变。' : 'WebM: lossless VP9 video / Opus audio; original audio backup retained.'}</small></fieldset>
    <section data-recording-backups aria-live="polite"></section>`;
  actions.append(trigger, panel);
  const resolution = panel.querySelector('small');
  const scaleGroup = panel.querySelector('[data-scale]');
  const fpsGroup = panel.querySelector('[data-fps]');
  const formatGroup = panel.querySelector('[data-format]');
  function refresh() {
    resolution.textContent = canvas.width * scale + ' × ' + canvas.height * scale;
    trigger.title = title + ' · ' + scale + '× · ' + fps + ' FPS';
    panel.querySelector('[data-format-label]').textContent = format.toUpperCase();
    panel.querySelector('[data-webm-hint]').hidden=format!=='webm';
    for (const group of [scaleGroup, fpsGroup, formatGroup]) {
      const current = group === scaleGroup ? scale : group === fpsGroup ? fps : format;
      for (const option of group.children) option.setAttribute('aria-pressed', String(option.value === String(current)));
    }
  }
  for (const group of [scaleGroup, fpsGroup, formatGroup]) {
    for (const value of group === scaleGroup ? scales : group === fpsGroup ? rates : RECORDING_FORMATS) {
      const option = document.createElement('button');
      option.type = 'button';
      option.value = String(value);
      option.textContent = group === formatGroup ? value.toUpperCase() : value + (group === scaleGroup ? '×' : '');
      option.onclick = () => {
        if (group === scaleGroup) scale = value;
        else if (group === fpsGroup) fps = value;
        else format = value;
        refresh();
        try { localStorage.setItem(key, JSON.stringify({scale, fps, format})); } catch {}
      };
      group.append(option);
    }
  }
  refresh();
  const setOpen = open => {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (open) onOpen?.(panel.querySelector('[data-recording-backups]'));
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
    get selected() { return {scale, fps, format}; },
    dispose() { controller.abort(); panel.remove(); trigger.remove(); },
  };
}

const formatTime = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
const formatSize = bytes => (bytes / 1048576).toFixed(1) + ' MB';

export function bindArcadeRecording(host, canvas, runtime, onStatus) {
  const actions = host.querySelector('[data-recording-controls]');
  if (!actions) return null;
  const zh = document.documentElement.lang.startsWith('zh');
  const label = zh ? '录制' : 'Record';
  const stopLabel = zh ? '停止录制并下载视频' : 'Stop recording and download';
  const reserveBytes = 128 * 1024 * 1024;
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.recording = 'idle';
  button.textContent = label;
  actions.append(button);
  const options = recordingOptions(actions, runtime.screen, zh, refreshBackups);
  let recording, disposed = false, backupRequest = 0, recoveryBusy = false;

  function show(text) { if (!disposed) onStatus(text); }
  function download(entry, blob, format) {
    // File slices remain backed by origin-private storage. Do not read the
    // complete video into a JS ArrayBuffer or ask WASM to remux it again.
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = entry.game + '-' + new Date(entry.created).toISOString().replace(/[:.]/g, '-') + '.' + format;
    document.body.append(link);
    link.click();
    link.remove();
    // The download owns its URL until the page closes; the disk backup remains.
  }
  async function recoverRaw(entry, onProgress) {
    const work = async () => {
      const worker = new Worker(new URL('./recording-worker.js', import.meta.url), {type:'module'});
      const id = entry.id + '-retry-' + crypto.randomUUID();
      let frames = 0, timer;
      try {
        await new Promise((resolve, reject) => {
          const command = (data) => { clearTimeout(timer); timer = setTimeout(() => reject(new Error('Recovery encoding timed out')), 90000); worker.postMessage(data); };
          const next = () => {
            if (frames === entry.rawFrames) command({type:'finish'});
            else command({type:'batch', startFrame:frames, count:Math.min(entry.fps*2,entry.rawFrames-frames)});
          };
          worker.onerror = e => reject(new Error(e.message || 'Recovery worker failed'));
          worker.onmessageerror = () => reject(new Error('Invalid recovery response'));
          worker.onmessage = ({data}) => { try {
            if (data.type==='ready') next();
            else if (data.type==='committed') { if (data.frames<=frames || data.frames>entry.rawFrames) throw new Error('Invalid recovery commit'); frames=data.frames; onProgress(Math.floor(frames/entry.rawFrames*90)); next(); }
            else if (data.type==='done') { if (frames!==entry.rawFrames) throw new Error('Recovery frame count mismatch'); resolve(); }
            else throw new Error(data.message || 'Unexpected recovery response');
          } catch(e) { reject(e); } };
          command({...entry, type:'start', id, rawId:entry.id});
        });
        const recovered = await getRecording(id);
        if (!recovered || recovered.frames!==entry.rawFrames) throw new Error('Incomplete recovered recording');
        return recovered;
      } finally { clearTimeout(timer); worker.terminate(); }
    };
    return navigator.locks.request('arcade-recording-raw:'+entry.id,{ifAvailable:true},lock=>{
      if(!lock)throw new Error(zh?'录像仍在录制中':'Recording is still active');return work();
    });
  }
  async function refreshBackups(panel) {
    const request = ++backupRequest;
    const make = (tag, text) => { const e = document.createElement(tag); e.textContent = text; return e; };
    const title = make('strong', zh ? '录像备份' : 'Recording backups');
    const hint = make('p', zh ? '每2秒保存原始帧和音频。导出失败可重新编码。下载后仍保留，需手动删除。' : 'Original frames and audio are saved every 2 seconds. Failed exports can be re-encoded. Backups remain until manually deleted.');
    const loading = make('p', zh ? '读取中…' : 'Loading…');
    panel.replaceChildren(title, hint, loading);
    try {
      const encoded = await listRecordings(host.dataset.game, recording?.id), raw = await listRawRecordings(host.dataset.game, recording?.id);
      const byId=new Map(encoded.map(e=>[e.id,e]));
      for(const e of raw)byId.set(e.id,{...e,...byId.get(e.id),rawFrames:e.rawFrames,rawBytes:e.rawBytes});
      const entries=[...byId.values()].sort((a,b)=>b.created-a.created);
      if (request !== backupRequest || disposed) return;
      panel.replaceChildren(title, hint);
      if (!entries.length) panel.append(make('p', zh ? '暂无可恢复录像' : 'No recordings to recover'));
      for (const entry of entries) {
        const row = document.createElement('div'); row.className = 'record-backup';
        const time = make('div', new Date(entry.created).toLocaleString());
        const summary = make('div', formatTime(Math.max(entry.frames||0,entry.rawFrames||0)/entry.fps) + ' · ' + formatSize((entry.bytes||0)+(entry.rawBytes||0)) + ' · ' + entry.fps + ' FPS');
        const note=make('p',entry.rawFrames>(entry.frames||0)?(zh?'含尚未编码的原始数据，导出时恢复。':'Includes unencoded source data; restored on export.'):'');
        const controls = document.createElement('div');
        const select=document.createElement('select');select.setAttribute('aria-label',zh?'导出格式':'Export format');
        for(const f of RECORDING_FORMATS){const o=make('option',f.toUpperCase());o.value=f;if(f==='webm'&&!entry.rawFrames){o.disabled=true;o.textContent+=' '+(zh?'（需原始备份）':'(source required)');}select.append(o);}select.value=options.selected.format==='webm'&&!entry.rawFrames?'mp4':options.selected.format;
        const save = make('button', zh ? '下载' : 'Download');
        const remove = make('button', zh ? '删除备份' : 'Delete backup');
        save.type = remove.type = 'button';
        save.onclick = async () => {
          if(recoveryBusy||recording)return;
          recoveryBusy=true;window.addEventListener('beforeunload',warnUnload);save.disabled=remove.disabled=select.disabled=true;button.disabled=true;
          const fmt=select.value;let pct=0;
          const update=p=>{pct=Math.max(pct,p);save.textContent=pct+'%';show((zh?'导出 ':'Exporting ')+fmt.toUpperCase()+' '+pct+'%');};
          try {
            const needsRecovery=fmt!=='webm'&&(entry.rawFrames||0)>(entry.frames||0);
            const found=fmt==='webm'?entry:needsRecovery?await recoverRaw(entry,update):await getRecording(entry.id);
            if(!found)throw new Error('No committed video');
            const blob=await exportRecording(found,fmt,p=>update(needsRecovery?90+Math.floor(p/10):p));
            download(found,blob,fmt);
            show(zh?'导出 100% · 已发起下载，原始备份仍保留。':'Export 100% · download requested. Source backup retained.');
          } catch(error){show((zh?'录像导出失败，备份仍保留：':'Export failed; source backup retained: ')+error.message);}
          finally{recoveryBusy=false;window.removeEventListener('beforeunload',warnUnload);button.disabled=false;save.disabled=remove.disabled=select.disabled=false;save.textContent=zh?'下载':'Download';}
        };
        remove.onclick = async () => {
          if(recoveryBusy||recording)return;
          if (!confirm(zh ? '永久删除这份本地录像及原始帧备份？请先确认视频已经下载并可以播放。' : 'Permanently delete this local recording and source frames? Verify the downloaded video first.')) return;
          remove.disabled = save.disabled = true;
          try { await deleteRawRecording(entry.id,async()=>{try{await deleteRecording(entry.id);}catch(e){if(e.name!=='NotFoundError')throw e;}}); await refreshBackups(panel); }
          catch (error) { show((zh ? '无法删除备份：' : 'Cannot delete backup: ') + error.message); remove.disabled = save.disabled = false; }
        };
        controls.append(select,save,remove);row.append(time,summary,note,controls);panel.append(row);
      }
    } catch(error){if(request===backupRequest&&!disposed)loading.textContent=(zh?'无法读取录像存储：':'Recording storage unavailable: ')+error.message;}
  }
  function warnUnload(event) {
    if (!recording && !recoveryBusy) return;
    event.preventDefault();
    event.returnValue = '';
  }
  function disconnectMixer(session) {
    if (session.disconnecting) return session.disconnecting;
    const disconnect = session.disconnect;
    session.disconnect = null;
    session.disconnecting = Promise.resolve().then(() => disconnect?.());
    return session.disconnecting;
  }
  function reset(session) {
    if (session !== recording) return;
    recording = null;
    cancelAnimationFrame(session.frame);
    clearInterval(session.timer);
    clearTimeout(session.deadline);
    clearTimeout(session.encoderDeadline);
    disconnectMixer(session).catch(() => {});
    session.worker?.terminate();
    session.rawWorker?.terminate();
    session.queue = null;
    window.removeEventListener('beforeunload', warnUnload);
    if (!disposed) {
      options.lock(false);
      button.disabled = false;
      button.dataset.recording = 'idle';
      button.textContent = label;
      button.removeAttribute('aria-label');
      button.removeAttribute('title');
    }
  }
  function fail(session, error) {
    if (session !== recording) return;
    console.error('[Arcade MP4]', error);
    const saved = formatTime((session.rawFrames || 0) / session.fps);
    reset(session);
    show(zh ? `录像停止（${error?.message || error}）。最后确认备份 ${saved}；可在录制设置 → 录像备份中恢复。` : `Recording stopped (${error?.message || error}). Last confirmed backup ${saved}. Recover it in Recording settings → Recording backups.`);
  }
  function deadline(session, ms, text) {
    clearTimeout(session.deadline);
    session.deadline = setTimeout(() => fail(session, new Error(text)), ms);
  }
  function progress(session) {
    if (session !== recording || !session.queue) return;
    const total = formatTime(session.queue.frames / session.fps), saved = formatTime(session.rawFrames / session.fps);
    if (session.stopping) {
      const webm=session.format==='webm';
      const pct = webm?Math.min(10,Math.floor(session.rawFrames/Math.max(1,session.queue.frames)*10)):Math.min(90, Math.floor(session.committed / Math.max(1, session.queue.frames) * 90));
      button.textContent = (zh ? '导出 ' : 'Saving ') + pct + '%';
      if(webm)show(zh?`原始备份 ${saved} / ${total} · ${pct}%`:`Source backup ${saved} / ${total} · ${pct}%`);
      else show(zh ? `原始备份 ${saved} / ${total} · 已编码 ${formatTime(session.committed/session.fps)} · ${pct}%` : `Source backup ${saved} / ${total} · encoded ${formatTime(session.committed/session.fps)} · ${pct}%`);
    } else {
      button.textContent = total;
      button.title = stopLabel + ' · ' + (zh ? '已备份 ' : 'Backed up ') + saved;
      show(zh ? `录制 ${total} · 原始备份 ${saved} · ${formatSize(session.rawBytes)}${session.encoderFailed?' · 编码器异常，原始数据继续保存':''}` : `Recording ${total} · source backup ${saved} · ${formatSize(session.rawBytes)}${session.encoderFailed?' · encoder failed; source capture continues':''}`);
    }
  }
  function encoderFailed(session,error) {
    if(session!==recording||session.encoderFailed)return;
    clearTimeout(session.encoderDeadline);session.encoderFailed=true;session.worker?.terminate();
    console.error('[Arcade recording encoder]',error);pump(session);
  }
  function encoderCommand(session,data) {
    clearTimeout(session.encoderDeadline);
    session.encoderDeadline=setTimeout(()=>encoderFailed(session,new Error('Encoding timed out')),90000);
    try{session.worker.postMessage(data);}catch(e){encoderFailed(session,e);}
  }
  function pump(session) {
    if(session!==recording||!session.queue)return;
    try{
      // The disk spool runs separately from the synchronous WASM encoder.
      // Only one bounded raw batch is in flight, even if encoding falls behind.
      if(!session.rawInFlight&&!session.rawFinishing&&(!session.stopping||session.audioClosed)){
        const batch=session.queue.take(performance.now()-session.start,session.stopping);
        if(batch){session.rawInFlight=true;const transfer=[batch.pixels.buffer];if(batch.pcm)transfer.push(batch.pcm.buffer);
          deadline(session,30000,zh?'原始数据保存超时':'Source backup write timed out');session.rawWorker.postMessage(batch,transfer);
        }else if(session.stopping&&!session.queue.pending){session.rawFinishing=true;deadline(session,15000,'Source storage close timed out');session.rawWorker.postMessage({type:'finish'});}
      }
      if(session.format==='webm'){if(session.rawDone&&!session.finishing){session.finishing=true;complete(session);}return;}
      if(session.encoderFailed){if(session.rawDone)fail(session,new Error(zh?'编码未完成，可从完整原始备份重新导出':'Encoding incomplete; re-export from source backup'));return;}
      if(!session.encoderReady||session.inFlight||session.finishing)return;
      if(session.rawFrames>session.committed){session.inFlight=true;encoderCommand(session,{type:'batch',startFrame:session.committed,count:Math.min(session.fps*2,session.rawFrames-session.committed)});}
      else if(session.rawDone){session.finishing=true;encoderCommand(session,{type:'finish'});}
    }catch(e){fail(session,e);}
  }
  async function stop(session, reason = '') {
    if (session !== recording || session.stopping || !session.queue) return;
    session.stopping = true;
    session.reason = reason;
    cancelAnimationFrame(session.frame);
    button.disabled = true;
    button.dataset.recording = 'encoding';
    button.textContent = zh ? '导出 0%' : 'Saving 0%';
    try {
      // The worklet flushes its short tail before we send the final batch.
      // A suspended audio context must not block video finalization indefinitely.
      await Promise.race([disconnectMixer(session), new Promise(resolve => setTimeout(resolve, 1000))]);
    } catch (error) { console.warn('[Arcade MP4 audio flush]', error); }
    if (session !== recording) return;
    session.audioClosed = true;
    progress(session);
    pump(session);
  }
  async function checkSpace(session) {
    if(session.spaceCheck||session!==recording||session.stopping)return;
    session.spaceCheck=true;
    try{const estimate=await navigator.storage.estimate?.();
      if(session===recording&&!session.stopping&&estimate?.quota>0&&Number.isFinite(estimate.usage)&&estimate.quota-estimate.usage<reserveBytes){
        if(session.queue)stop(session,zh?'本地存储空间不足，已停止并保留录像。':'Low local storage; stopped to preserve the recording.');
        else fail(session,new Error(zh?'本地录像可用空间不足':'Insufficient local recording storage'));
      }
    }catch{/* A quota estimate is advisory; actual disk writes still report failure. */}
    finally{session.spaceCheck=false;}
  }
  function begin(session, mixer) {
    session.start = performance.now();
    session.queue = new RecordingCapture({...session, pixels: runtime.screen.data});
    session.disconnect = mixer?.connect(samples => {
      if (session !== recording || session.audioClosed) return;
      try {
        const estimated = Math.round((performance.now() - session.start) * session.sampleRate / 1000) - samples.length;
        // Keep consecutive PCM blocks contiguous. Correct large gaps (e.g. a
        // paused mixer) using elapsed time, without adding unbounded silence.
        const cursor = session.audioCursor;
        const offset = cursor == null ? estimated : !session.stopping && estimated > cursor + session.sampleRate / 8 ? estimated : cursor;
        session.audioCursor = offset + samples.length;
        session.queue.audio(samples, offset);
      } catch (error) { fail(session, error); }
    });
    function capture() {
      if (session !== recording || session.stopping) return;
      try {
        const target = 1 + Math.floor((performance.now() - session.start) * session.fps / 1000);
        if (!session.queue.capture(runtime.screen.data, target)) {
          stop(session, zh ? '磁盘保存速度跟不上录制，已自动停止以保护录像。' : 'Disk backup could not keep up; recording stopped to protect the video.');
          return;
        }
        pump(session);
        if (session === recording) session.frame = requestAnimationFrame(capture);
      } catch (error) { fail(session, error); }
    }
    button.disabled = false;
    button.dataset.recording = 'active';
    button.setAttribute('aria-label', stopLabel);
    button.title = stopLabel;
    button.textContent = '0:00';
    session.timer = setInterval(() => { pump(session); progress(session); if(performance.now()-(session.lastSpaceCheck||0)>5000){session.lastSpaceCheck=performance.now();checkSpace(session);} }, 500);
    capture();
  }
  async function complete(session) {
    clearTimeout(session.deadline);clearTimeout(session.encoderDeadline);clearInterval(session.timer);
    const reason=session.reason;
    try{
      const fmt=session.format;
      const entry=fmt==='webm'?{...session,game:host.dataset.game,frames:session.rawFrames}:await getRecording(session.id);if(session!==recording)return;
      if(!entry||entry.frames!==session.queue.frames||entry.frames!==session.rawFrames)throw new Error(zh?'备份帧数不完整':'Backup frame count is incomplete');
      if(!disposed){const blob=await exportRecording(entry,fmt,p=>{const percent=fmt==='webm'?10+Math.floor(p*0.9):90+Math.floor(p/10);button.textContent=(zh?'导出 ':'Saving ')+percent+'%';show((zh?(fmt==='webm'?'编码 ':'封装 '):(fmt==='webm'?'Encoding ':'Packaging '))+fmt.toUpperCase()+' '+percent+'%');});if(!disposed)download(entry,blob,fmt);}
      reset(session);
      show((reason?reason+' ':'')+(zh?`导出 100% · 已发起 ${fmt.toUpperCase()} 下载（${formatTime(entry.frames/entry.fps)}），原始录像备份仍保留。`:`Export 100% · ${fmt.toUpperCase()} download requested (${formatTime(entry.frames/entry.fps)}). Source backup retained.`));
    }catch(error){fail(session,error);}
  }
  button.addEventListener('click', async () => {
    canvas.focus();
    if (recoveryBusy) return;
    if (recording) return stop(recording);
    show('');
    const created = Date.now();
    const session = recording = {...options.selected, id: created + '-' + crypto.randomUUID(), created, width: runtime.screen.width, height: runtime.screen.height, committed: 0, bytes: 0, rawFrames:0, rawBytes:0};
    options.lock(true);
    button.dataset.recording = 'loading';
    button.textContent = zh ? '准备中' : 'Loading';
    button.disabled = true;
    window.addEventListener('beforeunload', warnUnload);
    deadline(session, 90000, zh ? '录制初始化超时' : 'Recording initialization timed out');
    try {
      if (!navigator.storage?.getDirectory) throw new Error(zh ? '浏览器不支持安全录像存储，请使用 HTTPS 或 localhost' : 'Safe recording storage requires a supported browser on HTTPS or localhost');
      // Persistent storage is best-effort; never block capture on a permission prompt.
      navigator.storage.persist?.().catch(() => {});
      if(!navigator.locks)throw new Error(zh?'浏览器不支持安全录像锁':'Browser does not support safe recording locks');
      await checkSpace(session);if(recording!==session)return;
      const mixer=await runtime.audio.prepareRecording(pcmModule);
      if(recording!==session)return;
      if(!mixer)throw new Error(zh?'游戏音频接口不可用，无法保证完整录制':'Game audio interface unavailable; cannot guarantee a complete recording');
      session.sampleRate=mixer.sampleRate;
      const meta={type:'start',id:session.id,game:host.dataset.game,created,scale:session.scale,fps:session.fps,width:session.width,height:session.height,sampleRate:session.sampleRate};
      const raw=session.rawWorker=new Worker(new URL('./recording-raw-worker.js',import.meta.url),{type:'module'});
      raw.onerror=e=>fail(session,new Error(e.message||'Source backup worker failed'));
      raw.onmessageerror=()=>fail(session,new Error('Invalid source backup response'));
      raw.onmessage=({data})=>{if(recording!==session)return;try{
        if(data.type==='ready'){clearTimeout(session.deadline);begin(session,mixer);}
        else if(data.type==='raw-committed'){
          if(!session.rawInFlight||data.frames<=session.rawFrames||data.frames>session.queue.frames||data.bytes<=session.rawBytes)throw new Error('Invalid source backup commit');
          clearTimeout(session.deadline);session.rawInFlight=false;session.rawFrames=data.frames;session.rawBytes=data.bytes;pump(session);progress(session);
        }else if(data.type==='done'){clearTimeout(session.deadline);session.rawDone=true;pump(session);}
        else throw new Error(data.message||'Unexpected source backup response');
      }catch(e){fail(session,e);}};
      raw.postMessage(meta);
      if(session.format==='webm')return; // WebM encodes directly from the closed raw archive.
      try{
        const worker=session.worker=new Worker(new URL('./recording-worker.js',import.meta.url),{type:'module'});
        worker.onerror=e=>encoderFailed(session,new Error(e.message||'Recording encoder failed'));
        worker.onmessageerror=()=>encoderFailed(session,new Error('Invalid recording encoder response'));
        worker.onmessage=({data})=>{if(recording!==session||session.encoderFailed)return;try{
          if(data.type==='ready'){clearTimeout(session.encoderDeadline);session.encoderReady=true;pump(session);}
          else if(data.type==='committed'){
            if(!session.inFlight||data.frames<=session.committed||data.frames>session.rawFrames||data.bytes<=session.bytes)throw new Error('Invalid encoding commit');
            clearTimeout(session.encoderDeadline);session.inFlight=false;session.committed=data.frames;session.bytes=data.bytes;pump(session);progress(session);
          }else if(data.type==='done')complete(session);
          else throw new Error(data.message||'Unexpected encoder response');
        }catch(e){encoderFailed(session,e);}};
        encoderCommand(session,meta);
      }catch(e){encoderFailed(session,e);}
    } catch (error) { fail(session, error); }
  });
  return () => {
    disposed = true;
    if (recording) {
      // Same-document navigation can finish the bounded queue into its backup;
      // an actual page close still leaves all prior commits intact.
      if (recording.queue) stop(recording);
      else reset(recording);
    }
    options.dispose();
    button.remove();
  };
}

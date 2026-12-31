import pcmModule from './recording-pcm.js?url&no-inline';
import { RecordingCapture } from './recording-capture.js';
import { getRecording, listRecordings, deleteRecording } from './recording-storage.js';
import {listRawRecordings, deleteRawRecording} from './recording-raw.js';
import {recordingQuality,QUALITY_PRESETS,AUDIO_RATES,STORAGE_LIMITS,codecForFormat,canExportFormat,MAX_PENDING_RAW_BYTES} from './recording-quality.js';
import {RECORDING_FORMATS, exportRecording, deleteRecordingExports} from './recording-export.js';


function recordingOptions(actions, canvas, zh, onOpen) {
  const key = 'boss-rush-recording-options';
  const scales = [1, 2, 3, 4];
  const rates = [24, 60, 120];
  let scale = 1, fps = 60, format = 'mp4', quality=recordingQuality();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (scales.includes(saved?.scale)) scale = saved.scale;
    if (rates.includes(saved?.fps)) fps = saved.fps;
    if (RECORDING_FORMATS.includes(saved?.format)) format = saved.format;
    quality=recordingQuality(saved||{});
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
  panel.innerHTML = `<header><strong>${title}</strong></header>
    <div class="record-basic">
      <fieldset><legend>${zh?'分辨率':'Resolution'}</legend><small data-resolution></small><div class="record-choices" data-scale></div></fieldset>
      <fieldset><legend>${zh?'帧率 (FPS)':'Frame rate (FPS)'}</legend><div class="record-choices" data-fps></div></fieldset>
      <fieldset><legend>${zh?'格式':'Format'}</legend><div class="record-choices" data-format></div></fieldset>
      <fieldset><legend>${zh?'画质':'Quality'}</legend><div class="record-choices" data-quality></div></fieldset>
    </div>
    <details data-record-advanced><summary>${zh?'高级设置':'Advanced settings'}</summary>
      <label class="record-setting-row" data-bitrate-field hidden>${zh?'视频码率 (kbps)':'Video bitrate (kbps)'}<input data-bitrate type="number" min="100" max="50000" step="100" inputmode="numeric"></label>
      <small data-size-estimate hidden></small>
      <small data-quality-hint></small>
      <fieldset><legend>${zh?'音频码率 (kbps)':'Audio bitrate (kbps)'}</legend><div class="record-choices" data-audio></div></fieldset>
      <fieldset><legend>${zh?'单次空间预算 (MiB)':'Storage budget (MiB)'}</legend><div class="record-choices" data-limit></div></fieldset>
      <label data-archive-label><input type="checkbox" data-archive> ${zh?'保留全程原始数据':'Keep full original data'}</label>
      <p data-archive-hint></p>
    </details>
    <details data-record-history><summary>${zh?'录像备份':'Recording backups'}</summary><section data-recording-backups aria-live="polite"></section></details>`;
  actions.append(trigger, panel);
  const scaleGroup = panel.querySelector('[data-scale]');
  const fpsGroup = panel.querySelector('[data-fps]');
  const formatGroup = panel.querySelector('[data-format]');
  const qualityGroup=panel.querySelector('[data-quality]'),audioGroup=panel.querySelector('[data-audio]'),limitGroup=panel.querySelector('[data-limit]');
  const bitrateInput=panel.querySelector('[data-bitrate]'),archiveInput=panel.querySelector('[data-archive]');
  const advanced=panel.querySelector('[data-record-advanced]'),history=panel.querySelector('[data-record-history]');
  const qualityNames=zh?['省空间','标准','高清','自定义码率','无损']:['Small','Standard','High','Custom bitrate','Lossless'];
  const groups=[scaleGroup,fpsGroup,formatGroup,qualityGroup,audioGroup,limitGroup];
  function persist(){try{localStorage.setItem(key,JSON.stringify({scale,fps,format,...quality}));}catch{}}
  function values(group){return group===scaleGroup?scales:group===fpsGroup?rates:group===formatGroup?RECORDING_FORMATS:group===qualityGroup?QUALITY_PRESETS:group===audioGroup?AUDIO_RATES:STORAGE_LIMITS;}
  function current(group){return group===scaleGroup?scale:group===fpsGroup?fps:group===formatGroup?format:group===qualityGroup?quality.quality:group===audioGroup?quality.audioKbps:quality.limitMiB;}

  function refresh() {
    panel.querySelector('[data-resolution]').textContent=canvas.width*scale+' × '+canvas.height*scale;
    trigger.title = title + ' · ' + scale + '× · ' + fps + ' FPS';
    const custom=quality.quality==='bitrate';
    panel.querySelector('[data-bitrate-field]').hidden=!custom;
    panel.querySelector('[data-size-estimate]').hidden=!custom;
    bitrateInput.value=quality.videoKbps;archiveInput.checked=quality.archiveRaw;
    panel.querySelector('[data-size-estimate]').textContent=(zh?'约 ':'~ ')+((quality.videoKbps+quality.audioKbps)*60/8000).toFixed(1)+' MB/min';
    panel.querySelector('[data-quality-hint]').textContent=quality.quality==='lossless'?(format==='webm'?(zh?'无损画面，音频有损':'Lossless picture, lossy audio'):(zh?'无损编码，色彩转换和音频有损':'Lossless coding; color conversion and audio are lossy')):custom?(zh?'目标码率，大小为估算值':'Target bitrate; size is approximate'):'';
    panel.querySelector('[data-quality-hint]').hidden=!custom&&quality.quality!=='lossless';
    panel.querySelector('[data-archive-hint]').textContent=quality.archiveRaw?(zh?'原始数据计入空间预算，可能很大。':'Source data can be large and counts toward budget.'):(zh?'自动保留压缩录像，达到预算时保存并停止。':'Compressed backup is automatic; stops and saves near budget.');
    for(const group of groups)for(const option of group.children)option.setAttribute('aria-pressed',String(option.value===String(current(group))));
  }
  for (const group of groups) {
    for (const value of values(group)) {
      const option=document.createElement('button');
      option.type='button';
      option.value=String(value);
      option.textContent=group===scaleGroup?value+'×':group===formatGroup?value.toUpperCase():group===qualityGroup?qualityNames[QUALITY_PRESETS.indexOf(value)]:String(value);
      option.onclick=()=>{
        if(group===scaleGroup)scale=value;
        else if(group===fpsGroup)fps=value;
        else if(group===formatGroup)format=value;
        else if(group===qualityGroup){quality.quality=value;if(value==='bitrate')advanced.open=true;}
        else if(group===audioGroup)quality.audioKbps=value;
        else quality.limitMiB=value;
        refresh();persist();
      };
      group.append(option);
    }
  }
  bitrateInput.onchange=()=>{quality=recordingQuality({...quality,videoKbps:Math.min(50000,Math.max(100,Math.round(Number(bitrateInput.value)||2000)))});refresh();persist();};
  archiveInput.onchange=()=>{quality.archiveRaw=archiveInput.checked;refresh();persist();};
  refresh();
  history.addEventListener('toggle',()=>{if(history.open&&!panel.hidden)onOpen?.(panel.querySelector('[data-recording-backups]'));});
  const setOpen = open => {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if(open&&history.open)onOpen?.(panel.querySelector('[data-recording-backups]'));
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
    get selected() { return {scale, fps, format,...quality,codec:codecForFormat(format)}; },
    dispose() { controller.abort(); panel.remove(); trigger.remove(); },
  };
}

const formatTime = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
const formatSize = bytes => (bytes / 1048576).toFixed(1) + ' MiB';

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
  async function recoverRaw(entry, onProgress, codec=entry.codec||'mp4', override=null) {
    const work = async () => {
      const prior=await getRecording(entry.id).catch(e=>{if(e.name==='NotFoundError')return null;throw e;});
      const resume=!override&&!!prior&&(prior.codec||'mp4')===codec;
      const id=resume?entry.id:entry.id+'-retry-'+crypto.randomUUID();
      let frames=resume?prior.frames:0,timer;
      if((entry.rawStart||0)>frames||frames>entry.rawFrames)throw Error('Missing source frames before recovery point');
      const worker = new Worker(new URL('./recording-worker.js', import.meta.url), {type:'module'});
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
          const {game,created,fps,scale,width,height,sampleRate,quality,videoKbps,audioKbps,limitMiB,archiveRaw}=entry;
          command({game,created,fps,scale,width,height,sampleRate,quality,videoKbps,audioKbps,limitMiB,archiveRaw,...(override||{}),codec,type:'start',id,rawId:entry.id,resume,resumeFrames:frames});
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
    const hint = make('p', zh ? '下载后仍保留备份，可手动删除。' : 'Backups remain after download until manually deleted.');
    const loading = make('p', zh ? '读取中…' : 'Loading…');
    panel.replaceChildren(hint, loading);
    try {
      const encoded = await listRecordings(host.dataset.game, recording?.id), raw = await listRawRecordings(host.dataset.game, recording?.id);
      const byId=new Map(encoded.map(e=>[e.id,e]));
      for(const e of raw)byId.set(e.id,{...e,...byId.get(e.id),rawStart:e.rawStart,rawFrames:e.rawFrames,rawBytes:e.rawBytes});
      const entries=[...byId.values()].sort((a,b)=>b.created-a.created);
      if (request !== backupRequest || disposed) return;
      panel.replaceChildren(hint);
      if (!entries.length) panel.append(make('p', zh ? '暂无可恢复录像' : 'No recordings to recover'));
      for (const entry of entries) {
        const row = document.createElement('div'); row.className = 'record-backup';
        const time = make('div', new Date(entry.created).toLocaleString());
        const summary = make('div', formatTime(Math.max(entry.frames||0,entry.rawFrames||0)/entry.fps) + ' · ' + formatSize((entry.bytes||0)+(entry.rawBytes||0)) + ' · ' + entry.fps + ' FPS');
        const qualityInfo=make('div', (entry.codec==='webm'?'VP9':'H.264')+' · '+(entry.quality==='bitrate'?entry.videoKbps+' kbps':({economy:zh?'省空间':'Small',balanced:zh?'标准':'Standard',high:zh?'高清':'High',lossless:zh?'无损编码':'Lossless coding'}[entry.quality]||(zh?'旧版画质':'Legacy quality')))+' · '+(entry.audioKbps||128)+' kbps '+(zh?'音频':'audio'));
        const note=make('p',entry.rawFrames>(entry.frames||0)?(zh?'含尚未编码的原始数据，导出时恢复。':'Includes unencoded source data; restored on export.'):(entry.rawStart===0&&entry.rawFrames>0&&entry.rawFrames>=(entry.frames||0)?(zh?'完整原始备份':'Full source archive'):(zh?'压缩视频备份':'Compressed video backup')));
        const controls = document.createElement('div');
        const select=document.createElement('select');select.setAttribute('aria-label',zh?'导出格式':'Export format');
        for(const f of RECORDING_FORMATS){const o=make('option',f.toUpperCase());o.value=f;if(!canExportFormat(entry,f)){o.disabled=true;o.textContent+=' '+(zh?'（需完整原始备份）':'(full source required)');}select.append(o);}select.value=canExportFormat(entry,options.selected.format)?options.selected.format:entry.codec==='webm'?'webm':'mp4';
        const fullRaw=entry.rawStart===0&&entry.rawFrames>0&&entry.rawFrames>=(entry.frames||0);
        const reencodeLabel=make('label','');const reencode=document.createElement('input');reencode.type='checkbox';reencodeLabel.append(reencode,document.createTextNode(zh?' 按当前画质与码率重新编码':' Re-encode using current quality/bitrate'));reencodeLabel.hidden=!fullRaw;
        const save = make('button', zh ? '下载' : 'Download');
        const remove = make('button', zh ? '删除备份' : 'Delete backup');
        save.type = remove.type = 'button';
        save.onclick = async () => {
          if(recoveryBusy||recording)return;
          recoveryBusy=true;window.addEventListener('beforeunload',warnUnload);save.disabled=remove.disabled=select.disabled=reencode.disabled=true;button.disabled=true;
          const fmt=select.value;let pct=0;
          const update=p=>{pct=Math.max(pct,p);save.textContent=pct+'%';show((zh?'导出 ':'Exporting ')+fmt.toUpperCase()+' '+pct+'%');};
          try {
            const codec=fmt==='mkv'&&entry.codec==='webm'?'webm':codecForFormat(fmt),same=codec===(entry.codec||'mp4');
            const override=fullRaw&&reencode.checked?{quality:options.selected.quality,videoKbps:options.selected.videoKbps,audioKbps:options.selected.audioKbps}:null;
            const needsRecovery=(entry.rawFrames||0)>(entry.frames||0)||!same||!!override;
            const found=needsRecovery?await recoverRaw(entry,update,codec,override):await getRecording(entry.id);
            if(!found)throw new Error('No committed video');
            const blob=await exportRecording(found,fmt,p=>update(needsRecovery?90+Math.floor(p/10):p));
            download(found,blob,fmt);
            show(zh?'导出 100% · 已发起下载，原始备份仍保留。':'Export 100% · download requested. Recording backup retained.');
          } catch(error){show((zh?'录像导出失败，备份仍保留：':'Export failed; source backup retained: ')+error.message);}
          finally{recoveryBusy=false;window.removeEventListener('beforeunload',warnUnload);button.disabled=false;save.disabled=remove.disabled=select.disabled=reencode.disabled=false;save.textContent=zh?'下载':'Download';}
        };
        remove.onclick = async () => {
          if(recoveryBusy||recording)return;
          if (!confirm(zh ? '永久删除这份本地录像及原始帧备份？请先确认视频已经下载并可以播放。' : 'Permanently delete this local recording and source frames? Verify the downloaded video first.')) return;
          remove.disabled = save.disabled = true;
          try { await deleteRawRecording(entry.id,async()=>{try{await deleteRecording(entry.id);}catch(e){if(e.name!=='NotFoundError')throw e;}await deleteRecordingExports(entry.id);}); await refreshBackups(panel); }
          catch (error) { show((zh ? '无法删除备份：' : 'Cannot delete backup: ') + error.message); remove.disabled = save.disabled = false; }
        };
        controls.append(select,save,remove);row.append(time,summary,qualityInfo,note,reencodeLabel,controls);panel.append(row);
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
    const saved = formatTime(Math.max(session.rawFrames||0,session.committed||0) / session.fps);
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
      const pct=Math.min(90,Math.floor(session.committed/Math.max(1,session.queue.frames)*90));
      button.textContent=(zh?'导出 ':'Saving ')+pct+'%';
      show(zh?`已备份 ${saved} / ${total} · 已编码 ${formatTime(session.committed/session.fps)} · ${pct}%`:`Backed up ${saved} / ${total} · encoded ${formatTime(session.committed/session.fps)} · ${pct}%`);
    } else {
      button.textContent = total;
      button.title = stopLabel + ' · ' + (zh ? '已备份 ' : 'Backed up ') + saved;
      show(zh ? `录制 ${total} · 已备份 ${saved} · ${formatSize(session.rawBytes+session.bytes)}${session.encoderFailed?' · 编码器异常，正在保存剩余数据':''}` : `Recording ${total} · backup ${saved} · ${formatSize(session.rawBytes+session.bytes)}${session.encoderFailed?' · encoder failed; saving pending source':''}`);
    }
  }
  function encoderFailed(session,error) {
    if(session!==recording||session.encoderFailed)return;
    clearTimeout(session.encoderDeadline);session.encoderFailed=true;session.worker?.terminate();
    console.error('[Arcade recording encoder]',error);if(!session.queue){fail(session,error);return;}if(!session.stopping)stop(session,zh?'编码器异常，已停止并保留录像。':'Encoder failed; stopped with backup.');else pump(session);
  }
  function encoderCommand(session,data) {
    clearTimeout(session.encoderDeadline);
    session.encoderDeadline=setTimeout(()=>encoderFailed(session,new Error('Encoding timed out')),90000);
    try{session.worker.postMessage(data);}catch(e){encoderFailed(session,e);}
  }
  function pump(session) {
    if(session!==recording||!session.queue)return;
    try{
      // Serialize writes/pruning. Prune only data acknowledged by the encoded
      // store AFTER its media and journal have both been flushed.
      if(!session.rawInFlight&&!session.rawFinishing){
        if(!session.archiveRaw&&session.committed>(session.prunedFrames||0)){
          session.rawInFlight=true;session.pruneTarget=session.committed;
          deadline(session,30000,'Source cleanup timed out');session.rawWorker.postMessage({type:'prune',frames:session.pruneTarget});
        }else if(!session.stopping||session.audioClosed){
          const batch=session.queue.take(performance.now()-session.start,session.stopping);
          if(batch){session.rawInFlight=true;const transfer=[batch.pixels.buffer];if(batch.pcm)transfer.push(batch.pcm.buffer);
            deadline(session,30000,zh?'原始数据保存超时':'Source backup write timed out');session.rawWorker.postMessage(batch,transfer);
          }else if(session.stopping&&!session.queue.pending&&(session.encoderFailed||session.committed===session.rawFrames)){
            session.rawFinishing=true;deadline(session,15000,'Source storage close timed out');session.rawWorker.postMessage({type:'finish'});
          }
        }
      }
      if(session.encoderFailed){if(session.rawDone)fail(session,new Error(zh?'编码未完成，可从备份恢复':'Encoding incomplete; recover from backup'));return;}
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
  function checkBudget(session){
    if(session!==recording||session.stopping||!session.queue)return;
    if(session.bytes+session.rawBytes>=session.limitMiB*1048576){stop(session,zh?'已达到录像空间预算，停止并保留录像。':'Recording storage budget reached; saved recording.');return;}
    if(!session.archiveRaw&&session.rawBytes>=MAX_PENDING_RAW_BYTES&&session.queue.frames-session.committed>=session.fps*4)stop(session,zh?'编码速度跟不上录制，已停止并保留全部已捕获片段；请降低分辨率、帧率或画质。':'Encoder fell behind; stopped and preserved captured batches. Lower resolution, frame rate or quality.');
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
        checkBudget(session);pump(session);
        if (session === recording&&!session.stopping) session.frame = requestAnimationFrame(capture);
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
      const entry=await getRecording(session.id);if(session!==recording)return;
      if(!entry||entry.frames!==session.queue.frames||entry.frames!==session.rawFrames)throw new Error(zh?'备份帧数不完整':'Backup frame count is incomplete');
      if(!disposed){const blob=await exportRecording(entry,fmt,p=>{const percent=90+Math.floor(p/10);button.textContent=(zh?'导出 ':'Saving ')+percent+'%';show((zh?'封装 ':'Packaging ')+fmt.toUpperCase()+' '+percent+'%');});if(!disposed)download(entry,blob,fmt);}
      reset(session);
      show((reason?reason+' ':'')+(zh?`导出 100% · 已发起 ${fmt.toUpperCase()} 下载（${formatTime(entry.frames/entry.fps)}），录像备份仍保留。`:`Export 100% · ${fmt.toUpperCase()} download requested (${formatTime(entry.frames/entry.fps)}). Recording backup retained.`));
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
      const meta={type:'start',id:session.id,game:host.dataset.game,created,scale:session.scale,fps:session.fps,width:session.width,height:session.height,sampleRate:session.sampleRate,codec:session.codec,quality:session.quality,videoKbps:session.videoKbps,audioKbps:session.audioKbps,limitMiB:session.limitMiB,archiveRaw:session.archiveRaw};
      const maybeBegin=()=>{if(recording===session&&session.encoderReady&&session.rawReady&&!session.queue){clearTimeout(session.deadline);begin(session,mixer);}};
      const raw=session.rawWorker=new Worker(new URL('./recording-raw-worker.js',import.meta.url),{type:'module'});
      raw.onerror=e=>fail(session,new Error(e.message||'Source backup worker failed'));
      raw.onmessageerror=()=>fail(session,new Error('Invalid source backup response'));
      raw.onmessage=({data})=>{if(recording!==session)return;try{
        if(data.type==='ready'){session.rawReady=true;maybeBegin();}
        else if(data.type==='raw-committed'){
          if(!session.rawInFlight||data.frames<=session.rawFrames||data.frames>session.queue.frames||data.bytes<=session.rawBytes)throw new Error('Invalid source backup commit');
          clearTimeout(session.deadline);session.rawInFlight=false;session.rawFrames=data.frames;session.rawBytes=data.bytes;checkBudget(session);pump(session);progress(session);
        }else if(data.type==='pruned'){if(!session.rawInFlight||data.frames!==session.rawFrames||data.bytes>session.rawBytes)throw Error('Invalid prune acknowledgment');clearTimeout(session.deadline);session.rawInFlight=false;session.prunedFrames=session.pruneTarget;session.rawBytes=data.bytes;pump(session);progress(session);}
        else if(data.type==='done'){clearTimeout(session.deadline);session.rawDone=true;pump(session);}
        else throw new Error(data.message||'Unexpected source backup response');
      }catch(e){fail(session,e);}};
      raw.postMessage(meta);
      try{
        const worker=session.worker=new Worker(new URL('./recording-worker.js',import.meta.url),{type:'module'});
        worker.onerror=e=>encoderFailed(session,new Error(e.message||'Recording encoder failed'));
        worker.onmessageerror=()=>encoderFailed(session,new Error('Invalid recording encoder response'));
        worker.onmessage=({data})=>{if(recording!==session||session.encoderFailed)return;try{
          if(data.type==='ready'){clearTimeout(session.encoderDeadline);session.encoderReady=true;maybeBegin();pump(session);}
          else if(data.type==='committed'){
            if(!session.inFlight||data.frames<=session.committed||data.frames>session.rawFrames||data.bytes<=session.bytes)throw new Error('Invalid encoding commit');
            clearTimeout(session.encoderDeadline);session.inFlight=false;session.committed=data.frames;session.bytes=data.bytes;checkBudget(session);pump(session);progress(session);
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

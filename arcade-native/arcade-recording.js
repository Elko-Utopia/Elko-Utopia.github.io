import pcmModule from './recording-pcm.js?url&no-inline';
import { RecordingCapture, RecordingClock } from './recording-capture.js';
import { getRecording, listRecordings, deleteRecording } from './recording-storage.js';
import {listRawRecordings, deleteRawRecording} from './recording-raw.js';
import {recordingQuality,codecForFormat,canExportFormat} from './recording-quality.js';
import {RECORDING_FORMATS, exportRecording, deleteRecordingExports} from './recording-export.js';


function recordingOptions(actions, canvas, zh, onOpen) {
  const key = 'boss-rush-recording-options';
  const scales = [1, 2, 3, 4];
  const rates = [24, 60, 120];
  const presets = [500, 2000, 8000];
  let scale = 1, fps = 60, format = 'mp4', quality=recordingQuality({quality:'bitrate',videoKbps:2000});
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (scales.includes(saved?.scale)) scale = saved.scale;
    if (rates.includes(saved?.fps)) fps = saved.fps;
    if (RECORDING_FORMATS.includes(saved?.format)) format = saved.format;
    // Migrate old quality presets to visible target-size choices; preserve explicit
    // custom rates and lossless, and retain backup policy. Audio is automatic.
    if(saved) {
      quality=recordingQuality({...saved,audioKbps:128});
      if(quality.quality!=='bitrate'&&quality.quality!=='lossless') {
        quality.videoKbps={economy:500,balanced:2000,high:8000}[quality.quality];
        quality.quality='bitrate';
      }
    }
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
  // All recording UI is owned by the recording tools, never by game status.
  panel.innerHTML = `<header><strong>${title}</strong><button type="button" data-close-settings aria-label="${zh?'关闭':'Close'}">×</button></header>
    <p data-record-status role="status" hidden></p>
    <div class="record-basic">
      <fieldset><legend>${zh?'画面倍率':'Scale'}</legend><div class="record-choices" data-scale></div></fieldset>
      <fieldset><legend>${zh?'帧率':'Frame rate'}</legend><div class="record-choices" data-fps></div></fieldset>
      <fieldset><legend>${zh?'格式':'Format'}</legend><div class="record-choices" data-format></div></fieldset>
      <fieldset><legend>${zh?'画质':'Quality'}</legend><div class="record-choices" data-quality></div>
        <div class="record-quality-footer"><small data-size-estimate></small><button type="button" data-custom-toggle aria-expanded="false">${zh?'自定码率':'Custom bitrate'}</button></div>
        <div data-bitrate-field hidden><label class="record-setting-row">${zh?'视频码率 (kbps)':'Video bitrate (kbps)'}<input data-bitrate type="number" min="100" max="50000" step="100" inputmode="numeric"></label><button type="button" data-apply-bitrate>${zh?'应用':'Apply'}</button></div>
      </fieldset>
    </div>
    <details data-record-history><summary>${zh?'历史录像':'Saved recordings'}</summary><section data-recording-backups aria-live="polite"></section><label data-archive-label><input type="checkbox" data-archive> ${zh?'保留完整原始备份（占空间）':'Keep full source backup (uses extra space)'}</label></details>`;
  actions.append(trigger, panel);
  const scaleGroup=panel.querySelector('[data-scale]'),fpsGroup=panel.querySelector('[data-fps]'),formatGroup=panel.querySelector('[data-format]'),qualityGroup=panel.querySelector('[data-quality]');
  const bitrateInput=panel.querySelector('[data-bitrate]'),archiveInput=panel.querySelector('[data-archive]');
  const customToggle=panel.querySelector('[data-custom-toggle]'),bitrateField=panel.querySelector('[data-bitrate-field]');
  const history=panel.querySelector('[data-record-history]'),status=panel.querySelector('[data-record-status]');
  const groups=[scaleGroup,fpsGroup,formatGroup,qualityGroup];
  let customOpen=false;
  function persist(){try{localStorage.setItem(key,JSON.stringify({scale,fps,format,...quality}));}catch{}}
  function values(group){return group===scaleGroup?scales:group===fpsGroup?rates:group===formatGroup?RECORDING_FORMATS:[...presets,'lossless'];}
  function current(group){return group===scaleGroup?scale:group===fpsGroup?fps:group===formatGroup?format:quality.quality==='lossless'?'lossless':quality.videoKbps;}
  function refresh() {
    trigger.title=title+' · '+scale+'× · '+fps+' FPS';
    const lossless=quality.quality==='lossless',custom=!lossless&&!presets.includes(quality.videoKbps);
    archiveInput.checked=quality.archiveRaw;
    bitrateField.hidden=!customOpen;customToggle.setAttribute('aria-expanded',String(customOpen));
    customToggle.textContent=customOpen?(zh?'收起':'Close'):(zh?'自定码率':'Custom bitrate');
    customToggle.setAttribute('aria-pressed',String(custom));
    const mb=((quality.videoKbps+128)*60/8000).toFixed(1);
    panel.querySelector('[data-size-estimate]').textContent=lossless?(zh?'无损视频编码，文件较大':'Lossless video coding; larger files'): (custom?quality.videoKbps+' kbps · ':'')+(zh?'约 '+mb+' MB/分钟':'About '+mb+' MB/min');
    for(const group of groups)for(const option of group.children)option.setAttribute('aria-pressed',String(option.value===String(current(group))));
  }
  for(const group of groups)for(const value of values(group)){
    const option=document.createElement('button');option.type='button';option.value=String(value);
    option.textContent=group===scaleGroup?value+'×':group===fpsGroup?value+' FPS':group===formatGroup?(value==='webm'?'WebM':value.toUpperCase()):value==='lossless'?(zh?'无损':'Lossless'):(value/1000)+' Mbps';
    if(group===scaleGroup)option.title=canvas.width*value+'×'+canvas.height*value;
    if(group===qualityGroup)option.title=value==='lossless'?(zh?'无损视频编码；音频仍压缩':'Lossless video coding; audio compressed'):(zh?'目标视频码率 ':'Target video bitrate ')+value+' kbps';
    option.onclick=()=>{
      if(group===scaleGroup)scale=value;
      else if(group===fpsGroup)fps=value;
      else if(group===formatGroup)format=value;
      else {if(value==='lossless')quality.quality='lossless';else {quality.quality='bitrate';quality.videoKbps=value;}customOpen=false;}
      refresh();persist();
    };group.append(option);
  }
  customToggle.onclick=()=>{customOpen=!customOpen;if(customOpen)bitrateInput.value=quality.videoKbps;refresh();if(customOpen)bitrateInput.focus();};
  function applyBitrate(){const value=Number(bitrateInput.value);if(!Number.isInteger(value)||value<100||value>50000){bitrateInput.reportValidity();return;}quality=recordingQuality({...quality,quality:'bitrate',videoKbps:value,audioKbps:128});customOpen=false;refresh();persist();customToggle.focus();}
  panel.querySelector('[data-apply-bitrate]').onclick=applyBitrate;
  bitrateInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();applyBitrate();}});
  archiveInput.onchange=()=>{quality.archiveRaw=archiveInput.checked;refresh();persist();};
  refresh();
  history.addEventListener('toggle',()=>{if(history.open&&!panel.hidden)onOpen?.(panel.querySelector('[data-recording-backups]'));});
  const setOpen = open => {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if(open&&history.open)onOpen?.(panel.querySelector('[data-recording-backups]'));
  };
  trigger.onclick = () => setOpen(panel.hidden);
  panel.querySelector('[data-close-settings]').onclick=()=>{setOpen(false);trigger.focus();};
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
    lock(active) {
      setOpen(false);
      for(const el of panel.querySelectorAll('.record-basic button, .record-basic input, [data-archive]'))el.disabled=active;
    },
    status(text, problem=false) { if(status.textContent!==text)status.textContent=text; status.hidden=!text; trigger.toggleAttribute('data-record-attention',problem); if(problem)trigger.title=title+' · '+text; else trigger.title=title+' · '+canvas.width*scale+'×'+canvas.height*scale+' · '+fps+' FPS'; },
    get selected() { return {scale, fps, format,...quality,codec:codecForFormat(format)}; },
    dispose() { controller.abort(); panel.remove(); trigger.remove(); },
  };
}

const formatTime = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
const formatSize = bytes => (bytes / 1048576).toFixed(1) + ' MiB';

export function bindArcadeRecording(host, canvas, runtime) {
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

  function show(text, problem=false) { if (!disposed) options.status(text,problem); }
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
    // Release the temporary URL; the on-disk backup remains available.
    setTimeout(()=>URL.revokeObjectURL(url),120000);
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
        const q=entry.quality;
        const qualityInfo=make('div', `${entry.scale}× · ${entry.width*entry.scale}×${entry.height*entry.scale}`+' · '+(q==='bitrate'?(entry.videoKbps/1000)+' Mbps':q==='lossless'?(zh?'无损':'Lossless'):(zh?'自动画质':'Automatic quality')));
        const note=make('p',entry.rawFrames>(entry.frames||0)?(zh?'含尚未编码的原始数据，导出时恢复。':'Includes unencoded source data; restored on export.'):(entry.rawStart===0&&entry.rawFrames>0&&entry.rawFrames>=(entry.frames||0)?(zh?'完整原始备份':'Full source archive'):(zh?'压缩视频备份':'Compressed video backup')));
        const controls = document.createElement('div');
        const formats=make('div','');formats.className='record-choices';formats.setAttribute('role','group');formats.setAttribute('aria-label',zh?'导出格式':'Export format');
        let selectedFormat=canExportFormat(entry,options.selected.format)?options.selected.format:entry.codec==='webm'?'webm':'mp4';
        const setFormat=f=>{selectedFormat=f;for(const b of formats.children)b.setAttribute('aria-pressed',String(b.value===f));};
        for(const f of RECORDING_FORMATS){const b=make('button',f.toUpperCase());b.type='button';b.value=f;b.disabled=!canExportFormat(entry,f);if(b.disabled)b.title=zh?'需要完整原始备份才能转换编码':'Full original backup required to change codec';b.onclick=()=>setFormat(f);formats.append(b);}setFormat(selectedFormat);
        const lockFormats=active=>{for(const b of formats.children)b.disabled=active||!canExportFormat(entry,b.value);};
        const fullRaw=entry.rawStart===0&&entry.rawFrames>0&&entry.rawFrames>=(entry.frames||0);
        if(!fullRaw)note.textContent+=' '+(entry.codec==='webm'?(zh?'可直接导出 WebM、MKV。':'Direct export: WebM, MKV.'):(zh?'可直接导出 MP4、MKV、MOV。':'Direct export: MP4, MKV, MOV.'));
        const reencodeLabel=make('label','');const reencode=document.createElement('input');reencode.type='checkbox';reencodeLabel.append(reencode,document.createTextNode(zh?' 按当前画质与码率重新编码':' Re-encode using current quality/bitrate'));reencodeLabel.hidden=!fullRaw;
        const save = make('button', zh ? '下载' : 'Download');
        const remove = make('button', zh ? '删除备份' : 'Delete backup');
        save.type = remove.type = 'button';
        if(recording||recoveryBusy){save.disabled=remove.disabled=reencode.disabled=true;lockFormats(true);}
        save.onclick = async () => {
          if(recoveryBusy||recording)return;
          recoveryBusy=true;window.addEventListener('beforeunload',warnUnload);save.disabled=remove.disabled=reencode.disabled=true;lockFormats(true);button.disabled=true;
          const fmt=selectedFormat;let pct=0;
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
          } catch(error){show((zh?'录像导出失败，备份仍保留：':'Export failed; source backup retained: ')+error.message,true);}
          finally{recoveryBusy=false;window.removeEventListener('beforeunload',warnUnload);button.disabled=false;save.disabled=remove.disabled=reencode.disabled=false;lockFormats(false);save.textContent=zh?'下载':'Download';}
        };
        remove.onclick = async () => {
          if(recoveryBusy||recording)return;
          if (!confirm(zh ? '永久删除这份本地录像及原始帧备份？请先确认视频已经下载并可以播放。' : 'Permanently delete this local recording and source frames? Verify the downloaded video first.')) return;
          remove.disabled = save.disabled = true;
          try { await deleteRawRecording(entry.id,async()=>{try{await deleteRecording(entry.id);}catch(e){if(e.name!=='NotFoundError')throw e;}await deleteRecordingExports(entry.id);}); await refreshBackups(panel); }
          catch (error) { show((zh ? '无法删除备份：' : 'Cannot delete backup: ') + error.message,true); remove.disabled = save.disabled = false; }
        };
        controls.append(save,remove);row.append(time,summary,qualityInfo,note,formats,reencodeLabel,controls);panel.append(row);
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
    clearInterval(session.timer);clearInterval(session.captureTimer);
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
    show(zh ? `录像未完成：${error?.message || error}。已保存 ${saved}，可在历史录像中恢复。` : `Recording incomplete (${error?.message || error}). ${saved} saved; recover in Saved recordings.`,true);
  }
  function deadline(session, ms, text) {
    clearTimeout(session.deadline);
    session.deadline = setTimeout(() => fail(session, new Error(text)), ms);
  }
  function progress(session) {
    if (session !== recording || !session.queue || session.recovering) return;
    const total = formatTime(session.queue.frames / session.fps), saved = formatTime(session.rawFrames / session.fps);
    const warnings=[];
    if(session.encoderFailed)warnings.push(zh?'暂时无法编码，继续保存原始片段':'Encoder unavailable; keeping source');
    if(session.rawWriteError)warnings.push(zh?'保存暂时失败，正在重试：'+session.rawWriteError:'Retrying disk write: '+session.rawWriteError);
    if(session.clock?.blocked)warnings.push(zh?'写入积压，等待恢复采集':'Storage backlog; capture will resume');
    if(session.clock?.omittedMs>0)warnings.push(zh?`浏览器暂停或保存积压，未采集 ${(session.clock.omittedMs/1000).toFixed(1)} 秒`:`Browser suspended or storage blocked; ${(session.clock.omittedMs/1000).toFixed(1)}s not captured`);
    if(session.budgetWarning||session.lowSpace)warnings.push(zh?'本地备份空间较大，请留意磁盘容量':'Local storage is running low');
    const warning=warnings.length?' · '+warnings.join(' · '):'';
    if (session.stopping) {
      const pct=Math.min(90,Math.floor(session.committed/Math.max(1,session.queue.frames)*90));
      button.textContent=(zh?'导出 ':'Saving ')+pct+'%';
      show((zh?`已备份 ${saved} / ${total} · 已编码 ${formatTime(session.committed/session.fps)} · ${pct}%`:`Saved ${saved} / ${total} · encoded ${formatTime(session.committed/session.fps)} · ${pct}%`)+warning,!!warnings.length);
    } else {
      button.textContent = total;
      button.title = stopLabel + ' · ' + (zh ? '已保存 ' : 'Saved ') + saved + warning;
      show((zh ? `录制 ${total} · 已保存 ${saved} · ${formatSize(session.rawBytes+session.bytes)}` : `Recording ${total} · saved ${saved} · ${formatSize(session.rawBytes+session.bytes)}`)+warning,!!warnings.length);
    }
  }
  function encoderFailed(session,error) {
    if(session!==recording||session.encoderFailed)return;
    clearTimeout(session.encoderDeadline);session.encoderFailed=true;session.worker?.terminate();
    console.error('[Arcade recording encoder]',error);
    // Keep capturing to the independent source store. Try recovery after Stop.
    session.maybeBegin?.();pump(session);progress(session);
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
      if(!session.rawInFlight&&!session.rawFinishing&&performance.now()>=(session.rawRetryAt||0)){
        const canPrune=!session.archiveRaw&&session.committed>(session.prunedFrames||0)&&performance.now()>=(session.pruneRetryAt||0);
        if(canPrune&&(session.pendingBatch||!session.queue.ready(session.clock.elapsedMs,session.stopping))){
          session.rawInFlight=true;session.pruneTarget=session.committed;
          session.rawWorker.postMessage({type:'prune',frames:session.pruneTarget});
        }else if(!session.stopping||session.audioClosed){
          const batch=session.pendingBatch||session.queue.take(session.clock.elapsedMs,session.stopping);
          if(batch){session.rawInFlight=true;session.pendingBatch=batch;
            // Retain one in-flight batch until its durable acknowledgement.
            session.rawWorker.postMessage(batch);
          }else if(session.stopping&&!session.queue.pending&&(session.encoderFailed||session.committed===session.rawFrames)){
            session.rawFinishing=true;session.rawWorker.postMessage({type:'finish'});
          }
        }
      }
      if(session.encoderFailed){if(session.rawDone&&!session.recovering)finishFromBackup(session);return;}
      if(!session.encoderReady||session.inFlight||session.finishing)return;
      if(session.rawFrames>session.committed){session.inFlight=true;encoderCommand(session,{type:'batch',startFrame:session.committed,count:Math.min(session.fps*2,session.rawFrames-session.committed)});}
      else if(session.rawDone){session.finishing=true;encoderCommand(session,{type:'finish'});}
    }catch(e){fail(session,e);}
  }
  async function stop(session, reason = '') {
    if (session !== recording || session.stopping || !session.queue) return;
    session.stopping = true;
    session.reason = reason;
    cancelAnimationFrame(session.frame);clearInterval(session.captureTimer);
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
    if(session!==recording)return;
    session.budgetWarning=session.bytes+session.rawBytes>=session.limitMiB*1048576;
  }
  async function checkSpace(session) {
    if(session.spaceCheck||session!==recording||session.stopping)return;
    session.spaceCheck=true;
    try{const estimate=await navigator.storage.estimate?.();
      if(session===recording&&estimate?.quota>0&&Number.isFinite(estimate.usage))session.lowSpace=estimate.quota-estimate.usage<reserveBytes;
    }catch{/* Advisory only. Actual disk errors are handled by the source store. */}
    finally{session.spaceCheck=false;}
  }
  function begin(session, mixer) {
    session.start = performance.now();
    session.queue = new RecordingCapture({...session, pixels: runtime.screen.data});
    session.clock = new RecordingClock(session.start);
    session.disconnect = mixer?.connect(samples => {
      if (session !== recording || session.audioClosed) return;
      try {
        if(session.clock.blocked)return;
        const estimated = Math.round(Math.min(session.clock.project(performance.now()),session.queue.maxFrames*1000/session.fps) * session.sampleRate / 1000) - samples.length;
        const cursor = session.audioCursor;
        const offset = cursor == null || session.audioEpoch!==session.clock.epoch || Math.abs(estimated-cursor)>session.sampleRate/8 ? estimated : cursor;
        session.audioEpoch=session.clock.epoch;
        session.audioCursor = offset + samples.length;
        session.queue.audio(samples, offset);
      } catch (error) { fail(session, error); }
    });
    function sample() {
      if (session !== recording || session.stopping) return;
      try {
        pump(session);
        session.clock.capture(session.queue,runtime.screen.data,performance.now());
        checkBudget(session);pump(session);
      } catch (error) { fail(session, error); }
    }
    function capture(){sample();if(session===recording&&!session.stopping)session.frame=requestAnimationFrame(capture);}
    button.disabled = false;
    button.dataset.recording = 'active';
    button.setAttribute('aria-label', stopLabel);
    button.title = stopLabel;
    button.textContent = '0:00';
    // rAF can stop in a background tab. Timer fallback keeps the capture
    // session alive; the logical clock does not fabricate long suspended gaps.
    session.captureTimer=setInterval(()=>{if(document.hidden||performance.now()-session.clock.lastAt>100)sample();},100);
    session.timer = setInterval(() => { pump(session); progress(session); if(performance.now()-(session.lastSpaceCheck||0)>5000){session.lastSpaceCheck=performance.now();checkSpace(session);} }, 500);
    capture();
  }
  async function finishFromBackup(session){
    session.recovering=true;
    try{
      const raw=(await listRawRecordings(host.dataset.game)).find(e=>e.id===session.id);
      const prior=await getRecording(session.id).catch(e=>{if(e.name==='NotFoundError')return null;throw e;});
      if(!raw && prior?.frames===session.queue.frames){await complete(session);return;}
      if(!raw||raw.rawFrames!==session.queue.frames)throw Error(zh?'备份片段不完整':'Incomplete source backup');
      const found=await recoverRaw({...raw,...prior,rawStart:raw.rawStart,rawFrames:raw.rawFrames,rawBytes:raw.rawBytes},pct=>{if(session!==recording)return;button.textContent=(zh?'导出 ':'Saving ')+pct+'%';show((zh?'正在恢复编码 ':'Recovering ') +pct+'%');},session.codec);
      if(session!==recording)return;
      session.committed=found.frames;session.recovered=found;await complete(session);
    }catch(e){fail(session,e);}
  }
  async function complete(session) {
    clearTimeout(session.deadline);clearTimeout(session.encoderDeadline);clearInterval(session.timer);clearInterval(session.captureTimer);
    const reason=[session.reason,session.clock?.omittedMs>0?(zh?`有 ${(session.clock.omittedMs/1000).toFixed(1)} 秒未能采集。`:`${(session.clock.omittedMs/1000).toFixed(1)}s not captured.`):''].filter(Boolean).join(' ');
    try{
      const fmt=session.format;
      const entry=session.recovered||await getRecording(session.id);if(session!==recording)return;
      if(!entry||entry.frames!==session.queue.frames||entry.frames!==session.rawFrames)throw new Error(zh?'备份帧数不完整':'Backup frame count is incomplete');
      if(!disposed){const blob=await exportRecording(entry,fmt,p=>{const percent=90+Math.floor(p/10);button.textContent=(zh?'导出 ':'Saving ')+percent+'%';show((zh?'封装 ':'Packaging ')+fmt.toUpperCase()+' '+percent+'%');});if(!disposed)download(entry,blob,fmt);}
      reset(session);
      show((reason?reason+' ':'')+(zh?`导出 100% · 已发起 ${fmt.toUpperCase()} 下载（${formatTime(entry.frames/entry.fps)}），录像备份仍保留。`:`Export 100% · ${fmt.toUpperCase()} download requested (${formatTime(entry.frames/entry.fps)}). Recording backup retained.`),!!reason);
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
      const maybeBegin=session.maybeBegin=()=>{if(recording===session&&session.rawReady&&!session.queue){clearTimeout(session.deadline);begin(session,mixer);}};
      const raw=session.rawWorker=new Worker(new URL('./recording-raw-worker.js',import.meta.url),{type:'module'});
      raw.onerror=e=>fail(session,new Error(e.message||'Source backup worker failed'));
      raw.onmessageerror=()=>fail(session,new Error('Invalid source backup response'));
      raw.onmessage=({data})=>{if(recording!==session)return;try{
        if(data.type==='ready'){session.rawReady=true;maybeBegin();}
        else if(data.type==='raw-committed'){
          if(!session.rawInFlight||!session.pendingBatch||data.frames!==session.pendingBatch.startFrame+session.pendingBatch.count||data.frames<=session.rawFrames||data.frames>session.queue.frames||!Number.isSafeInteger(data.bytes)||data.bytes<=0)throw new Error('Invalid source backup commit');
          clearTimeout(session.deadline);session.rawInFlight=false;session.pendingBatch=null;session.rawWriteError=null;session.rawRetryAt=0;session.rawFrames=data.frames;session.rawBytes=data.bytes;checkBudget(session);pump(session);progress(session);
        }else if(data.type==='retry'){session.rawInFlight=false;session.rawWriteError=data.message;if(data.operation==='prune')session.pruneRetryAt=performance.now()+5000;else session.rawRetryAt=performance.now()+1000;progress(session);}
        else if(data.type==='pruned'){if(!session.rawInFlight||data.frames!==session.rawFrames||data.bytes>session.rawBytes)throw Error('Invalid prune acknowledgment');clearTimeout(session.deadline);session.rawInFlight=false;session.prunedFrames=session.pruneTarget;session.rawBytes=data.bytes;session.rawRetryAt=0;if(!session.pendingBatch)session.rawWriteError=null;pump(session);progress(session);}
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

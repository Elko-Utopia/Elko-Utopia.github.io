// Encode bounded, independently decodable MP4 batches. No session-length
// video/audio files in WASM, no final remux, no full-video ArrayBuffer transfer.
import createFFmpegCore from '@ffmpeg/core';
import wasmPath from '@ffmpeg/core/wasm?url';
import { PALETTE_U32 } from './image';
import { newMp4Timeline, stitchMp4, audioSampleCount } from './recording-mp4.js';
import {readRawBatch} from './recording-raw.js';
import { createRecordingStore } from './recording-storage.js';
let core, store, settings, timeline, lastError = '', busy = false, closed = false;
function run(...args) {
  lastError = '';
  const result = core.exec('-hide_banner', '-loglevel', 'error', ...args);
  core.reset();
  if (result !== 0) throw new Error(lastError || 'FFmpeg failed ' + result);
}
function unlink(name) { try { core.FS.unlink(name); } catch {} }
async function start(data) {
  settings = data;
  timeline = newMp4Timeline(data.fps, data.sampleRate);
  if (![1, 2, 3, 4].includes(data.scale) || data.width <= 0 || data.height <= 0 || data.width * data.height > 65536 || (data.width * data.scale) % 2 || (data.height * data.scale) % 2) throw new Error('Invalid recording dimensions');
  store = await createRecordingStore({id: data.id, game: data.game, created: data.created, fps: data.fps, scale: data.scale, width: data.width, height: data.height, sampleRate: data.sampleRate});
  const wasmURL = new URL(wasmPath, self.location.href).href;
  core = await createFFmpegCore({ mainScriptUrlOrBlob: '#' + btoa(JSON.stringify({wasmURL})) });
  core.setLogger(({message}) => { lastError = message; });
  postMessage({type: 'ready'});
}
function encode({pixels, pcm, count, startFrame}) {
  const {width, height, fps, scale, sampleRate} = settings;
  if (startFrame !== timeline.frames || !Number.isInteger(count) || count <= 0 || count > fps * 2 || pixels.length !== count * width * height) throw new Error('Invalid recording batch');
  let rgba = pixels;
  if (!(pixels instanceof Uint32Array)) {
    rgba = new Uint32Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) rgba[i] = PALETTE_U32[pixels[i] & 15];
  }
  try {
    core.FS.writeFile('batch.rgba', new Uint8Array(rgba.buffer, rgba.byteOffset, rgba.byteLength));
    const audio = [];
    if (sampleRate) {
      if (!(pcm instanceof Float32Array) || pcm.length !== audioSampleCount(startFrame, count, fps, sampleRate)) throw new Error('Invalid audio batch');
      core.FS.writeFile('batch.pcm', new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength));
      audio.push('-f', 'f32le', '-ar', String(sampleRate), '-ac', '1', '-i', 'batch.pcm');
    }
    const resize = scale === 1 ? [] : ['-vf', 'scale=' + width * scale + ':' + height * scale + ':flags=neighbor'];
    run('-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', width + 'x' + height, '-framerate', String(fps), '-i', 'batch.rgba', ...audio,
      ...resize, '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '15', '-threads', '1', '-pix_fmt', 'yuv420p', '-bf', '0',
      '-g', String(fps * 2 + 1), '-sc_threshold', '0', '-video_track_timescale', '120000',
      ...(sampleRate ? ['-c:a', 'aac', '-b:a', '128k', '-af', 'asetpts=PTS+1024/SR/TB'] : ['-an']),
      '-movflags', '+empty_moov+default_base_moof+frag_keyframe+separate_moof', '-f', 'mp4', 'batch.mp4');
    const result = stitchMp4(core.FS.readFile('batch.mp4'), count, timeline);
    const commit = store.append(result.parts, result.next.frames);
    timeline = result.next;
    postMessage({type: 'committed', ...commit});
  } finally { unlink('batch.rgba'); unlink('batch.pcm'); unlink('batch.mp4'); }
}
function finish() {
  store.close(); closed = true;
  postMessage({type: 'done', frames: timeline.frames});
}
self.onmessage = async ({data}) => {
  if (closed) return;
  try {
    if (busy) throw new Error('Unexpected overlapping recording command');
    busy = true;
    if (data.type === 'start' && !settings) await start(data);
    else if (data.type === 'batch' && core) {
      const batch = data.pixels ? data : await readRawBatch(settings.rawId || settings.id, settings, data.startFrame);
      if (batch.count !== data.count) throw new Error('Raw batch frame count mismatch');
      encode(batch);
    }
    else if (data.type === 'finish' && core) finish();
    else throw new Error('Unexpected recording command');
  } catch (error) {
    closed = true;
    store?.close();
    postMessage({type: 'error', message: String(error)});
  } finally { busy = false; }
};

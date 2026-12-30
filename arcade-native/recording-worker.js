// Single-threaded FFmpeg runs off the game thread. Only a short batch of raw
// frames is kept; the video stream is copied, not re-encoded, at finalization.
import createFFmpegCore from '@ffmpeg/core';
import wasmPath from '@ffmpeg/core/wasm?url';
import { PALETTE_U32 } from './image';

let core, settings, pixels, used = 0, frames = 0, lastError = '';
let video, sound;
const limit = 256 * 1024 * 1024;
let limitSent = false;

function run(...args) {
  lastError = '';
  const result = core.exec('-hide_banner', '-loglevel', 'error', ...args);
  core.reset();
  if (result !== 0) throw new Error(lastError || 'FFmpeg failed ' + result);
}

function encodeBatch() {
  if (!used) return;
  const {width, height, fps, scale} = settings;
  core.FS.writeFile('batch.rgba', new Uint8Array(pixels.buffer, 0, used * width * height * 4));
  const resize = scale === 1 ? [] : ['-vf', 'scale=' + width * scale + ':' + height * scale + ':flags=neighbor'];
  run('-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', width + 'x' + height,
    '-framerate', String(fps), '-i', 'batch.rgba', ...resize,
    '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '15', '-threads', '1',
    '-pix_fmt', 'yuv420p', '-bf', '0', '-f', 'h264', 'batch.h264');
  core.FS.unlink('batch.rgba');
  const bytes = core.FS.readFile('batch.h264');
  core.FS.unlink('batch.h264');
  core.FS.write(video, bytes, 0, bytes.length);
  used = 0;
  if (!limitSent && video.position + sound.position >= limit) {
    limitSent = true;
    postMessage({type: 'limit'});
  }
}

function appendFrame(indices, endFrame) {
  const size = indices.length;
  while (frames < endFrame) {
    const start = used * size;
    // The simulator already supplies palette-resolved RGBA pixels.
    if (indices instanceof Uint32Array) pixels.set(indices, start);
    else for (let i = 0; i < size; ++i) pixels[start + i] = PALETTE_U32[indices[i] & 15];
    used++;
    frames++;
    if (used === settings.fps * 2) encodeBatch();
  }
}

function finish() {
  encodeBatch();
  core.FS.close(video);
  core.FS.close(sound);
  const {fps, sampleRate} = settings;
  const audio = sound.position ? [
    '-f', 's16le', '-ar', String(sampleRate), '-ac', '1', '-i', 'sound.pcm',
    '-c:a', 'aac', '-b:a', '128k', '-af', 'apad',
  ] : [];
  run('-fflags', '+genpts', '-r', String(fps), '-f', 'h264', '-i', 'video.h264',
    ...audio, '-t', String(frames / fps), '-c:v', 'copy', '-movflags', '+faststart', 'game.mp4');
  const bytes = core.FS.readFile('game.mp4');
  postMessage({type: 'done', bytes}, [bytes.buffer]);
}

self.onmessage = async ({data}) => {
  try {
    if (data.type === 'start') {
      settings = data;
      const wasmURL = new URL(wasmPath, self.location.href).href;
      core = await createFFmpegCore({ mainScriptUrlOrBlob: '#' + btoa(JSON.stringify({wasmURL})) });
      core.setLogger(({message}) => { lastError = message; });
      pixels = new Uint32Array(data.width * data.height * data.fps * 2);
      video = core.FS.open('video.h264', 'w');
      sound = core.FS.open('sound.pcm', 'w');
      postMessage({type: 'ready'});
    } else if (data.type === 'frame') {
      appendFrame(data.indices, data.endFrame);
      postMessage({type: 'consumed'});
    } else if (data.type === 'audio') {
      const samples = data.samples;
      const pcm = new Int16Array(samples.length);
      for (let i = 0; i < samples.length; i++) pcm[i] = Math.max(-32768, Math.min(32767, samples[i] * 32768));
      const bytes = new Uint8Array(pcm.buffer);
      if (data.offset > sound.position / 2 + settings.sampleRate / 8) {
        core.FS.llseek(sound, data.offset * 2, 0);
      }
      core.FS.write(sound, bytes, 0, bytes.length);
    } else if (data.type === 'finish') {
      finish();
    }
  } catch (error) {
    postMessage({type: 'error', message: String(error)});
    self.onmessage = null;
  }
};

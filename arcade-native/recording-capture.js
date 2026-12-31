// Capture on the game clock, with bounded memory and one transferable batch at
// a time. PCM is stored by sample position, never as an unbounded message queue.
import { audioSampleCount } from './recording-mp4.js';
export const BATCH_SECONDS = 2;
export const MAX_QUEUED_BATCHES = 3;
export const AUDIO_GRACE_MS = 180;
export class RecordingCapture {
  constructor({fps, width, height, sampleRate, pixels}) {
    this.fps = fps;
    this.size = width * height;
    this.sampleRate = sampleRate || 0;
    this.ArrayType = pixels.BYTES_PER_ELEMENT === 4 ? Uint32Array : Uint8Array;
    this.batchFrames = fps * BATCH_SECONDS;
    this.next = 0;
    this.frames = 0;
    this.batches = new Map();
    this.last = null;
    // Even nonstandard game surfaces cannot build an excessive capture queue.
    this.capacity = Math.min(MAX_QUEUED_BATCHES, Math.max(1, Math.floor(48 * 1024 * 1024 / (this.batchFrames * this.size * this.ArrayType.BYTES_PER_ELEMENT + this.sampleRate * BATCH_SECONDS * 4))));
  }
  get pending() { return this.next * this.batchFrames < this.frames; }
  get queued() { return Math.max(0, Math.ceil(this.frames / this.batchFrames) - this.next); }
  batch(index) {
    if (index < this.next || index >= this.next + this.capacity) return null;
    let batch = this.batches.get(index);
    if (!batch) {
      batch = {pixels: null, pcm: this.sampleRate ? new Float32Array(this.sampleRate * BATCH_SECONDS) : null};
      this.batches.set(index, batch);
    }
    return batch;
  }
  capture(pixels, target) {
    if (pixels.length !== this.size || pixels.BYTES_PER_ELEMENT !== this.ArrayType.BYTES_PER_ELEMENT) throw new Error('Game framebuffer changed during recording');
    if (target <= this.frames) return true;
    // A backgrounded or stalled page must not generate minutes of duplicate frames.
    if (!Number.isSafeInteger(target) || target - this.frames > this.batchFrames) return false;
    while (this.frames < target) {
      const index = Math.floor(this.frames / this.batchFrames), batch = this.batch(index);
      if (!batch) return false;
      if (!batch.pixels) batch.pixels = new this.ArrayType(this.batchFrames * this.size);
      batch.pixels.set(this.frames + 1 === target ? pixels : this.last || pixels, (this.frames % this.batchFrames) * this.size);
      this.frames++;
    }
    this.last = new this.ArrayType(pixels);
    return true;
  }
  audio(samples, offset) {
    if (!this.sampleRate || !Number.isSafeInteger(offset)) return;
    const perBatch = this.sampleRate * BATCH_SECONDS;
    let from = Math.max(0, -offset, this.next * perBatch - offset);
    const end = Math.min(samples.length, (this.next + this.capacity) * perBatch - offset);
    while (from < end) {
      const position = offset + from, index = Math.floor(position / perBatch), batch = this.batch(index);
      if (!batch) break;
      const at = position % perBatch, n = Math.min(end - from, perBatch - at);
      for (let i = 0; i < n; i++) batch.pcm[at + i] = samples[from + i];
      from += n;
    }
  }
  take(elapsed, final = false) {
    const startFrame = this.next * this.batchFrames;
    const count = Math.min(this.batchFrames, this.frames - startFrame);
    if (count <= 0 || (!final && (count !== this.batchFrames || elapsed < (this.next + 1) * BATCH_SECONDS * 1000 + AUDIO_GRACE_MS))) return null;
    const batch = this.batches.get(this.next);
    if (!batch?.pixels) throw new Error('Missing captured batch');
    this.batches.delete(this.next++);
    return {type: 'batch', startFrame, count, pixels: batch.pixels.subarray(0, count * this.size), pcm: batch.pcm?.subarray(0, audioSampleCount(startFrame, count, this.fps, this.sampleRate)) || null};
  }
}

// Stitch independently encoded, bounded FFmpeg batches into one fragmented MP4.
// Each append starts at a keyframe, uses absolute decode timestamps, and needs
// no final index or remux. A committed prefix is itself a playable MP4.
const VIDEO_TIMESCALE = 120000;
const view = b => new DataView(b.buffer, b.byteOffset, b.byteLength);
const u32 = (b, p) => view(b).getUint32(p);
const fail = text => { throw new Error('MP4 fragment: ' + text); };
function boxes(b) {
  const result = [];
  for (let p = 0; p < b.length;) {
    if (p + 8 > b.length) fail('truncated box');
    const n = u32(b, p);
    if (n < 8 || p + n > b.length) fail('invalid box size');
    result.push({ type: String.fromCharCode(...b.subarray(p + 4, p + 8)), bytes: b.subarray(p, p + n) });
    p += n;
  }
  return result;
}
const children = b => boxes(b.subarray(8));
function one(items, type) {
  const found = items.filter(x => x.type === type);
  if (found.length !== 1) fail('expected one ' + type);
  return found[0].bytes;
}
function box(type, ...parts) {
  const b = new Uint8Array(8 + parts.reduce((n, p) => n + p.length, 0));
  view(b).setUint32(0, b.length);
  for (let i = 0; i < 4; i++) b[4 + i] = type.charCodeAt(i);
  let p = 8;
  for (const part of parts) { b.set(part, p); p += part.length; }
  return b;
}
function words(...values) {
  const b = new Uint8Array(values.length * 4);
  values.forEach((v, i) => view(b).setUint32(i * 4, v));
  return b;
}
function flags(b) { return u32(b, 8) & 0xffffff; }
export function parseFragment(moof, mdat, stitched = false, payloadSize = mdat.length - 8) {
  const traf = children(one(children(moof), 'traf'));
  const tfhd = one(traf, 'tfhd'), trun = one(traf, 'trun'), tfdt = one(traf, 'tfdt');
  const tf = flags(tfhd), tr = flags(trun), track = u32(tfhd, 12);
  // These are the specific FFmpeg separate_moof/default_base_moof layouts.
  if (!(tf & 0x020000) || (tf & 1) || !(tr & 1) || (tr & 0x800)) fail('unsupported offsets');
  const base = u32(tfdt, 8) >>> 24 === 1 ? Number(view(tfdt).getBigUint64(12)) : u32(tfdt, 12);
  if (!Number.isSafeInteger(base) || (!stitched && base !== 0)) fail('unexpected batch timestamp');
  let p = 16;
  if (tf & 2) p += 4;
  const duration = tf & 8 ? u32(tfhd, p) : 0; if (tf & 8) p += 4;
  const size = tf & 16 ? u32(tfhd, p) : 0; if (tf & 16) p += 4;
  const sampleFlags = tf & 32 ? u32(tfhd, p) : 0;
  const count = u32(trun, 12);
  if (!count || count > 10000 || view(trun).getInt32(16) !== moof.length + 8) fail('invalid sample table');
  p = 20;
  const firstFlags = tr & 4 ? u32(trun, p) : sampleFlags; if (tr & 4) p += 4;
  const samples = [];
  for (let i = 0; i < count; i++) {
    const d = tr & 0x100 ? u32(trun, p) : duration; if (tr & 0x100) p += 4;
    const s = tr & 0x200 ? u32(trun, p) : size; if (tr & 0x200) p += 4;
    const f = tr & 0x400 ? u32(trun, p) : i === 0 ? firstFlags : sampleFlags; if (tr & 0x400) p += 4;
    if (!d || !s) fail('empty sample');
    samples.push({ d, s, f });
  }
  if (p !== trun.length || samples.reduce((n, s) => n + s.s, 0) !== payloadSize) fail('sample sizes do not match payload');
  return { track, tfhd, samples, base, payload: mdat ? mdat.subarray(8) : null };
}
function outputFragment({tfhd, samples, payload}, base, sequence) {
  const mfhd = box('mfhd', words(0, sequence));
  const time = new Uint8Array(12);
  view(time).setUint32(0, 0x01000000);
  view(time).setBigUint64(4, BigInt(base));
  const tfdt = box('tfdt', time);
  const table = new Uint8Array(12 + samples.length * 12);
  const t = view(table);
  t.setUint32(0, 0x701); t.setUint32(4, samples.length);
  samples.forEach(({d, s, f}, i) => {
    const p = 12 + i * 12;
    t.setUint32(p, d); t.setUint32(p + 4, s); t.setUint32(p + 8, f);
  });
  const makeMoof = () => box('moof', mfhd, box('traf', tfhd, tfdt, box('trun', table)));
  const n = makeMoof().length;
  t.setInt32(8, n + 8);
  // Avoid a full mdat copy; the sync writer writes these separately.
  const header = words(payload.length + 8, 0x6d646174);
  return [makeMoof(), header, payload];
}
function sameBytes(a, b) { return a.length === b.length && a.every((v, i) => v === b[i]); }
export function newMp4Timeline(fps, sampleRate) {
  if (![24, 60, 120].includes(fps)) fail('unsupported frame rate');
  return { fps, sampleRate, frames: 0, sequence: 0, init: null };
}
export function audioSampleCount(startFrame, frames, fps, rate) {
  return Math.round((startFrame + frames) * rate / fps) - Math.round(startFrame * rate / fps);
}
export function stitchMp4(bytes, count, state) {
  const top = boxes(bytes);
  const ftyp = one(top, 'ftyp'), moov = one(top, 'moov');
  const init = new Uint8Array(ftyp.length + moov.length);
  init.set(ftyp); init.set(moov, ftyp.length);
  // The empty movie header must be identical with the same encoder settings.
  if (state.init && !sameBytes(state.init, init)) fail('codec configuration changed');
  const parts = state.init ? [] : [init];
  const fragments = [];
  for (let i = 0; i < top.length; i++) {
    if (top[i].type !== 'moof') continue;
    if (top[i + 1]?.type !== 'mdat') fail('missing media data');
    fragments.push(parseFragment(top[i].bytes, top[++i].bytes));
  }
  if (fragments.length !== (state.sampleRate ? 2 : 1) || fragments[0].track !== 1 || (state.sampleRate && fragments[1].track !== 2)) fail('unexpected track layout');
  let sequence = state.sequence;
  const video = fragments[0], videoTicks = count * VIDEO_TIMESCALE / state.fps;
  if (video.samples.length !== count || video.samples.reduce((n, s) => n + s.d, 0) !== videoTicks || (video.samples[0].f & 0x10000)) fail('video timing/keyframe mismatch');
  parts.push(...outputFragment(video, state.frames * VIDEO_TIMESCALE / state.fps, ++sequence));
  if (state.sampleRate) {
    const audio = fragments[1];
    // FFmpeg's native AAC encoder has one 1024-sample priming packet. The
    // input PTS is shifted by this amount so that video starts at zero.
    // Drop that packet on every batch; keep the actual audio sample timeline.
    const first = audio.samples.shift();
    if (first.d !== 1024 || !audio.samples.length) fail('unexpected AAC priming');
    audio.payload = audio.payload.subarray(first.s);
    const expected = audioSampleCount(state.frames, count, state.fps, state.sampleRate);
    const actual = audio.samples.reduce((n, s) => n + s.d, 0);
    if (actual !== expected) fail('audio duration mismatch: ' + actual + '/' + expected);
    parts.push(...outputFragment(audio, Math.round(state.frames * state.sampleRate / state.fps), ++sequence));
  }
  return { parts, next: {...state, init: state.init || init, frames: state.frames + count, sequence} };
}

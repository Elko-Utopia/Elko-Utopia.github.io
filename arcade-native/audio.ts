export enum WaveShape {
  Sine = 0,
  Sawtooth = 1,
  Triangle = 2,
  Square = 3,
  Noise = 4,
}

export enum InterpolationCurve {
  Linear = 0,
  Curve = 1,
  Logarithmic = 2,
}

export enum SoundExpressionEffect {
  None = 0,
  Vibrato = 1,
  Tremolo = 2,
  Warble = 3,
}

export enum PlaybackMode {
  UntilDone = 0,
  InBackground = 1,
  LoopingInBackground = 2,
}

interface Envelope {
  attack: number;
  decay: number;
  sustain: number;
  release: number;
  amplitude: number;
}

interface Lfo {
  frequency: number;
  amplitude: number;
}

interface Instrument {
  waveform: number;
  ampEnvelope: Envelope;
  pitchEnvelope?: Envelope;
  ampLFO?: Lfo;
  pitchLFO?: Lfo;
  octave: number;
}

interface DrumStep {
  waveform: number;
  frequency: number;
  volume: number;
  duration: number;
}

interface Drum {
  startFrequency: number;
  startVolume: number;
  steps: DrumStep[];
}

interface NoteEvent {
  startTick: number;
  endTick: number;
  notes: { note: number }[];
  velocity?: number;
}

interface SongTrack {
  id: number;
  instrument: Instrument;
  notes: NoteEvent[];
  drums?: Drum[];
}

export interface DecodedSong {
  beatsPerMinute: number;
  beatsPerMeasure: number;
  ticksPerBeat: number;
  measures: number;
  tracks: SongTrack[];
}

export interface SoundEffectPlayable {
  kind: 'sfx';
  wave: WaveShape;
  startFreq: number;
  endFreq: number;
  startVol: number;
  endVol: number;
  durationMs: number;
  effect: SoundExpressionEffect;
  curve: InterpolationCurve;
}

export interface SongPlayable {
  kind: 'song';
  buf: Uint8Array;
  song: DecodedSong;
}

export type Playable = SoundEffectPlayable | SongPlayable;

export interface ToneInstruction {
  waveform: number;
  startFreq: number;
  endFreq: number;
  durationMs: number;
  startVol: number; // 0..1023
  endVol: number; // 0..1023
}

// MakeCode Arcade MIDI-indexed note frequency table (from MIT pxtsim.js)
const NOTE_FREQS = [
  31, 33, 35, 37, 39, 41, 44, 46, 49, 52, 55, 58, 62, 65, 69, 73, 78, 82, 87, 92, 98, 104, 110, 117,
  123, 131, 139, 147, 156, 165, 175, 185, 196, 208, 220, 233, 247, 262, 277, 294, 311, 330, 349, 370,
  392, 415, 440, 466, 494, 523, 554, 587, 622, 659, 698, 740, 784, 831, 880, 932, 988, 1047, 1109, 1175,
  1245, 1319, 1397, 1480, 1568, 1661, 1760, 1865, 1976, 2093, 2217, 2349, 2489, 2637, 2794, 2960, 3136,
  3322, 3520, 3729, 3951, 4186, 4435, 4699, 4978, 5274, 5588, 5920, 6272, 6645, 7040, 7459, 7902,
];

function u16LE(buf: Uint8Array, off: number): number {
  return buf[off] | (buf[off + 1] << 8);
}

function readInstrument(buf: Uint8Array, off: number): Instrument {
  return {
    waveform: buf[off],
    ampEnvelope: {
      attack: u16LE(buf, off + 1),
      decay: u16LE(buf, off + 3),
      sustain: u16LE(buf, off + 5),
      release: u16LE(buf, off + 7),
      amplitude: u16LE(buf, off + 9),
    },
    pitchEnvelope: {
      attack: u16LE(buf, off + 11),
      decay: u16LE(buf, off + 13),
      sustain: u16LE(buf, off + 15),
      release: u16LE(buf, off + 17),
      amplitude: u16LE(buf, off + 19),
    },
    ampLFO: { frequency: buf[off + 21], amplitude: u16LE(buf, off + 22) },
    pitchLFO: { frequency: buf[off + 24], amplitude: u16LE(buf, off + 25) },
    octave: buf[off + 27],
  };
}

function readDrum(buf: Uint8Array, off: number): Drum {
  const steps: DrumStep[] = [];
  const count = buf[off];
  for (let i = 0; i < count; i++) {
    const p = off + 5 + 7 * i;
    steps.push({
      waveform: buf[p],
      frequency: u16LE(buf, p + 1),
      volume: u16LE(buf, p + 3),
      duration: u16LE(buf, p + 5),
    });
  }
  return {
    startFrequency: u16LE(buf, off + 1),
    startVolume: u16LE(buf, off + 3),
    steps,
  };
}

function readNoteEvent(buf: Uint8Array, off: number, octave: number, isDrum: boolean): NoteEvent {
  const notes: { note: number }[] = [];
  const count = buf[off + 4];
  for (let i = 0; i < count; i++) {
    const b = buf[off + 5 + i];
    notes.push({ note: isDrum ? b : (63 & b) + 12 * (octave - 2) });
  }
  return {
    startTick: u16LE(buf, off),
    endTick: u16LE(buf, off + 2),
    notes,
  };
}

function readTrack(buf: Uint8Array, off: number): [SongTrack, number] {
  if (buf[off + 1]) {
    const track: SongTrack = {
      id: buf[off],
      instrument: {
        waveform: 0,
        octave: 4,
        ampEnvelope: { attack: 0, decay: 0, sustain: 0, release: 0, amplitude: 0 },
      },
      notes: [],
      drums: [],
    };
    const drumBytes = u16LE(buf, off + 2);
    let i = off + 4;
    while (i < off + 4 + drumBytes) {
      const d = readDrum(buf, i);
      track.drums!.push(d);
      i += 5 + 7 * d.steps.length;
    }
    const noteBytes = u16LE(buf, i);
    i += 2;
    const noteEnd = off + 4 + drumBytes + noteBytes;
    while (i < noteEnd) {
      const ev = readNoteEvent(buf, i, 0, true);
      track.notes.push(ev);
      i += 5 + ev.notes.length;
    }
    return [track, i];
  } else {
    const instrument = readInstrument(buf, off + 4);
    const track: SongTrack = { id: buf[off], instrument, notes: [] };
    const instEnd = off + 4 + u16LE(buf, off + 2);
    const noteBytes = u16LE(buf, instEnd);
    let i = instEnd + 2;
    const noteEnd = i + noteBytes;
    while (i < noteEnd) {
      const ev = readNoteEvent(buf, i, instrument.octave, false);
      track.notes.push(ev);
      i += 5 + ev.notes.length;
    }
    return [track, i];
  }
}

export function decodeSong(buf: Uint8Array): DecodedSong {
  const song: DecodedSong = {
    beatsPerMinute: u16LE(buf, 1) || 120,
    beatsPerMeasure: buf[3] || 4,
    ticksPerBeat: buf[4] || 4,
    measures: buf[5] || 1,
    tracks: [],
  };
  const trackCount = buf[6];
  let pos = 7;
  for (let i = 0; i < trackCount; i++) {
    const [track, next] = readTrack(buf, pos);
    song.tracks.push(track);
    pos = next;
  }
  const visitedTracks = new Set<SongTrack>();
  while (pos < buf.length) {
    const id = buf[pos];
    const track = song.tracks.find(t => t.id === id && !visitedTracks.has(t)) || song.tracks.find(t => t.id === id);
    if (!track) break;
    visitedTracks.add(track);
    for (let i = 0; i < track.notes.length; i++) {
      track.notes[i].velocity = buf[pos + i + 1];
    }
    pos += track.notes.length + 1;
  }
  return song;
}

function evalEnvelope(env: Envelope, t: number, gateMs: number): number {
  if (t > gateMs) {
    const gateVal = evalEnvelope(env, gateMs, gateMs);
    const dt = t - gateMs;
    if (dt > env.release) return 0;
    return env.release > 0 ? gateVal - (gateVal / env.release) * dt : 0;
  }
  if (t < env.attack) {
    return env.attack > 0 ? (env.amplitude / env.attack) * t : env.amplitude;
  }
  if (t < env.attack + env.decay) {
    const sus = (env.sustain / 1024) * env.amplitude;
    return env.decay > 0 ? env.amplitude - ((env.amplitude - sus) / env.decay) * (t - env.attack) : sus;
  }
  return (env.sustain / 1024) * env.amplitude;
}

function evalLfo(lfo: Lfo, t: number): number {
  return Math.cos((t / 1000) * lfo.frequency * 2 * Math.PI) * lfo.amplitude;
}

function sampleAmp(inst: Instrument, gateMs: number, t: number, volScale: number): number {
  let a = 0;
  if (inst.ampEnvelope.amplitude) a += evalEnvelope(inst.ampEnvelope, t, gateMs);
  if (inst.ampLFO?.amplitude) a += evalLfo(inst.ampLFO, t);
  const clamped = Math.max(0, Math.min(a, inst.ampEnvelope.amplitude));
  return ((clamped / 1024) * volScale) | 0;
}

function samplePitch(inst: Instrument, baseFreq: number, gateMs: number, t: number): number {
  let df = 0;
  if (inst.pitchEnvelope?.amplitude) df += evalEnvelope(inst.pitchEnvelope, t, gateMs);
  if (inst.pitchLFO?.amplitude) df += evalLfo(inst.pitchLFO, t);
  return Math.max(baseFreq + df, 0) | 0;
}

function nextEnvEdge(env: Envelope, s: number, gateMs: number, totalMs: number): number {
  const ad = env.attack + env.decay;
  if (s < env.attack) return env.attack;
  if (s < ad && ad < gateMs) return ad;
  if (s < gateMs) return gateMs;
  if (s < gateMs + env.release) return Math.min(totalMs, gateMs + env.release);
  return totalMs;
}

/** Exact port of MakeCode `renderInstrument`: produces piecewise-linear ToneInstructions. */
function renderInstrument(inst: Instrument, baseFreq: number, gateMs: number, volScale = 100): ToneInstruction[] {
  const totalMs = gateMs + inst.ampEnvelope.release;
  if (totalMs <= 0) return [];
  const ampStep = inst.ampLFO?.amplitude ? Math.max(500 / inst.ampLFO.frequency, 50) : 50;
  const pitchStep = inst.pitchLFO?.amplitude ? Math.max(500 / inst.pitchLFO.frequency, 50) : 50;

  const times = [0];
  let g = inst.ampEnvelope.attack;
  let b = inst.pitchEnvelope?.amplitude ? inst.pitchEnvelope.attack : totalMs;
  let v = inst.pitchLFO?.amplitude ? pitchStep : totalMs;
  let y = inst.ampLFO?.amplitude ? ampStep : totalMs;
  let s = 0;

  while (s < totalMs) {
    if (g <= b && g <= v && g <= y) {
      s = g;
      times.push(g);
      g = nextEnvEdge(inst.ampEnvelope, s, gateMs, totalMs);
    } else if (b <= v && b <= y && b < totalMs) {
      s = b;
      times.push(b);
      b = inst.pitchEnvelope ? nextEnvEdge(inst.pitchEnvelope, s, gateMs, totalMs) : totalMs;
    } else if (v <= y && v < totalMs) {
      s = v;
      times.push(v);
      v += pitchStep;
    } else if (y < totalMs) {
      s = y;
      times.push(y);
      y += ampStep;
    } else if (s < gateMs) {
      s = gateMs;
      times.push(gateMs);
    } else {
      s = totalMs;
      times.push(totalMs);
    }
    if (s >= totalMs) break;
    while (g <= s && g < totalMs) g = nextEnvEdge(inst.ampEnvelope, s, gateMs, totalMs);
    while (b <= s && b < totalMs && inst.pitchEnvelope) b = nextEnvEdge(inst.pitchEnvelope, s, gateMs, totalMs);
    while (y <= s) y += ampStep;
    while (v <= s) v += pitchStep;
  }

  const out: ToneInstruction[] = [];
  let prevAmp = sampleAmp(inst, gateMs, 0, volScale);
  let prevFreq = samplePitch(inst, baseFreq, gateMs, 0);
  let prevT = 0;

  for (let i = 1; i < times.length; i++) {
    const curT = times[i];
    if (curT - prevT < 5) continue;
    const nextAmp = sampleAmp(inst, gateMs, curT, volScale);
    const nextFreq = samplePitch(inst, baseFreq, gateMs, curT);
    out.push({
      waveform: inst.waveform,
      startFreq: prevFreq,
      endFreq: nextFreq,
      durationMs: curT - prevT,
      startVol: (255 * prevAmp) >> 6,
      endVol: (255 * nextAmp) >> 6,
    });
    prevAmp = nextAmp;
    prevFreq = nextFreq;
    prevT = curT;
  }
  if (prevAmp > 0) {
    out.push({
      waveform: inst.waveform,
      startFreq: prevFreq,
      endFreq: prevFreq,
      durationMs: 10,
      startVol: (255 * prevAmp) >> 6,
      endVol: 0,
    });
  }
  return out;
}

function renderDrumInstrument(drum: Drum, volScale = 100): ToneInstruction[] {
  if (!drum.steps.length) return [];
  const scale = (v: number) => ((v / 1024) * volScale) | 0;
  const out: ToneInstruction[] = [];
  let prevVol = drum.startVolume;
  let prevFreq = drum.startFrequency;
  for (const step of drum.steps) {
    if (step.duration > 0) {
      out.push({
        waveform: step.waveform,
        startFreq: prevFreq,
        endFreq: step.frequency,
        durationMs: step.duration,
        startVol: (255 * scale(prevVol)) >> 6,
        endVol: (255 * scale(step.volume)) >> 6,
      });
    }
    prevVol = step.volume;
    prevFreq = step.frequency;
  }
  const lastWf = drum.steps[drum.steps.length - 1].waveform;
  out.push({
    waveform: lastWf,
    startFreq: prevFreq,
    endFreq: prevFreq,
    durationMs: 10,
    startVol: (255 * scale(prevVol)) >> 6,
    endVol: 0,
  });
  return out;
}

const OSC_MAP: Record<number, OscillatorType> = {
  1: 'triangle',
  2: 'sawtooth',
  3: 'sine',
};

const SFX_WAVESHAPE_MAP: Record<number, number> = {
  [WaveShape.Sine]: 3,
  [WaveShape.Sawtooth]: 2,
  [WaveShape.Triangle]: 1,
  [WaveShape.Square]: 15, // 50% duty square pulse
  [WaveShape.Noise]: 18, // Cycle64 pitched noise (matches MakeCode waveToValue)
};

function clampFreq(f: number): number {
  return Math.max(20, Math.min(18000, f || 220));
}

export class NativeAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lfsrNoiseBuf: AudioBuffer | null = null;
  private whiteNoiseBuf: AudioBuffer | null = null;
  private pulseBufs = new Map<number, AudioBuffer>();
  private cycleBufs = new Map<number, AudioBuffer>();

  private hostVolume = 0.8;
  private hostMuted = false;
  private hostPaused = false;
  private musicVolume = 1.0; // music.setVolume(0..255)
  private activeSongTimer: number | null = null;
  private activeNodes = new Set<AudioNode>();
  private songGeneration = 0;

  private readonly songNodes = new Set<AudioNode>();

  readonly api = {
    PlaybackMode,
    createSong: (buf: Uint8Array): SongPlayable => ({ kind: 'song', buf, song: decodeSong(buf) }),
    sequencer: {
      _SimulatorSequencer: this.makeSimulatorSequencer(),
      _stopAllSongs: (): void => this.stopSongs(),
    },
    playInstructions: (delayMs: number, buf: Uint8Array): void => {
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running' || this.hostPaused || this.hostMuted) return;
      const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
      const instructions: ToneInstruction[] = [];
      for (let offset = 0; offset + 12 <= view.byteLength; offset += 12) {
        instructions.push({
          waveform: view.getUint8(offset),
          startFreq: view.getUint16(offset + 2, true),
          durationMs: view.getUint16(offset + 4, true),
          startVol: view.getUint16(offset + 6, true),
          endVol: view.getUint16(offset + 8, true),
          endFreq: view.getUint16(offset + 10, true),
        });
      }
      this.scheduleInstructions(instructions, ctx.currentTime + Math.max(0, delayMs) / 1000 + 0.004, false, true);
    },
    soundToInstructionBuffer: (
      wave: WaveShape, startFreq: number, endFreq: number, startVol: number, endVol: number,
      durationMs: number, effect: SoundExpressionEffect, curve: InterpolationCurve,
    ): Uint8Array => {
      const tones = this.renderSfx({ kind: 'sfx', wave, startFreq, endFreq, startVol, endVol, durationMs, effect, curve });
      const bytes = new Uint8Array(tones.length * 12);
      const view = new DataView(bytes.buffer);
      tones.forEach((tone, index) => {
        const offset = index * 12;
        view.setUint8(offset, tone.waveform);
        view.setUint16(offset + 2, tone.startFreq, true);
        view.setUint16(offset + 4, Math.max(1, Math.round(tone.durationMs)), true);
        view.setUint16(offset + 6, tone.startVol, true);
        view.setUint16(offset + 8, tone.endVol, true);
        view.setUint16(offset + 10, tone.endFreq, true);
      });
      return bytes;
    },
    createSoundEffect: (
      wave: WaveShape,
      startFreq: number,
      endFreq: number,
      startVol: number,
      endVol: number,
      durationMs: number,
      effect: SoundExpressionEffect = SoundExpressionEffect.None,
      curve: InterpolationCurve = InterpolationCurve.Linear,
    ): SoundEffectPlayable => ({
      kind: 'sfx',
      wave,
      startFreq,
      endFreq,
      startVol,
      endVol,
      durationMs,
      effect,
      curve,
    }),
    setVolume: (v: number): void => {
      this.musicVolume = Math.max(0, Math.min(1, (Number(v) || 0) / 255));
    },
    stopAllSounds: (): void => {
      this.stopAll();
    },
    play: (playable: Playable, mode: PlaybackMode = PlaybackMode.InBackground): Promise<void> | void => {
      if (!playable) return;
      if (playable.kind === 'sfx') {
        const ms = this.playSfx(playable);
        if (mode === PlaybackMode.UntilDone) {
          return new Promise(resolve => setTimeout(resolve, ms));
        }
        return;
      }
      if (playable.kind === 'song') {
        return this.playSong(playable.song, mode);
      }
    },
  };

  private makeSimulatorSequencer() {
    const audio = this;
    return class SimulatorSequencer {
      play(buf: Uint8Array, loop: boolean): void {
        audio.playSong(decodeSong(buf), loop ? PlaybackMode.LoopingInBackground : PlaybackMode.InBackground);
      }

      setVolume(volume: number): void {
        audio.api.setVolume(volume);
      }
    };
  }

  setHostAudio(volume: number, muted: boolean): void {
    if (typeof volume === 'number' && Number.isFinite(volume)) {
      this.hostVolume = Math.max(0, Math.min(1, volume));
    }
    this.hostMuted = Boolean(muted);
    this.syncGain();
  }

  setPaused(paused: boolean): void {
    this.hostPaused = Boolean(paused);
    if (!this.ctx) return;
    if (this.hostPaused) {
      if (this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
    } else if (!this.hostMuted && this.hostVolume > 0) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    }
  }

  startAudio(context?: AudioContext): void {
    if (!this.ctx && context) this.ensureContext(context);
    else if (context) context.close().catch(() => {});
    this.resumeOnGesture();
  }

  async prepareRecording(moduleUrl: string) {
    const ctx = this.ensureContext();
    const master = this.masterGain;
    return prepareMixerRecording(ctx, master, moduleUrl);
  }

  resumeOnGesture(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.hostPaused && !this.hostMuted && this.hostVolume > 0 && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  private stopSongs(): void {
    this.songGeneration++;
    if (this.activeSongTimer !== null) {
      clearInterval(this.activeSongTimer);
      this.activeSongTimer = null;
    }
    for (const node of this.songNodes) {
      try { (node as OscillatorNode).stop?.(); } catch {}
      try { node.disconnect(); } catch {}
      this.activeNodes.delete(node);
    }
    this.songNodes.clear();
  }

  stopAll(): void {
    this.stopSongs();
    for (const node of this.activeNodes) {
      try { (node as OscillatorNode).stop?.(); } catch {}
      try { node.disconnect(); } catch {}
    }
    this.activeNodes.clear();
  }

  dispose(): void {
    this.stopAll();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.lfsrNoiseBuf = null;
      this.whiteNoiseBuf = null;
      this.pulseBufs.clear();
      this.cycleBufs.clear();
    }
  }

  private effectiveGain(): number {
    return this.hostMuted ? 0 : this.hostVolume;
  }

  private syncGain(): void {
    if (!this.ctx || !this.masterGain) return;
    const g = this.effectiveGain();
    this.masterGain.gain.setTargetAtTime(g, this.ctx.currentTime, 0.015);
    if (!this.hostPaused && g > 0 && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private ensureContext(context?: AudioContext): AudioContext | null {
    if (typeof AudioContext === 'undefined') return null;
    if (!this.ctx) {
      this.ctx = context ?? new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.effectiveGain();
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private getLfsrNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (!this.lfsrNoiseBuf) {
      const len = 131072;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let s = 251771520;
      for (let i = 0; i < len; i += 4) {
        s ^= s << 13;
        s ^= s >> 17;
        s ^= s << 5;
        if (s & 32768) {
          data[i] = 1; data[i + 1] = 1; data[i + 2] = -1; data[i + 3] = -1;
        } else {
          data[i] = 0; data[i + 1] = 0; data[i + 2] = 0; data[i + 3] = 0;
        }
      }
      this.lfsrNoiseBuf = buf;
    }
    return this.lfsrNoiseBuf;
  }

  private getWhiteNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (!this.whiteNoiseBuf) {
      const len = 100000;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let s = 251771520;
      for (let i = 0; i < len; i++) {
        s ^= s << 13;
        s ^= s >> 17;
        s ^= s << 5;
        data[i] = (s & 1023) / 512 - 1;
      }
      this.whiteNoiseBuf = buf;
    }
    return this.whiteNoiseBuf;
  }

  private getPulseBuffer(ctx: AudioContext, dutyPct: number): AudioBuffer {
    let buf = this.pulseBufs.get(dutyPct);
    if (!buf) {
      const len = 1024;
      buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      const thresh = (dutyPct / 100) * len;
      for (let i = 0; i < len; i++) data[i] = i < thresh ? 1 : -1;
      this.pulseBufs.set(dutyPct, buf);
    }
    return buf;
  }

  private getCycleBuffer(ctx: AudioContext, bits: number): AudioBuffer {
    let buf = this.cycleBufs.get(bits);
    if (!buf) {
      const len = 1024;
      buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      const pat = [770763591, 3356908179];
      const masks = [15, 31, 63];
      const mask = masks[bits - 4] ?? 15;
      for (let i = 0; i < len; i += 4) {
        const s = (i >> 2) & mask;
        const on = !!(pat[s >> 5] & (1 << (31 & s)));
        if (on) {
          data[i] = 1; data[i + 1] = 1; data[i + 2] = -1; data[i + 3] = -1;
        } else {
          data[i] = 0; data[i + 1] = 0; data[i + 2] = 0; data[i + 3] = 0;
        }
      }
      this.cycleBufs.set(bits, buf);
    }
    return buf;
  }

  private createMakeCodeSource(ctx: AudioContext, wf: number, freq: number): OscillatorNode | AudioBufferSourceNode | null {
    const oscType = OSC_MAP[wf];
    if (oscType) {
      const osc = ctx.createOscillator();
      osc.type = oscType;
      osc.frequency.value = clampFreq(freq);
      return osc;
    }
    let buf: AudioBuffer | null = null;
    if (wf === 4) buf = this.getLfsrNoiseBuffer(ctx);
    else if (wf === 5) buf = this.getWhiteNoiseBuffer(ctx);
    else if (wf >= 11 && wf <= 15) buf = this.getPulseBuffer(ctx, 10 * (wf - 10));
    else if (wf >= 16 && wf <= 18) buf = this.getCycleBuffer(ctx, wf - 16 + 4);
    if (!buf) return null;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    if (wf === 4 || (wf >= 16 && wf <= 18)) {
      src.playbackRate.value = Math.max(0.01, freq / (ctx.sampleRate / 4));
    } else if (wf !== 5) {
      src.playbackRate.value = Math.max(0.01, freq / (ctx.sampleRate / 1024));
    }
    return src;
  }

  private scheduleInstructions(instructions: ToneInstruction[], startAt: number, song = false, explicitGain = false): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !instructions.length) return;
    if (this.activeNodes.size > 48) return; // voice cap under extreme rapid fire

    const srcs = new Map<number, OscillatorNode | AudioBufferSourceNode>();
    const gains = new Map<number, GainNode>();
    let t = startAt;
    let prevWf = 0;

    for (let i = 0; i < instructions.length; i++) {
      const ins = instructions[i];
      const dur = ins.durationMs / 1000;
      const wf = ins.waveform;
      if (wf === 0 || dur <= 0) {
        t += dur;
        continue;
      }
      const isPulse = wf >= 11 && wf <= 15;
      const ampScale = (v: number) => Math.max(0, (v / 1024 / 4) * (isPulse ? 0.5 : 1) * (explicitGain ? 1 : this.musicVolume));

      let src = srcs.get(wf);
      let gain = gains.get(wf);
      if (!src || !gain) {
        const created = this.createMakeCodeSource(ctx, wf, ins.startFreq);
        if (!created) {
          t += dur;
          continue;
        }
        src = created;
        gain = ctx.createGain();
        gain.gain.value = 0;
        src.connect(gain);
        gain.connect(master);
        src.start(startAt);
        srcs.set(wf, src);
        gains.set(wf, gain);
      }

      if (prevWf && prevWf !== wf) {
        gains.get(prevWf)?.gain.setTargetAtTime(0, t, 0.015);
      }

      if (src instanceof OscillatorNode) {
        src.frequency.setValueAtTime(clampFreq(ins.startFreq), t);
        src.frequency.linearRampToValueAtTime(clampFreq(ins.endFreq), t + dur);
      } else if (wf === 4 || (wf >= 16 && wf <= 18)) {
        const denom = ctx.sampleRate / 4;
        src.playbackRate.setValueAtTime(Math.max(0.01, ins.startFreq / denom), t);
        src.playbackRate.linearRampToValueAtTime(Math.max(0.01, ins.endFreq / denom), t + dur);
      } else if (wf !== 5) {
        const denom = ctx.sampleRate / 1024;
        src.playbackRate.setValueAtTime(Math.max(0.01, ins.startFreq / denom), t);
        src.playbackRate.linearRampToValueAtTime(Math.max(0.01, ins.endFreq / denom), t + dur);
      }

      gain.gain.setValueAtTime(ampScale(ins.startVol), t);
      gain.gain.linearRampToValueAtTime(ampScale(ins.endVol), t + dur);
      prevWf = wf;
      t += dur;
    }

    const stopTime = t + 0.03;
    for (const [wf, src] of srcs) {
      const gain = gains.get(wf)!;
      gain.gain.setTargetAtTime(0, t, 0.01);
      this.activeNodes.add(src);
      if (song) this.songNodes.add(src);
      src.onended = () => {
        this.activeNodes.delete(src);
        this.songNodes.delete(src);
        try { src.disconnect(); } catch {}
        try { gain.disconnect(); } catch {}
      };
      try { src.stop(stopTime); } catch {}
    }
  }

  private renderSfx(sfx: SoundEffectPlayable): ToneInstruction[] {
    const durMs = Math.max(10, sfx.durationMs || 80);
    const wf = SFX_WAVESHAPE_MAP[sfx.wave] ?? 3;
    const steps = sfx.effect === SoundExpressionEffect.None && sfx.curve === InterpolationCurve.Linear ? 1 : Math.max(4, Math.min(20, Math.round(durMs / 15)));
    const ins: ToneInstruction[] = [];
    const dt = durMs / steps;

    for (let i = 0; i < steps; i++) {
      const p0 = i / steps;
      const p1 = (i + 1) / steps;
      const shapeProgress = (p: number) => {
        if (sfx.curve === InterpolationCurve.Curve) return Math.sin(p * (Math.PI / 2));
        if (sfx.curve === InterpolationCurve.Logarithmic) return Math.log(1 + 9 * p) / Math.log(10);
        return p;
      };
      const f = (p: number) => sfx.startFreq + (sfx.endFreq - sfx.startFreq) * shapeProgress(p);
      const v = (p: number) => sfx.startVol + (sfx.endVol - sfx.startVol) * p;
      let f0 = f(p0);
      let f1 = f(p1);
      let v0 = v(p0);
      let v1 = v(p1);
      if (sfx.effect === SoundExpressionEffect.Vibrato || sfx.effect === SoundExpressionEffect.Warble) {
        const mod = sfx.effect === SoundExpressionEffect.Warble ? 0.14 : 0.06;
        f0 *= 1 + Math.sin(p0 * Math.PI * 6) * mod;
        f1 *= 1 + Math.sin(p1 * Math.PI * 6) * mod;
      }
      if (sfx.effect === SoundExpressionEffect.Tremolo) {
        v0 *= 0.65 + 0.35 * Math.cos(p0 * Math.PI * 6);
        v1 *= 0.65 + 0.35 * Math.cos(p1 * Math.PI * 6);
      }
      ins.push({
        waveform: wf,
        startFreq: f0,
        endFreq: f1,
        durationMs: dt,
        startVol: v0,
        endVol: v1,
      });
    }
    return ins;
  }

  private playSfx(sfx: SoundEffectPlayable): number {
    const durMs = Math.max(10, sfx.durationMs || 80);
    const ctx = this.ensureContext();
    if (ctx?.state === 'running' && !this.hostMuted && this.hostVolume > 0) {
      this.scheduleInstructions(this.renderSfx(sfx), ctx.currentTime + 0.004);
    }
    return durMs;
  }

  private playSong(song: DecodedSong, mode: PlaybackMode): Promise<void> | void {
    this.stopSongs();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const gen = this.songGeneration;
    const loop = mode === PlaybackMode.LoopingInBackground;
    const msPerTick = 60000 / (song.beatsPerMinute || 120) / (song.ticksPerBeat || 4);
    const maxTick = Math.max(1, song.measures * song.beatsPerMeasure * song.ticksPerBeat);
    const trackCursors = new Array<number>(song.tracks.length).fill(0);
    let nextTick = 0;
    let nextTime = ctx.currentTime + 0.02;

    const scheduleChunk = () => {
      if (gen !== this.songGeneration || !this.ctx || !this.masterGain) return;
      if (this.ctx.state !== 'running' || this.hostPaused) {
        nextTime = this.ctx.currentTime + 0.03;
        return;
      }
      const horizon = this.ctx.currentTime + 0.14;
      while (nextTime < horizon) {
        for (let tIdx = 0; tIdx < song.tracks.length; tIdx++) {
          const track = song.tracks[tIdx];
          const notes = track.notes;
          let cur = trackCursors[tIdx];
          while (cur < notes.length && notes[cur].startTick < nextTick) cur++;
          while (cur < notes.length && notes[cur].startTick === nextTick) {
            const ev = notes[cur];
            const vel = (ev.velocity ?? 128) / 128;
            const gateMs = Math.max(20, (ev.endTick - ev.startTick) * msPerTick);
            const volScale = 100 * vel;
            for (const n of ev.notes) {
              if (track.drums) {
                const drum = track.drums[n.note];
                if (drum) this.scheduleInstructions(renderDrumInstrument(drum, volScale), nextTime, true);
              } else {
                const freq = NOTE_FREQS[n.note] ?? 440;
                this.scheduleInstructions(renderInstrument(track.instrument, freq, gateMs, volScale), nextTime, true);
              }
            }
            cur++;
          }
          trackCursors[tIdx] = cur;
        }
        nextTick++;
        nextTime += msPerTick / 1000;
        if (nextTick >= maxTick) {
          if (loop) {
            nextTick = 0;
            trackCursors.fill(0);
          } else {
            if (this.activeSongTimer !== null) {
              clearInterval(this.activeSongTimer);
              this.activeSongTimer = null;
            }
            return;
          }
        }
      }
    };

    this.activeSongTimer = window.setInterval(scheduleChunk, 40);
    scheduleChunk();

    if (mode === PlaybackMode.UntilDone) {
      return new Promise(resolve => setTimeout(resolve, maxTick * msPerTick));
    }
  }
}


export async function prepareMixerRecording(ctx: AudioContext | null, master: GainNode | null, moduleUrl: string) {
  if (!ctx || !master) return null;
  if (ctx.audioWorklet) await ctx.audioWorklet.addModule(moduleUrl);
  return {
    sampleRate: ctx.sampleRate,
    connect(send: (samples: Float32Array) => void) {
      // Non-secure local previews may have Web Audio without worklets.
      if (!ctx.audioWorklet) {
        const node = ctx.createScriptProcessor(2048, 1, 1);
        node.onaudioprocess = event => send(event.inputBuffer.getChannelData(0).slice());
        master.connect(node);
        node.connect(ctx.destination);
        return () => {
          node.onaudioprocess = null;
          master.disconnect(node);
          node.disconnect();
        };
      }
      const node = new AudioWorkletNode(ctx, 'boss-rush-pcm', {
        channelCount: 1, channelCountMode: 'explicit', outputChannelCount: [1],
      });
      let flushed: (() => void) | undefined;
      node.port.onmessage = ({data}) => data ? send(data) : flushed?.();
      master.connect(node);
      node.connect(ctx.destination);
      return async () => {
        master.disconnect(node);
        await new Promise<void>(resolve => {
          flushed = resolve;
          node.port.postMessage('flush');
          setTimeout(resolve, 150);
        });
        node.port.close();
        node.disconnect();
      };
    },
  };
}

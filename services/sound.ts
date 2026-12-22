import { HapticSoundId } from '../types';
import { HAPTIC_SOUNDS_BASE64 } from './hapticAssets';

interface AudioWindow extends Window {
  webkitAudioContext?: typeof AudioContext;
}

export function createAudioContext(sampleRate?: number): AudioContext {
  const w = window as AudioWindow;
  const Ctor = window.AudioContext || w.webkitAudioContext;
  if (!Ctor) {
    throw new Error('Web Audio API is not supported in this browser.');
  }
  return sampleRate ? new Ctor({ sampleRate }) : new Ctor();
}

const hapticCache: Partial<Record<HapticSoundId, HTMLAudioElement>> = {};

export function playHapticSound(soundId: HapticSoundId, enabled: boolean): void {
  if (!enabled) return;
  try {
    let audio = hapticCache[soundId];
    if (!audio) {
      audio = new Audio(HAPTIC_SOUNDS_BASE64[soundId]);
      audio.volume = 0.45;
      hapticCache[soundId] = audio;
    }
    audio.currentTime = 0;
    const promise = audio.play();
    if (promise !== undefined) {
      promise.catch(() => {
        // Autoplay restriction ignored safely
      });
    }
  } catch {
    // Audio playback skipped safely
  }
}

export function playPomodoroChime(): void {
  try {
    const ctx = createAudioContext();
    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.16, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.85);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.9);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1500);
  } catch {
    // Ignore safely
  }
}

export function playVinylRippleSound(pan = 0): void {
  try {
    const ctx = createAudioContext();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const clampedPan = Math.max(-0.85, Math.min(0.85, pan));

    // Warm master lowpass to emulate smooth vinyl warmth
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.32, now);
    const vinylLP = ctx.createBiquadFilter();
    vinylLP.type = 'lowpass';
    vinylLP.frequency.setValueAtTime(2200, now);
    vinylLP.frequency.exponentialRampToValueAtTime(720, now + 2.4);
    vinylLP.Q.value = 0.7;

    // 3D spatial panning node
    const panner = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.setValueAtTime(clampedPan, now);
      vinylLP.connect(panner);
      panner.connect(masterGain);
    } else {
      vinylLP.connect(masterGain);
    }
    masterGain.connect(ctx.destination);

    // Expanding dual-tap stereo echo with warm damping
    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.24;
    delayR.delayTime.value = 0.34;

    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.value = 0.42;
    fbR.gain.value = 0.38;

    const echoFilterL = ctx.createBiquadFilter();
    const echoFilterR = ctx.createBiquadFilter();
    echoFilterL.type = 'lowpass';
    echoFilterR.type = 'lowpass';
    echoFilterL.frequency.value = 1500;
    echoFilterR.frequency.value = 1200;

    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.48, now);

    const panEchoL = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;
    const panEchoR = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : null;

    vinylLP.connect(delayL);
    vinylLP.connect(delayR);

    delayL.connect(echoFilterL);
    echoFilterL.connect(fbL);
    fbL.connect(delayR);

    delayR.connect(echoFilterR);
    echoFilterR.connect(fbR);
    fbR.connect(delayL);

    if (panEchoL && panEchoR) {
      panEchoL.pan.value = -0.7;
      panEchoR.pan.value = 0.7;
      echoFilterL.connect(panEchoL);
      echoFilterR.connect(panEchoR);
      panEchoL.connect(wetGain);
      panEchoR.connect(wetGain);
    } else {
      echoFilterL.connect(wetGain);
      echoFilterR.connect(wetGain);
    }
    wetGain.connect(masterGain);

    // Soft vinyl harmonic resonance (water-drop fundamental + warm fifth)
    const baseFreq = 261.63 * (1 + clampedPan * 0.14);
    const voices: Array<{ freq: number; type: OscillatorType; peak: number; dur: number }> = [
      { freq: baseFreq, type: 'sine', peak: 0.20, dur: 0.95 },
      { freq: baseFreq * 1.498, type: 'triangle', peak: 0.08, dur: 0.78 },
      { freq: baseFreq * 2.0, type: 'sine', peak: 0.05, dur: 0.65 },
    ];

    voices.forEach((v, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq * 1.035, now);
      osc.frequency.exponentialRampToValueAtTime(v.freq * 0.985, now + v.dur);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(v.peak, now + 0.03 + idx * 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + v.dur);
      osc.connect(gain);
      gain.connect(vinylLP);
      osc.start(now);
      osc.stop(now + v.dur + 0.06);
    });

    // Subtle analog vinyl surface brush (soft short noise)
    const dustLen = Math.floor(ctx.sampleRate * 0.22);
    const dustBuffer = ctx.createBuffer(1, dustLen, ctx.sampleRate);
    const dustData = dustBuffer.getChannelData(0);
    for (let i = 0; i < dustLen; i++) {
      const env = Math.sin((i / dustLen) * Math.PI);
      const grain = Math.random() * 2 - 1;
      const crackle = Math.random() > 0.992 ? (Math.random() * 2 - 1) * 1.8 : 0;
      dustData[i] = (grain * 0.35 + crackle) * env * 0.08;
    }
    const dustSrc = ctx.createBufferSource();
    dustSrc.buffer = dustBuffer;
    const dustBP = ctx.createBiquadFilter();
    dustBP.type = 'bandpass';
    dustBP.frequency.value = 1900;
    dustBP.Q.value = 1.1;
    const dustGain = ctx.createGain();
    dustGain.gain.setValueAtTime(0.35, now);
    dustGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    dustSrc.connect(dustBP);
    dustBP.connect(dustGain);
    dustGain.connect(vinylLP);
    dustSrc.start(now);

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 3200);
  } catch {
    // Ignore safely if audio context is unavailable
  }
}

interface AmbientChannel {
  gain: GainNode;
  stop: () => void;
}

class OfflineAmbientEngine {
  private ctx: AudioContext | null = null;
  private channels: Partial<Record<string, AmbientChannel>> = {};
  private channelLevels: Partial<Record<string, number>> = {};
  private masterPercent = 100;

  private ensureContext(): AudioContext {
    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = createAudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, type: 'pink' | 'brown'): AudioBuffer {
    const size = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    if (type === 'brown') {
      let last = 0;
      for (let i = 0; i < size; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        output[i] = last * 3.0;
      }
    } else {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < size; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      }
    }
    return buffer;
  }

  private createChannel(id: string): AmbientChannel {
    const ctx = this.ensureContext();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);

    const stopFns: Array<() => void> = [];

    if (id === 'rain') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 'pink');
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 0.5;
      src.connect(filter);
      filter.connect(gain);
      src.start();
      stopFns.push(() => src.stop());
    } else if (id === 'forest') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 'brown');
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 480;
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.12;
      lfoGain.gain.value = 160;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      src.connect(filter);
      filter.connect(gain);
      src.start();
      lfo.start();
      stopFns.push(() => {
        src.stop();
        lfo.stop();
      });
    } else if (id === 'cafe') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 'brown');
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 340;
      filter.Q.value = 0.8;
      src.connect(filter);
      filter.connect(gain);
      src.start();
      const pad = ctx.createOscillator();
      const padGain = ctx.createGain();
      pad.type = 'triangle';
      pad.frequency.value = 196;
      padGain.gain.value = 0.08;
      pad.connect(padGain);
      padGain.connect(gain);
      pad.start();
      stopFns.push(() => {
        src.stop();
        pad.stop();
      });
    } else {
      // Lofi Focus: warm chord drone (C-G-E soft sine/triangle)
      const notes = [130.81, 196.0, 246.94, 293.66];
      const masterPad = ctx.createBiquadFilter();
      masterPad.type = 'lowpass';
      masterPad.frequency.value = 620;
      masterPad.connect(gain);
      const oscs = notes.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        og.gain.value = 0.09 / notes.length;
        osc.connect(og);
        og.connect(masterPad);
        osc.start();
        return osc;
      });
      const crackle = ctx.createBufferSource();
      crackle.buffer = this.createNoiseBuffer(ctx, 'pink');
      crackle.loop = true;
      const cg = ctx.createGain();
      cg.gain.value = 0.18;
      crackle.connect(cg);
      cg.connect(masterPad);
      crackle.start();
      stopFns.push(() => {
        oscs.forEach((o) => o.stop());
        crackle.stop();
      });
    }

    return {
      gain,
      stop: () => {
        stopFns.forEach((fn) => {
          try {
            fn();
          } catch {
            // already stopped
          }
        });
        gain.disconnect();
      },
    };
  }

  public setVolume(id: string, volumePercent: number): void {
    this.channelLevels[id] = Math.max(0, Math.min(100, volumePercent));
    const normalized = (this.channelLevels[id] ?? 0) / 100;
    const masterScale = Math.max(0, Math.min(1, this.masterPercent / 100));
    if (normalized <= 0) {
      const ch = this.channels[id];
      if (ch) {
        ch.stop();
        delete this.channels[id];
      }
      return;
    }
    let ch = this.channels[id];
    if (!ch) {
      ch = this.createChannel(id);
      this.channels[id] = ch;
    }
    const ctx = this.ensureContext();
    ch.gain.gain.setTargetAtTime(normalized * masterScale * 0.45, ctx.currentTime, 0.08);
  }

  public setMasterVolume(volumePercent: number): void {
    this.masterPercent = Math.max(0, Math.min(100, volumePercent));
    if (!this.ctx || this.ctx.state === 'closed') return;
    const masterScale = this.masterPercent / 100;
    Object.keys(this.channels).forEach((id) => {
      const ch = this.channels[id];
      const normalized = (this.channelLevels[id] ?? 0) / 100;
      if (ch && this.ctx) {
        ch.gain.gain.setTargetAtTime(normalized * masterScale * 0.45, this.ctx.currentTime, 0.08);
      }
    });
  }

  public fadeOutAndStop(durationSec = 1.5): void {
    if (!this.ctx || this.ctx.state === 'closed') {
      this.stopAll();
      return;
    }
    const now = this.ctx.currentTime;
    Object.keys(this.channels).forEach((id) => {
      const ch = this.channels[id];
      if (ch) {
        ch.gain.gain.cancelScheduledValues(now);
        ch.gain.gain.setValueAtTime(ch.gain.gain.value, now);
        ch.gain.gain.linearRampToValueAtTime(0, now + durationSec);
      }
    });
    window.setTimeout(() => {
      this.stopAll();
    }, Math.round(durationSec * 1000) + 80);
  }

  public stopAll(): void {
    Object.keys(this.channels).forEach((id) => {
      this.channels[id]?.stop();
      delete this.channels[id];
      this.channelLevels[id] = 0;
    });
  }
}

export const ambientEngine = new OfflineAmbientEngine();

export function encodeAudioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = numChannels * bytesPerSample;
  const dataLength = buffer.length * blockAlign;
  const arrayBuffer = new ArrayBuffer(44 + dataLength);
  const view = new DataView(arrayBuffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataLength, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, format, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitDepth, true);
  writeString(36, 'data');
  view.setUint32(40, dataLength, true);

  let offset = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

export async function generateOfflineVoiceMaster(
  rawText: string,
  gender: 'M' | 'F' = 'F',
  lang = 'es'
): Promise<{ buffer: AudioBuffer; context: AudioContext }> {
  const clean = rawText
    .replace(/\[[^\]]+\]\s*/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

  // Approximate speech duration based on word count (~150 WPM)
  const words = clean.split(/\s+/).filter(Boolean);
  const cjkCount = (clean.match(/[\u4e00-\u9fff]/g) || []).length;
  const totalUnits = Math.max(1, words.length + cjkCount);
  const targetDurationSec = Math.max(2.0, Math.min(60, (totalUnits / 150) * 60));

  const sampleRate = 24000;
  const frameCount = Math.floor(sampleRate * targetDurationSec);
  const ctx = createAudioContext(sampleRate);
  const buffer = ctx.createBuffer(1, frameCount, sampleRate);
  const output = buffer.getChannelData(0);

  // Vocal formant synthesizer: F0 fundamental + resonant F1/F2 formants
  const baseF0 = gender === 'M' ? 122 : 212;
  const f1 = gender === 'M' ? 520 : 610;
  const f2 = gender === 'M' ? 1480 : 1850;

  const syllablesCount = Math.max(2, Math.round(totalUnits * 1.6));
  const syllableFrames = Math.floor(frameCount / syllablesCount);

  for (let s = 0; s < syllablesCount; s++) {
    const sStart = s * syllableFrames;
    const sEnd = Math.min(frameCount, sStart + syllableFrames);
    const activeLen = Math.floor((sEnd - sStart) * 0.82); // 18% micro-pause between syllables
    const inflection = Math.sin((s / syllablesCount) * Math.PI) * 0.08 - 0.04;
    const curF0 = baseF0 * (1 + inflection);

    for (let i = 0; i < activeLen; i++) {
      const idx = sStart + i;
      if (idx >= frameCount) break;
      const t = idx / sampleRate;

      // Syllable attack / decay envelope
      const env = Math.sin((i / activeLen) * Math.PI);
      const tone =
        Math.sin(2 * Math.PI * curF0 * t) * 0.38 +
        Math.sin(2 * Math.PI * f1 * t) * 0.22 +
        Math.sin(2 * Math.PI * f2 * t) * 0.12 +
        Math.sin(2 * Math.PI * curF0 * 2 * t) * 0.18;

      // Subtle human breath warmth
      const breath = (Math.random() * 2 - 1) * 0.035;
      output[idx] = Math.max(-0.95, Math.min(0.95, (tone + breath) * env * 0.65));
    }
  }

  // Trigger browser SpeechSynthesis as live audio preview if available
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(clean.slice(0, 320));
      utterance.rate = 1.0;
      utterance.pitch = gender === 'M' ? 0.92 : 1.12;
      utterance.lang = lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'es-ES';
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignored safely if speech synthesis is disabled or blocked
    }
  }

  return { buffer, context: ctx };
}

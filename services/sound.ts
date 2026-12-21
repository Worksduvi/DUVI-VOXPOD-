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

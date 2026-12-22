import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Timer, Volume2 } from 'lucide-react';
import { AMBIENT_SOUNDS, ATMOS_PRESETS } from '../constants';
import { ambientEngine } from '../services/sound';
import { AtmosPreset } from '../types';
import { Translations } from '../services/i18n';

interface AtmosMixerProps {
  volumes: Record<string, number>;
  onChangeVolumes: (next: Record<string, number>) => void;
  t: Translations;
  onHaptic: () => void;
}

const SLEEP_OPTIONS = [0, 5, 15, 30] as const;

const AtmosMixer: React.FC<AtmosMixerProps> = ({
  volumes,
  onChangeVolumes,
  t,
  onHaptic,
}) => {
  const [masterVolume, setMasterVolume] = useState(100);
  const [sleepMinutes, setSleepMinutes] = useState<number>(0);
  const [sleepSecondsLeft, setSleepSecondsLeft] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // Sync active channel volumes on mount so soundscape matches UI state
    AMBIENT_SOUNDS.forEach((s) => {
      const val = volumes[s.id] ?? 0;
      if (val > 0) {
        ambientEngine.setVolume(s.id, val);
      }
    });
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (sleepSecondsLeft <= 0) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    timerRef.current = window.setInterval(() => {
      setSleepSecondsLeft((prev) => {
        if (prev <= 1) {
          ambientEngine.fadeOutAndStop(1.8);
          const zeroed: Record<string, number> = {};
          AMBIENT_SOUNDS.forEach((s) => {
            zeroed[s.id] = 0;
          });
          onChangeVolumes(zeroed);
          setSleepMinutes(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [sleepSecondsLeft > 0, onChangeVolumes]);

  const handleVolume = (id: string, val: number) => {
    onChangeVolumes({ ...volumes, [id]: val });
    ambientEngine.setVolume(id, val);
  };

  const handleMasterVolume = (val: number) => {
    setMasterVolume(val);
    ambientEngine.setMasterVolume(val);
  };

  const handleApplyPreset = (preset: AtmosPreset) => {
    onHaptic();
    const nextVolumes: Record<string, number> = { ...preset.volumes };
    onChangeVolumes(nextVolumes);
    AMBIENT_SOUNDS.forEach((s) => {
      ambientEngine.setVolume(s.id, nextVolumes[s.id] ?? 0);
    });
  };

  const handleSelectTimer = (mins: number) => {
    onHaptic();
    setSleepMinutes(mins);
    setSleepSecondsLeft(mins * 60);
  };

  const handleMuteAll = () => {
    onHaptic();
    ambientEngine.stopAll();
    const zeroed: Record<string, number> = {};
    AMBIENT_SOUNDS.forEach((s) => {
      zeroed[s.id] = 0;
    });
    onChangeVolumes(zeroed);
    setSleepMinutes(0);
    setSleepSecondsLeft(0);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-black">{t.mixerTitle}</h2>
          <p className="text-sm studio-muted mt-1">{t.mixerSubtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleMuteAll}
          className="px-4 py-2 rounded-xl studio-soft text-xs font-bold uppercase tracking-wider text-rose-400 hover:opacity-100"
        >
          {t.muteAll}
        </button>
      </div>

      {/* Pro Soundscape Presets */}
      <div className="glass-panel p-5 rounded-3xl space-y-3">
        <h3 className="text-xs font-black uppercase tracking-widest studio-muted">
          {t.mixerPresetsTitle}
        </h3>
        <div className="flex flex-wrap gap-2">
          {ATMOS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="px-4 py-2 rounded-xl studio-soft text-xs font-bold hover:opacity-95 transition-opacity"
            >
              {t[preset.labelKey]}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Channel Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {AMBIENT_SOUNDS.map((sound) => {
          const val = volumes[sound.id] ?? 0;
          return (
            <div
              key={sound.id}
              className="glass-panel p-7 rounded-[2rem] flex flex-col items-center gap-5 transition-all"
            >
              <span className="text-5xl" aria-hidden="true">
                {sound.icon}
              </span>
              <div className="text-center">
                <h3 className="text-sm font-black uppercase tracking-wider">
                  {t[sound.nameKey]}
                </h3>
                <p className="text-[11px] studio-muted font-medium mt-0.5">
                  {t.ambientOfflineLabel}
                </p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={val}
                aria-label={t[sound.nameKey]}
                onChange={(e) => handleVolume(sound.id, parseInt(e.target.value, 10))}
                className="w-full accent-indigo-500"
              />
              <span className="text-xs font-mono studio-accent-text font-bold tabular-nums">
                {val}%
              </span>
            </div>
          );
        })}
      </div>

      {/* Master Volume & Sleep Fade Timer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="glass-panel p-5 rounded-3xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider">
              <Volume2 size={16} className="studio-accent-text" />
              <span>{t.mixerMasterVolume}</span>
            </div>
            <span className="text-xs font-mono studio-accent-text font-bold tabular-nums">
              {masterVolume}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={masterVolume}
            aria-label={t.mixerMasterVolume}
            onChange={(e) => handleMasterVolume(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-500"
          />
        </div>

        <div className="glass-panel p-5 rounded-3xl space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider">
              <Timer size={16} className="studio-accent-text" />
              <span>{t.mixerSleepTimer}</span>
            </div>
            {sleepSecondsLeft > 0 && (
              <span className="text-xs font-mono studio-accent-text font-bold tabular-nums">
                {t.mixerTimerActive} {formatTimer(sleepSecondsLeft)}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {SLEEP_OPTIONS.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => handleSelectTimer(mins)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all tabular-nums ${
                  sleepMinutes === mins ? 'studio-accent-bg border-transparent' : 'studio-soft studio-muted'
                }`}
              >
                {mins === 0 ? t.mixerTimerOff : `${mins} min`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Zero-copyright procedural notice */}
      <div className="flex items-start gap-2 text-[11px] studio-muted px-2 leading-relaxed">
        <ShieldCheck size={14} className="text-emerald-400 shrink-0 mt-0.5" />
        <p>{t.mixerPolicyNote}</p>
      </div>
    </div>
  );
};

export default AtmosMixer;

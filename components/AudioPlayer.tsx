import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Download, Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { encodeAudioBufferToWav } from '../services/sound';
import { Translations } from '../services/i18n';

interface AudioPlayerProps {
  buffer: AudioBuffer | null;
  context: AudioContext | null;
  t: Translations;
  onHaptic: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ buffer, context, t, onHaptic }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const startTimeRef = useRef<number>(0);
  const offsetRef = useRef<number>(0);
  const animationRef = useRef<number | null>(null);
  const manualStopRef = useRef<boolean>(false);

  const bars = useMemo(() => {
    const count = 60;
    if (!buffer) return Array.from({ length: count }, () => 30);
    const channel = buffer.getChannelData(0);
    const block = Math.max(1, Math.floor(channel.length / count));
    return Array.from({ length: count }, (_, i) => {
      let peak = 0;
      const start = i * block;
      const end = Math.min(channel.length, start + block);
      for (let j = start; j < end; j++) {
        const v = Math.abs(channel[j]);
        if (v > peak) peak = v;
      }
      return Math.max(18, Math.min(100, Math.round(peak * 115)));
    });
  }, [buffer]);

  const stopPlayback = (resetOffset: boolean) => {
    if (sourceRef.current) {
      manualStopRef.current = true;
      try {
        sourceRef.current.stop();
      } catch {
        // already stopped
      }
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (resetOffset) {
      offsetRef.current = 0;
      setProgress(0);
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    stopPlayback(true);
    return () => stopPlayback(true);
  }, [buffer, context]);

  useEffect(() => {
    if (gainRef.current && context) {
      gainRef.current.gain.setValueAtTime(isMuted ? 0 : 1, context.currentTime);
    }
  }, [isMuted, context]);

  useEffect(() => {
    if (!isPlaying || !context || !buffer) {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    const tick = () => {
      const elapsed = context.currentTime - startTimeRef.current + offsetRef.current;
      const ratio = Math.min(1, elapsed / buffer.duration);
      setProgress(ratio * 100);
      if (ratio < 1) {
        animationRef.current = requestAnimationFrame(tick);
      }
    };
    animationRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isPlaying, context, buffer]);

  const startFromOffset = (startOffset: number) => {
    if (!context || !buffer) return;
    if (context.state === 'suspended') {
      context.resume().catch(() => {});
    }
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    gain.gain.value = isMuted ? 0 : 1;
    source.connect(gain);
    gain.connect(context.destination);

    manualStopRef.current = false;
    offsetRef.current = Math.max(0, Math.min(buffer.duration, startOffset));
    startTimeRef.current = context.currentTime;
    source.start(0, offsetRef.current);

    source.onended = () => {
      if (!manualStopRef.current) {
        offsetRef.current = 0;
        setProgress(0);
        setIsPlaying(false);
        sourceRef.current = null;
      }
    };

    sourceRef.current = source;
    gainRef.current = gain;
    setIsPlaying(true);
  };

  const togglePlay = () => {
    onHaptic();
    if (!context || !buffer) return;
    if (isPlaying) {
      offsetRef.current += context.currentTime - startTimeRef.current;
      stopPlayback(false);
    } else {
      startFromOffset(offsetRef.current >= buffer.duration ? 0 : offsetRef.current);
    }
  };

  const handleRestart = () => {
    onHaptic();
    if (!context || !buffer) return;
    stopPlayback(true);
    startFromOffset(0);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!buffer || !context) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clickX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const ratio = clickX / rect.width;
    const seekTime = ratio * buffer.duration;
    onHaptic();
    if (isPlaying) {
      stopPlayback(false);
      startFromOffset(seekTime);
    } else {
      offsetRef.current = seekTime;
      setProgress(ratio * 100);
    }
  };

  const handleKeyDownSeek = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!buffer || !context) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 3 : -3;
      const cur = isPlaying ? context.currentTime - startTimeRef.current + offsetRef.current : offsetRef.current;
      const target = Math.max(0, Math.min(buffer.duration, cur + delta));
      onHaptic();
      if (isPlaying) {
        stopPlayback(false);
        startFromOffset(target);
      } else {
        offsetRef.current = target;
        setProgress((target / buffer.duration) * 100);
      }
    }
  };

  const currentSecs = isPlaying && context
    ? Math.min(buffer?.duration || 0, context.currentTime - startTimeRef.current + offsetRef.current)
    : offsetRef.current;
  const currentFormatted = `${Math.floor(currentSecs / 60)}:${Math.floor(currentSecs % 60).toString().padStart(2, '0')}`;
  const totalFormatted = buffer ? `${Math.floor(buffer.duration / 60)}:${Math.floor(buffer.duration % 60).toString().padStart(2, '0')}` : '0:00';

  const handleToggleMute = () => {
    onHaptic();
    setIsMuted((prev) => !prev);
  };

  const handleDownloadWav = () => {
    onHaptic();
    if (!buffer) return;
    const blob = encodeAudioBufferToWav(buffer);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `duvivox-master-${Date.now()}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!buffer) return null;

  return (
    <div className="glass-panel rounded-[2rem] p-5 sm:p-6 mt-6">
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
        <button
          type="button"
          onClick={togglePlay}
          className="w-14 h-14 sm:w-16 sm:h-16 studio-accent-bg rounded-full flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all shrink-0"
          aria-label={isPlaying ? t.pause : t.start}
        >
          {isPlaying ? <Pause size={26} /> : <Play size={26} className="ml-1" />}
        </button>

        <div className="flex-1 w-full min-w-0">
          <div className="flex justify-between items-end mb-3 gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-widest studio-accent-text">
                {t.masterOutput}
              </p>
              <h4 className="text-sm font-bold truncate">{t.generatedAudio}</h4>
            </div>
            <span className="text-xs font-mono studio-muted tabular-nums shrink-0">
              <strong className="studio-accent-text">{currentFormatted}</strong> / {totalFormatted}
            </span>
          </div>

          <div
            role="slider"
            tabIndex={0}
            aria-label={t.audioSeekAria}
            aria-valuemin={0}
            aria-valuemax={buffer.duration}
            aria-valuenow={currentSecs}
            onClick={handleSeek}
            onKeyDown={handleKeyDownSeek}
            title={t.audioSeekAria}
            className="relative h-12 flex items-center gap-[2px] cursor-pointer group select-none py-1 rounded-xl transition-all hover:bg-white/5"
          >
            {bars.map((heightPct, i) => {
              const active = progress > (i / bars.length) * 100;
              return (
                <div
                  key={i}
                  className={`flex-1 rounded-full transition-all duration-150 group-hover:opacity-90 ${
                    active ? 'studio-accent-bg' : 'bg-slate-600/40'
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              );
            })}
          </div>
        </div>

        <div className="flex sm:flex-col gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRestart}
            className="p-2.5 studio-soft rounded-xl hover:opacity-100"
            title={t.restart}
            aria-label={t.restart}
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            className="p-2.5 studio-soft rounded-xl hover:opacity-100"
            title={isMuted ? t.unmute : t.mute}
            aria-label={isMuted ? t.unmute : t.mute}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button
            type="button"
            onClick={handleDownloadWav}
            className="p-2.5 studio-soft rounded-xl hover:opacity-100"
            title={t.downloadWav}
            aria-label={t.downloadWav}
          >
            <Download size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
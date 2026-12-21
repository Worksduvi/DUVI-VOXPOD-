import React, { useState, useEffect, useRef } from 'react';
import {
  Globe,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sun,
  WifiOff,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import PWAInstallButton from './PWAInstallButton';
import { playPomodoroChime } from '../services/sound';
import { Translations } from '../services/i18n';
import { Language } from '../types';

interface TopBarProps {
  t: Translations;
  darkMode: boolean;
  language: Language;
  onToggleDarkMode: () => void;
  onChangeLanguage: (lang: Language) => void;
  onHaptic: () => void;
}

const LANG_OPTIONS: Array<{ id: Language; short: string; label: string }> = [
  { id: 'es', short: 'ES', label: 'Español' },
  { id: 'en', short: 'EN', label: 'English' },
  { id: 'zh', short: 'ZH', label: '中文' },
];

const TopBar: React.FC<TopBarProps> = ({
  t,
  darkMode,
  language,
  onToggleDarkMode,
  onChangeLanguage,
  onHaptic,
}) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const timerRef = useRef<number | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [langMenuOpen]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            playPomodoroChime();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, timeLeft > 0]);

  const pomodoroPresets = [
    { label: t.pomodoroFocus, value: 25 },
    { label: t.pomodoroDeep, value: 50 },
    { label: t.pomodoroShort, value: 5 },
    { label: t.pomodoroLong, value: 15 },
  ];

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rs = s % 60;
    return `${m}:${rs.toString().padStart(2, '0')}`;
  };

  const activeLang = LANG_OPTIONS.find((l) => l.id === language) || LANG_OPTIONS[0];

  return (
    <header className="h-16 shrink-0 border-b border-white/10 flex items-center justify-between gap-3 px-4 sm:px-8 glass-panel z-50">
      <div className="flex items-center gap-3 min-w-0">
        <BrandLogo size={38} className="shrink-0" />
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-black tracking-tighter truncate whitespace-nowrap">
            {t.appTitle.split(' ')[0]}{' '}
            <span className="studio-accent-text">{t.appTitle.split(' ')[1] || 'PRO'}</span>
          </h1>
          <p className="text-[10px] studio-muted font-bold uppercase tracking-widest truncate">
            {t.studioSubtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Pomodoro Widget (icon-only play/pause, no "Iniciar" text) */}
        <div className="hidden md:flex studio-soft rounded-full px-3.5 py-1.5 items-center gap-2.5">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isRunning ? 'bg-red-500 animate-pulse' : 'bg-slate-500'
              }`}
              aria-hidden="true"
            />
            <span className="text-sm font-mono font-bold tabular-nums">
              {formatTime(timeLeft)}
            </span>
          </div>
          <div className="hidden xl:flex gap-2 border-l border-white/10 pl-3">
            {pomodoroPresets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => {
                  onHaptic();
                  setTimeLeft(preset.value * 60);
                  setIsRunning(true);
                }}
                className="text-[10px] uppercase font-bold studio-muted hover:opacity-100 transition-opacity whitespace-nowrap"
              >
                {preset.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              onHaptic();
              if (timeLeft === 0) setTimeLeft(25 * 60);
              setIsRunning((prev) => !prev);
            }}
            className="p-1 rounded-full studio-accent-soft studio-accent-text hover:opacity-90 transition-opacity"
            aria-label={isRunning ? t.pause : t.start}
            title={isRunning ? t.pause : t.start}
          >
            {isRunning ? <Pause size={13} /> : <Play size={13} className="ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              onHaptic();
              setIsRunning(false);
              setTimeLeft(25 * 60);
            }}
            className="studio-muted hover:opacity-100"
            aria-label={t.reset}
            title={t.reset}
          >
            <RotateCcw size={13} />
          </button>
        </div>

        {/* Dark / Light Mode button next to Pomodoro */}
        <button
          type="button"
          onClick={() => {
            onHaptic();
            onToggleDarkMode();
          }}
          className="p-2 rounded-xl studio-soft studio-muted hover:opacity-100 transition-opacity shrink-0"
          aria-label={t.darkModeToggleAria}
          title={darkMode ? t.lightMode : t.darkMode}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Language Selector (ES / EN / ZH) next to Pomodoro */}
        <div className="relative shrink-0" ref={langMenuRef}>
          <button
            type="button"
            onClick={() => {
              onHaptic();
              setLangMenuOpen((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl studio-soft text-[11px] font-bold hover:opacity-100 transition-opacity whitespace-nowrap"
            aria-label={t.languageSwitchAria}
            aria-expanded={langMenuOpen}
            title={t.languageSwitchAria}
          >
            <Globe size={15} className="studio-accent-text" />
            <span>{activeLang.short}</span>
          </button>

          {langMenuOpen && (
            <div
              className="absolute right-0 mt-2 w-32 rounded-2xl studio-elevated shadow-xl p-1.5 z-[70] space-y-1"
              role="menu"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onHaptic();
                    onChangeLanguage(opt.id);
                    setLangMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
                    language === opt.id ? 'studio-accent-bg' : 'hover:bg-white/10'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="opacity-70 text-[10px]">{opt.short}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <PWAInstallButton t={t} compact onAction={onHaptic} />

        {/* Connection status icon only (no "IndexedDB" text) */}
        <div
          className="flex items-center justify-center p-2 rounded-xl studio-soft shrink-0"
          title={isOnline ? t.onlineTooltip : t.offlineBadge}
          aria-label={isOnline ? t.onlineBadge : t.offlineBadge}
        >
          {isOnline ? (
            <ShieldCheck size={15} className="text-emerald-400" />
          ) : (
            <WifiOff size={15} className="text-amber-400" />
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
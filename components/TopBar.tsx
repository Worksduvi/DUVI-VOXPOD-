import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  Globe,
  Monitor,
  Moon,
  Palette,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Smartphone,
  Sun,
  Tablet,
  WifiOff,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import PWAInstallButton from './PWAInstallButton';
import { playPomodoroChime } from '../services/sound';
import { Translations } from '../services/i18n';
import { Language, ThemeId, ViewportMode } from '../types';

interface TopBarProps {
  t: Translations;
  darkMode: boolean;
  theme: ThemeId;
  language: Language;
  viewportMode: ViewportMode;
  landscapeMode: boolean;
  onToggleDarkMode: () => void;
  onChangeTheme: (theme: ThemeId) => void;
  onChangeLanguage: (lang: Language) => void;
  onChangeViewportMode: (mode: ViewportMode) => void;
  onToggleLandscape: () => void;
  onHaptic: () => void;
}

type OpenMenuId = 'viewport' | 'theme' | 'lang' | null;

interface MenuPos {
  top: number;
  right: number;
}

const LANG_OPTIONS: Array<{ id: Language; short: string; label: string }> = [
  { id: 'es', short: 'ES', label: 'Español' },
  { id: 'en', short: 'EN', label: 'English' },
  { id: 'zh', short: 'ZH', label: '中文' },
];

const THEME_SWATCH: Record<ThemeId, string> = {
  indigo: 'linear-gradient(135deg, #8b5cf6, #16092f)',
  emerald: 'linear-gradient(135deg, #10b981, #041f18)',
  amber: 'linear-gradient(135deg, #f59e0b, #1c1205)',
  ocean: 'linear-gradient(135deg, #38bdf8, #061f3a)',
  crimson: 'linear-gradient(135deg, #f43f5e, #270813)',
  platinum: 'linear-gradient(135deg, #e2e8f0, #1f2430)',
  aurora: 'linear-gradient(135deg, #2dd4bf, #7c3aed)',
  sunset: 'linear-gradient(135deg, #fb923c, #ec4899)',
};

const TopBar: React.FC<TopBarProps> = ({
  t,
  darkMode,
  theme,
  language,
  viewportMode,
  landscapeMode,
  onToggleDarkMode,
  onChangeTheme,
  onChangeLanguage,
  onChangeViewportMode,
  onToggleLandscape,
  onHaptic,
}) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenuId>(null);
  const [menuPos, setMenuPos] = useState<MenuPos>({ top: 64, right: 16 });
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const timerRef = useRef<number | null>(null);
  const viewportBtnRef = useRef<HTMLButtonElement | null>(null);
  const themeBtnRef = useRef<HTMLButtonElement | null>(null);
  const langBtnRef = useRef<HTMLButtonElement | null>(null);
  const portalMenuRef = useRef<HTMLDivElement | null>(null);

  const toggleMenu = useCallback(
    (id: Exclude<OpenMenuId, null>, btnRef: React.RefObject<HTMLButtonElement | null>) => {
      onHaptic();
      setOpenMenu((prev) => {
        if (prev === id) return null;
        const rect = btnRef.current?.getBoundingClientRect();
        if (rect) {
          const right = Math.max(8, window.innerWidth - rect.right);
          const top = Math.min(window.innerHeight - 120, rect.bottom + 8);
          setMenuPos({ top, right });
        }
        return id;
      });
    },
    [onHaptic]
  );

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
    if (!openMenu) return;
    const handleOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (portalMenuRef.current?.contains(target)) return;
      if (viewportBtnRef.current?.contains(target)) return;
      if (themeBtnRef.current?.contains(target)) return;
      if (langBtnRef.current?.contains(target)) return;
      setOpenMenu(null);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    const handleResize = () => setOpenMenu(null);
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, [openMenu]);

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

  const ViewportIcon =
    viewportMode === 'mobile' ? Smartphone : viewportMode === 'tablet' ? Tablet : Monitor;

  const viewportOptions: Array<{
    id: ViewportMode;
    label: string;
    dim: string;
    icon: React.ComponentType<{ size?: number }>;
  }> = [
    { id: 'desktop', label: t.viewportDesktop, dim: '100%', icon: Monitor },
    { id: 'tablet', label: t.viewportIpad, dim: landscapeMode ? '1024×768' : '768×1024', icon: Tablet },
    { id: 'mobile', label: t.viewportMobile, dim: landscapeMode ? '740×412' : '390×844', icon: Smartphone },
  ];

  const themeOptions: Array<{ id: ThemeId; label: string }> = [
    { id: 'indigo', label: t.themeIndigo },
    { id: 'emerald', label: t.themeEmerald },
    { id: 'amber', label: t.themeAmber },
    { id: 'ocean', label: t.themeOcean },
    { id: 'crimson', label: t.themeCrimson },
    { id: 'platinum', label: t.themePlatinum },
    { id: 'aurora', label: t.themeAurora },
    { id: 'sunset', label: t.themeSunset },
  ];

  const menuPortal =
    openMenu && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={portalMenuRef}
            style={{ top: `${menuPos.top}px`, right: `${menuPos.right}px` }}
            className={`fixed rounded-2xl switch-menu-60 shadow-2xl p-1.5 z-[9999] space-y-1 ${
              openMenu === 'viewport'
                ? 'w-56'
                : openMenu === 'theme'
                  ? 'w-48'
                  : 'w-32'
            }`}
            role="menu"
          >
            {openMenu === 'viewport' && (
              <>
                {viewportOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = viewportMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onHaptic();
                        onChangeViewportMode(opt.id);
                        setOpenMenu(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition-colors ${
                        active ? 'studio-accent-bg' : 'hover:bg-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon size={14} />
                        <span className="truncate">{opt.label}</span>
                      </span>
                      <span className="text-[10px] opacity-75 tabular-nums shrink-0">{opt.dim}</span>
                    </button>
                  );
                })}
                {viewportMode !== 'desktop' && (
                  <div className="border-t border-white/10 pt-1 mt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onHaptic();
                        onToggleLandscape();
                        setOpenMenu(null);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors ${
                        landscapeMode ? 'studio-accent-soft studio-accent-text' : 'hover:bg-white/10'
                      }`}
                    >
                      <RotateCw size={14} />
                      <span className="truncate">
                        {landscapeMode ? t.orientationPortrait : t.orientationLandscape}
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}

            {openMenu === 'theme' &&
              themeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onHaptic();
                    onChangeTheme(opt.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors ${
                    theme === opt.id ? 'studio-accent-bg' : 'hover:bg-white/10'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/40"
                    style={{ background: THEME_SWATCH[opt.id] }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{opt.label}</span>
                </button>
              ))}

            {openMenu === 'lang' &&
              LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onHaptic();
                    onChangeLanguage(opt.id);
                    setOpenMenu(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
                    language === opt.id ? 'studio-accent-bg' : 'hover:bg-white/10'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="opacity-70 text-[10px]">{opt.short}</span>
                </button>
              ))}
          </div>,
          document.body
        )
      : null;

  return (
    <header className="relative h-16 shrink-0 border-b border-white/10 flex items-center justify-between gap-3 px-4 sm:px-8 glass-panel z-50">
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
        {/* Pomodoro Widget */}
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

        {/* Viewport Mode Switcher (Chrome-style Desktop / iPad / Mobile + Horizontal) */}
        <button
          ref={viewportBtnRef}
          type="button"
          onClick={() => toggleMenu('viewport', viewportBtnRef)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl studio-soft text-[11px] font-bold hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 ${
            viewportMode !== 'desktop' ? 'studio-accent-soft studio-accent-text' : ''
          }`}
          aria-label={t.viewportLabel}
          aria-expanded={openMenu === 'viewport'}
          title={t.viewportLabel}
        >
          <ViewportIcon size={15} className="studio-accent-text" />
        </button>

        {/* Theme Switcher button next to Pomodoro */}
        <button
          ref={themeBtnRef}
          type="button"
          onClick={() => toggleMenu('theme', themeBtnRef)}
          className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl studio-soft text-[11px] font-bold hover:opacity-100 transition-opacity whitespace-nowrap shrink-0"
          aria-label={t.themeLabel}
          aria-expanded={openMenu === 'theme'}
          title={t.themeLabel}
        >
          <Palette size={15} className="studio-accent-text" />
          <span
            className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
            style={{ background: THEME_SWATCH[theme] }}
            aria-hidden="true"
          />
        </button>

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
        <button
          ref={langBtnRef}
          type="button"
          onClick={() => toggleMenu('lang', langBtnRef)}
          className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl studio-soft text-[11px] font-bold hover:opacity-100 transition-opacity whitespace-nowrap shrink-0"
          aria-label={t.languageSwitchAria}
          aria-expanded={openMenu === 'lang'}
          title={t.languageSwitchAria}
        >
          <Globe size={15} className="studio-accent-text" />
          <span>{activeLang.short}</span>
        </button>

        <PWAInstallButton t={t} compact onAction={onHaptic} />

        {/* Connection status icon only */}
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

      {menuPortal}
    </header>
  );
};

export default TopBar;
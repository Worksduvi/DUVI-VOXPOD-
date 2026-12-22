import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Translations } from '../services/i18n';
import { playVinylRippleSound } from '../services/sound';

interface HeaderBannerProps {
  visible: boolean;
  onToggle: () => void;
  t: Translations;
  onHaptic: () => void;
}

interface RippleEvent {
  id: number;
  x: number;
  y: number;
  svgX: number;
}

const EQ_BARS = [
  { x: 38, h: 24, d: '1.5s', delay: '0s', grad: 'url(#dv-eq-grad-a)' },
  { x: 52, h: 42, d: '1.3s', delay: '-0.3s', grad: 'url(#dv-eq-grad-b)' },
  { x: 66, h: 30, d: '1.7s', delay: '-0.6s', grad: 'url(#dv-eq-grad-c)' },
  { x: 80, h: 56, d: '1.15s', delay: '-0.2s', grad: 'url(#dv-eq-grad-a)' },
  { x: 94, h: 38, d: '1.45s', delay: '-0.8s', grad: 'url(#dv-eq-grad-b)' },
  { x: 108, h: 66, d: '1.25s', delay: '-0.1s', grad: 'url(#dv-eq-grad-c)' },
  { x: 122, h: 46, d: '1.6s', delay: '-0.5s', grad: 'url(#dv-eq-grad-a)' },
  { x: 136, h: 32, d: '1.8s', delay: '-0.9s', grad: 'url(#dv-eq-grad-b)' },
  { x: 150, h: 54, d: '1.35s', delay: '-0.4s', grad: 'url(#dv-eq-grad-c)' },
  { x: 164, h: 72, d: '1.2s', delay: '-0.7s', grad: 'url(#dv-eq-grad-a)' },
  { x: 178, h: 44, d: '1.55s', delay: '-0.15s', grad: 'url(#dv-eq-grad-b)' },
  { x: 192, h: 28, d: '1.75s', delay: '-0.55s', grad: 'url(#dv-eq-grad-c)' },
  { x: 206, h: 52, d: '1.3s', delay: '-0.25s', grad: 'url(#dv-eq-grad-a)' },
  { x: 220, h: 36, d: '1.65s', delay: '-0.65s', grad: 'url(#dv-eq-grad-b)' },
  { x: 234, h: 60, d: '1.4s', delay: '-0.45s', grad: 'url(#dv-eq-grad-c)' },
  { x: 248, h: 40, d: '1.5s', delay: '-0.85s', grad: 'url(#dv-eq-grad-a)' },
  { x: 262, h: 26, d: '1.85s', delay: '-0.35s', grad: 'url(#dv-eq-grad-b)' },
  { x: 276, h: 48, d: '1.28s', delay: '-0.5s', grad: 'url(#dv-eq-grad-c)' },
  { x: 290, h: 64, d: '1.42s', delay: '-0.1s', grad: 'url(#dv-eq-grad-a)' },
  { x: 304, h: 34, d: '1.6s', delay: '-0.75s', grad: 'url(#dv-eq-grad-b)' },
  { x: 318, h: 50, d: '1.32s', delay: '-0.2s', grad: 'url(#dv-eq-grad-c)' },
  { x: 332, h: 28, d: '1.72s', delay: '-0.6s', grad: 'url(#dv-eq-grad-a)' },
  { x: 346, h: 44, d: '1.48s', delay: '-0.4s', grad: 'url(#dv-eq-grad-b)' },
  { x: 360, h: 22, d: '1.8s', delay: '-0.9s', grad: 'url(#dv-eq-grad-c)' },
];

const EQ_OFFSET_X = 780;

const HeaderBanner: React.FC<HeaderBannerProps> = ({
  visible,
  onToggle,
  t,
  onHaptic,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rippleIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const [ripples, setRipples] = useState<RippleEvent[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSurfaceTap = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const normX = rect.width > 0 ? x / rect.width : 0.5;
    const svgX = normX * 1200;

    const id = ++rippleIdRef.current;
    setRipples((prev) => [...prev.slice(-5), { id, x, y, svgX }]);

    const timerId = window.setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== id));
    }, 1900);
    timersRef.current.push(timerId);

    playVinylRippleSound(normX * 2 - 1);
  }, []);

  if (!visible) {
    return (
      <div className="max-w-6xl mx-auto mb-3 flex justify-end">
        <button
          type="button"
          onClick={() => {
            onHaptic();
            onToggle();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-soft text-[11px] font-bold studio-muted hover:opacity-100 transition-opacity whitespace-nowrap"
          aria-label={t.bannerShow}
          title={t.bannerShow}
        >
          <Eye size={14} />
          <span>{t.bannerShow}</span>
        </button>
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      onPointerDown={handleSurfaceTap}
      aria-label={t.bannerTitle}
      className="max-w-6xl mx-auto mb-5 relative overflow-hidden rounded-3xl glass-panel border h-28 sm:h-36 flex items-center cursor-pointer select-none touch-manipulation"
    >
      {/* Dynamic offline SVG wave & gradient equalizer backdrop */}
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dv-hdr-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--studio-accent)" stopOpacity="0.22" />
            <stop offset="50%" stopColor="var(--studio-bg-elevated)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--studio-accent-text)" stopOpacity="0.20" />
          </linearGradient>
          <linearGradient id="dv-wave-grad-1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.20" />
            <stop offset="45%" stopColor="var(--studio-accent)" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#e879f9" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="dv-wave-grad-2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.16" />
            <stop offset="50%" stopColor="var(--studio-accent-text)" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0.20" />
          </linearGradient>
          <linearGradient id="dv-eq-grad-a" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="var(--studio-accent)" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="dv-eq-grad-b" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#2dd4bf" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#f0abfc" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="dv-eq-grad-c" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.45" />
            <stop offset="52%" stopColor="var(--studio-accent-text)" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        <rect width="1200" height="180" fill="url(#dv-hdr-bg)" />

        <path
          d="M-60,115 C140,45 310,165 510,95 C710,25 910,150 1120,82 C1190,60 1230,78 1280,98"
          fill="none"
          stroke="url(#dv-wave-grad-1)"
          strokeWidth="2.5"
          className={`dv-wave-layer-1 ${ripples.length > 0 ? 'dv-wave-dissolve' : ''}`}
        />
        <path
          d="M-60,132 C180,168 360,40 580,112 C800,184 980,48 1260,118"
          fill="none"
          stroke="url(#dv-wave-grad-2)"
          strokeWidth="2"
          className={`dv-wave-layer-2 ${ripples.length > 0 ? 'dv-wave-dissolve' : ''}`}
        />
        <path
          d="M-60,148 C220,92 430,174 660,104 C890,34 1060,146 1260,126 L1260,180 L-60,180 Z"
          fill="url(#dv-wave-grad-1)"
          fillOpacity="0.14"
          className="dv-wave-layer-1"
        />

        {/* Gradient equalizer bars anchored on right side with water-dissolve reaction */}
        <g transform={`translate(${EQ_OFFSET_X}, 0)`}>
          {EQ_BARS.map((bar) => {
            const barCenterSvgX = EQ_OFFSET_X + bar.x + 3;
            const affected = ripples.some((r) => Math.abs(r.svgX - barCenterSvgX) < 165);
            const rippleOrigin = ripples[ripples.length - 1];
            const distFactor =
              affected && rippleOrigin
                ? Math.max(0.2, 1 - Math.abs(rippleOrigin.svgX - barCenterSvgX) / 170)
                : 0;
            const driftX =
              affected && rippleOrigin
                ? (barCenterSvgX >= rippleOrigin.svgX ? 1 : -1) * Math.round(10 * distFactor)
                : 0;
            return (
              <rect
                key={bar.x}
                x={bar.x}
                y={144 - bar.h}
                width="6"
                height={bar.h}
                rx="3"
                fill={bar.grad}
                className={`dv-banner-eq-bar ${affected ? 'dv-eq-bar-dissolve' : ''}`}
                style={
                  {
                    animationDuration: bar.d,
                    animationDelay: bar.delay,
                    '--dv-dissolve-x': `${driftX}px`,
                    '--dv-dissolve-blur': `${(distFactor * 4.5).toFixed(1)}px`,
                    '--dv-dissolve-opacity': affected
                      ? Math.max(0.18, 0.72 - distFactor * 0.52).toFixed(2)
                      : undefined,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </g>
      </svg>

      {/* Expanding water-footstep ripples & dissolve halo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {ripples.map((r) => (
          <React.Fragment key={r.id}>
            <span
              className="dv-water-dissolve"
              style={{ left: `${r.x}px`, top: `${r.y}px` }}
            />
            <span
              className="dv-water-ripple dv-water-ripple-1"
              style={{ left: `${r.x}px`, top: `${r.y}px` }}
            />
            <span
              className="dv-water-ripple dv-water-ripple-2"
              style={{ left: `${r.x}px`, top: `${r.y}px` }}
            />
            <span
              className="dv-water-ripple dv-water-ripple-3"
              style={{ left: `${r.x}px`, top: `${r.y}px` }}
            />
          </React.Fragment>
        ))}
      </div>

      {/* Content overlay with measured legibility */}
      <div className="relative z-10 flex items-center justify-between gap-4 w-full px-5 sm:px-8 pointer-events-none">
        <div className="min-w-0 max-w-xl">
          <h2 className="text-lg sm:text-2xl font-black tracking-tight truncate">
            {t.bannerTitle}
          </h2>
          <p className="text-xs sm:text-sm studio-muted font-medium mt-1 line-clamp-2">
            {t.bannerSubtitle}
          </p>
        </div>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onHaptic();
            onToggle();
          }}
          className="shrink-0 p-2.5 rounded-2xl studio-elevated studio-muted hover:opacity-100 transition-opacity pointer-events-auto"
          aria-label={t.bannerHide}
          title={t.bannerHide}
        >
          <EyeOff size={16} />
        </button>
      </div>
    </section>
  );
};

export default HeaderBanner;

import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Translations } from '../services/i18n';

interface HeaderBannerProps {
  visible: boolean;
  onToggle: () => void;
  t: Translations;
  onHaptic: () => void;
}

const EQ_BARS = [
  { x: 38, h: 24, d: '1.5s', delay: '0s' },
  { x: 52, h: 42, d: '1.3s', delay: '-0.3s' },
  { x: 66, h: 30, d: '1.7s', delay: '-0.6s' },
  { x: 80, h: 56, d: '1.15s', delay: '-0.2s' },
  { x: 94, h: 38, d: '1.45s', delay: '-0.8s' },
  { x: 108, h: 66, d: '1.25s', delay: '-0.1s' },
  { x: 122, h: 46, d: '1.6s', delay: '-0.5s' },
  { x: 136, h: 32, d: '1.8s', delay: '-0.9s' },
  { x: 150, h: 54, d: '1.35s', delay: '-0.4s' },
  { x: 164, h: 72, d: '1.2s', delay: '-0.7s' },
  { x: 178, h: 44, d: '1.55s', delay: '-0.15s' },
  { x: 192, h: 28, d: '1.75s', delay: '-0.55s' },
  { x: 206, h: 52, d: '1.3s', delay: '-0.25s' },
  { x: 220, h: 36, d: '1.65s', delay: '-0.65s' },
  { x: 234, h: 60, d: '1.4s', delay: '-0.45s' },
  { x: 248, h: 40, d: '1.5s', delay: '-0.85s' },
  { x: 262, h: 26, d: '1.85s', delay: '-0.35s' },
  { x: 276, h: 48, d: '1.28s', delay: '-0.5s' },
  { x: 290, h: 64, d: '1.42s', delay: '-0.1s' },
  { x: 304, h: 34, d: '1.6s', delay: '-0.75s' },
  { x: 318, h: 50, d: '1.32s', delay: '-0.2s' },
  { x: 332, h: 28, d: '1.72s', delay: '-0.6s' },
  { x: 346, h: 44, d: '1.48s', delay: '-0.4s' },
  { x: 360, h: 22, d: '1.8s', delay: '-0.9s' },
];

const HeaderBanner: React.FC<HeaderBannerProps> = ({
  visible,
  onToggle,
  t,
  onHaptic,
}) => {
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
      aria-label={t.bannerTitle}
      className="max-w-6xl mx-auto mb-5 relative overflow-hidden rounded-3xl glass-panel border h-28 sm:h-36 flex items-center"
    >
      {/* Dynamic offline SVG wave & equalizer backdrop */}
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dv-hdr-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--studio-accent)" stopOpacity="0.24" />
            <stop offset="50%" stopColor="var(--studio-bg-elevated)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--studio-accent-text)" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="dv-wave-grad-1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--studio-accent)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="var(--studio-accent)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--studio-accent-text)" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="dv-wave-grad-2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--studio-accent-text)" stopOpacity="0.08" />
            <stop offset="45%" stopColor="var(--studio-accent-text)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--studio-accent)" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <rect width="1200" height="180" fill="url(#dv-hdr-bg)" />

        <path
          d="M-60,115 C140,45 310,165 510,95 C710,25 910,150 1120,82 C1190,60 1230,78 1280,98"
          fill="none"
          stroke="url(#dv-wave-grad-1)"
          strokeWidth="2.5"
          className="dv-wave-layer-1"
        />
        <path
          d="M-60,132 C180,168 360,40 580,112 C800,184 980,48 1260,118"
          fill="none"
          stroke="url(#dv-wave-grad-2)"
          strokeWidth="2"
          className="dv-wave-layer-2"
        />
        <path
          d="M-60,148 C220,92 430,174 660,104 C890,34 1060,146 1260,126 L1260,180 L-60,180 Z"
          fill="var(--studio-accent)"
          fillOpacity="0.08"
          className="dv-wave-layer-1"
        />

        {/* Elegant equalizer bars anchored on right side */}
        <g transform="translate(790, 0)">
          {EQ_BARS.map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={144 - bar.h}
              width="6"
              height={bar.h}
              rx="3"
              fill="var(--studio-accent-text)"
              className="dv-banner-eq-bar"
              style={{
                animationDuration: bar.d,
                animationDelay: bar.delay,
              }}
            />
          ))}
        </g>
      </svg>

      {/* Content overlay with measured legibility */}
      <div className="relative z-10 flex items-center justify-between gap-4 w-full px-5 sm:px-8">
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
          onClick={() => {
            onHaptic();
            onToggle();
          }}
          className="shrink-0 p-2.5 rounded-2xl studio-elevated studio-muted hover:opacity-100 transition-opacity"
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

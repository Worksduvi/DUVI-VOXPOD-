import React from 'react';

const EQ_FRAGMENTS = [
  { x: 60, y: 710, h: 36, color: '#a78bfa', d: '4.6s', delay: '0s' },
  { x: 76, y: 710, h: 58, color: '#38bdf8', d: '3.9s', delay: '-1.2s' },
  { x: 92, y: 710, h: 28, color: '#e879f9', d: '5.1s', delay: '-2.1s' },
  { x: 108, y: 710, h: 48, color: '#818cf8', d: '4.3s', delay: '-0.8s' },
  { x: 280, y: 690, h: 34, color: '#c084fc', d: '5.4s', delay: '-1.6s' },
  { x: 296, y: 690, h: 52, color: '#38bdf8', d: '4.2s', delay: '-0.5s' },
  { x: 312, y: 690, h: 24, color: '#94a3b8', d: '4.9s', delay: '-2.4s' },
  { x: 520, y: 725, h: 44, color: '#a855f7', d: '4.1s', delay: '-1.1s' },
  { x: 536, y: 725, h: 66, color: '#22d3ee', d: '5.2s', delay: '-2.7s' },
  { x: 552, y: 725, h: 32, color: '#e879f9', d: '4.7s', delay: '-0.4s' },
  { x: 780, y: 695, h: 54, color: '#818cf8', d: '4.5s', delay: '-1.9s' },
  { x: 796, y: 695, h: 38, color: '#c4b5fd', d: '5.6s', delay: '-0.9s' },
  { x: 812, y: 695, h: 62, color: '#38bdf8', d: '3.8s', delay: '-2.2s' },
  { x: 1040, y: 715, h: 42, color: '#d946ef', d: '4.9s', delay: '-1.4s' },
  { x: 1056, y: 715, h: 68, color: '#a78bfa', d: '4.2s', delay: '-0.3s' },
  { x: 1072, y: 715, h: 30, color: '#38bdf8', d: '5.3s', delay: '-2.5s' },
  { x: 1260, y: 700, h: 50, color: '#8b5cf6', d: '4.4s', delay: '-1.7s' },
  { x: 1276, y: 700, h: 34, color: '#22d3ee', d: '5.1s', delay: '-0.7s' },
  { x: 1292, y: 700, h: 60, color: '#f0abfc', d: '4.0s', delay: '-2.0s' },
];

const PARTICLES = [
  { cx: 140, cy: 190, r: 2.5, color: '#c4b5fd', d: '7.2s', delay: '0s' },
  { cx: 260, cy: 360, r: 1.8, color: '#38bdf8', d: '8.4s', delay: '-1.5s' },
  { cx: 390, cy: 140, r: 2.2, color: '#e879f9', d: '6.8s', delay: '-2.8s' },
  { cx: 510, cy: 480, r: 2.0, color: '#a78bfa', d: '9.1s', delay: '-0.6s' },
  { cx: 640, cy: 230, r: 2.6, color: '#22d3ee', d: '7.6s', delay: '-3.1s' },
  { cx: 760, cy: 410, r: 1.7, color: '#f8fafc', d: '8.2s', delay: '-1.9s' },
  { cx: 880, cy: 160, r: 2.4, color: '#c084fc', d: '6.9s', delay: '-2.3s' },
  { cx: 990, cy: 520, r: 2.1, color: '#38bdf8', d: '8.8s', delay: '-0.9s' },
  { cx: 1120, cy: 260, r: 2.8, color: '#e879f9', d: '7.4s', delay: '-3.4s' },
  { cx: 1230, cy: 440, r: 1.9, color: '#c4b5fd', d: '8.0s', delay: '-1.2s' },
  { cx: 1340, cy: 180, r: 2.2, color: '#22d3ee', d: '7.8s', delay: '-2.6s' },
  { cx: 430, cy: 610, r: 2.0, color: '#f8fafc', d: '9.0s', delay: '-1.4s' },
  { cx: 920, cy: 600, r: 2.3, color: '#a78bfa', d: '7.1s', delay: '-2.0s' },
];

const AmbientWaveBackdrop: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-95"
      >
        <defs>
          <linearGradient id="dv-tide-grad-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.14" />
            <stop offset="35%" stopColor="#a78bfa" stopOpacity="0.48" />
            <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#d946ef" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="dv-tide-grad-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#c084fc" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        {/* Smooth tidal wave ribbons */}
        <path
          d="M-80,540 C220,420 460,640 760,510 C1060,380 1280,600 1540,490"
          fill="none"
          stroke="url(#dv-tide-grad-a)"
          strokeWidth="2"
          className="dv-tide-wave-1"
        />
        <path
          d="M-80,610 C200,700 500,470 820,580 C1120,680 1320,460 1540,560"
          fill="none"
          stroke="url(#dv-tide-grad-b)"
          strokeWidth="1.75"
          className="dv-tide-wave-2"
        />
        <path
          d="M-80,310 C260,210 520,390 840,280 C1140,180 1320,340 1540,260"
          fill="none"
          stroke="url(#dv-tide-grad-b)"
          strokeWidth="1.2"
          className="dv-tide-wave-1"
        />

        {/* Floating equalizer fragments */}
        {EQ_FRAGMENTS.map((bar) => (
          <rect
            key={`${bar.x}-${bar.y}`}
            x={bar.x}
            y={bar.y - bar.h}
            width="5"
            height={bar.h}
            rx="2.5"
            fill={bar.color}
            className="dv-tide-eq"
            style={{ animationDuration: bar.d, animationDelay: bar.delay }}
          />
        ))}

        {/* Soft glowing sound particles */}
        {PARTICLES.map((p) => (
          <circle
            key={`${p.cx}-${p.cy}`}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            fill={p.color}
            className="dv-tide-particle"
            style={{ animationDuration: p.d, animationDelay: p.delay }}
          />
        ))}
      </svg>
    </div>
  );
};

export default AmbientWaveBackdrop;

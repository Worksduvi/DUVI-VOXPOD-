import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 40, className = '' }) => {
  return (
    <div
      className={`brand-logo-halo shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-label="DUVI VOXPOD Logo"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block rounded-[26%]"
      >
        <defs>
          <linearGradient id="dv-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="dv-accent" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--studio-accent-text, #818cf8)" />
            <stop offset="100%" stopColor="var(--studio-accent, #6366f1)" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#dv-bg)" />
        <circle
          cx="32"
          cy="32"
          r="22"
          stroke="url(#dv-accent)"
          strokeOpacity="0.42"
          strokeWidth="1.75"
        />
        <rect x="17" y="25" width="4" height="14" rx="2" fill="url(#dv-accent)" className="dv-eq-bar dv-eq-bar-1" />
        <rect x="23.5" y="19" width="4" height="26" rx="2" fill="url(#dv-accent)" className="dv-eq-bar dv-eq-bar-2" />
        <rect x="30" y="14" width="4" height="36" rx="2" fill="#FFFFFF" className="dv-eq-bar dv-eq-bar-3" />
        <rect x="36.5" y="20" width="4" height="24" rx="2" fill="#38BDF8" className="dv-eq-bar dv-eq-bar-4" />
        <rect x="43" y="25" width="4" height="14" rx="2" fill="#A78BFA" className="dv-eq-bar dv-eq-bar-5" />
        <circle cx="32" cy="10.5" r="1.8" fill="#38BDF8" />
      </svg>
    </div>
  );
};

export default BrandLogo;

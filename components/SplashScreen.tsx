import React, { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import { APP_VERSION } from '../constants';

interface SplashScreenProps {
  onDone: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onDone }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setExiting(true), 780);
    const t2 = window.setTimeout(() => onDone(), 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center studio-root ${
        exiting ? 'splash-exit' : ''
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="animate-pulse-studio">
          <BrandLogo size={88} />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            DUVI <span className="studio-accent-text">VOXPOD</span>
          </h1>
          <p className="text-xs studio-muted font-semibold tracking-widest uppercase mt-1">
            JAMKAI STUDIO · v{APP_VERSION}
          </p>
        </div>
        <div className="w-40 h-1 rounded-full studio-soft overflow-hidden">
          <div className="h-full w-full studio-accent-bg animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;

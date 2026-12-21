import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Translations } from '../services/i18n';

interface PWAInstallButtonProps {
  t: Translations;
  compact?: boolean;
  onAction?: () => void;
}

const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  t,
  compact = false,
  onAction,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showBrowserGuide, setShowBrowserGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    onAction?.();
    if (isInstallable) {
      await install();
      return;
    }
    if (isIOS) {
      setShowIOSGuide(true);
      return;
    }
    setShowBrowserGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={t.installApp}
        title={t.installApp}
        className={`inline-flex items-center gap-2 font-bold rounded-xl transition-all whitespace-nowrap shrink-0 glow-button ${
          isIOS ? 'studio-soft' : 'studio-accent-bg'
        } ${compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'}`}
      >
        {isIOS ? <Smartphone size={15} /> : <Download size={15} />}
        <span>{isIOS ? t.installIOS : t.installApp}</span>
      </button>

      {showIOSGuide && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-3xl glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">{t.iosGuideTitle}</h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="p-2 rounded-xl studio-soft"
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>
            <ol className="space-y-2 text-sm studio-muted list-decimal list-inside">
              <li>{t.iosGuideStep1}</li>
              <li>{t.iosGuideStep2}</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-xl studio-accent-bg font-bold text-sm"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      {showBrowserGuide && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-3xl glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">{t.installGuideTitle}</h3>
              <button
                type="button"
                onClick={() => setShowBrowserGuide(false)}
                className="p-2 rounded-xl studio-soft"
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>
            <ol className="space-y-2 text-sm studio-muted list-decimal list-inside">
              <li>{t.installGuideStep1}</li>
              <li>{t.installGuideStep2}</li>
            </ol>
            <p className="text-xs studio-muted">{t.installGuideNote}</p>
            <button
              type="button"
              onClick={() => setShowBrowserGuide(false)}
              className="w-full py-2.5 rounded-xl studio-accent-bg font-bold text-sm"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PWAInstallButton;

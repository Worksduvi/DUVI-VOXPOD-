import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { Translations } from '../services/i18n';

interface OfflineIndicatorProps {
  t: Translations;
}

const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ t }) => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      className="fixed bottom-20 lg:bottom-4 left-4 z-[70] flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg"
      role="status"
    >
      <WifiOff size={14} />
      <span>{t.offlineBanner}</span>
    </div>
  );
};

export default OfflineIndicator;

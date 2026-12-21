import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 lg:bottom-5 right-4 z-[95] flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)]"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const icon =
          toast.type === 'success' ? (
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          ) : toast.type === 'error' ? (
            <AlertCircle size={16} className="text-rose-400 shrink-0" />
          ) : toast.type === 'warning' ? (
            <AlertCircle size={16} className="text-amber-400 shrink-0" />
          ) : (
            <Info size={16} className="studio-accent-text shrink-0" />
          );

        return (
          <div
            key={toast.id}
            className="glass-panel rounded-2xl px-4 py-3 flex items-start gap-3 text-xs font-semibold shadow-xl"
          >
            {icon}
            <span className="flex-1 leading-relaxed break-words">{toast.text}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="studio-muted hover:opacity-100 opacity-70 shrink-0"
              aria-label="Dismiss"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;

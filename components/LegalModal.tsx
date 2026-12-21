import React from 'react';
import { ExternalLink, X } from 'lucide-react';
import { JAMKAI_INFO } from '../constants';
import { Translations } from '../services/i18n';

interface LegalModalProps {
  mode: 'privacy' | 'terms' | null;
  t: Translations;
  onClose: () => void;
}

const LegalModal: React.FC<LegalModalProps> = ({ mode, t, onClose }) => {
  if (!mode) return null;

  const isPrivacy = mode === 'privacy';
  const title = isPrivacy ? t.privacyTitle : t.termsTitle;
  const body = isPrivacy ? t.privacyBody : t.termsBody;
  const externalUrl = isPrivacy ? JAMKAI_INFO.privacyUrl : JAMKAI_INFO.termsUrl;

  return (
    <div
      className="fixed inset-0 z-[92] flex items-center justify-center bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-lg rounded-3xl glass-panel p-6 sm:p-8 space-y-5 max-h-[85vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-xl font-black">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl studio-soft"
            aria-label={t.close}
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-sm leading-relaxed studio-muted">{body}</p>

        <div className="studio-soft rounded-2xl p-4 text-xs space-y-1 studio-muted">
          <p className="font-bold">{JAMKAI_INFO.statement}</p>
          <p>{JAMKAI_INFO.addressLine1}</p>
          <p>{JAMKAI_INFO.addressLine2}</p>
          <p>{JAMKAI_INFO.email}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold studio-accent-text hover:underline"
          >
            <ExternalLink size={14} />
            <span>{externalUrl}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl studio-accent-bg text-xs font-bold"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;

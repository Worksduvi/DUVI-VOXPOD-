import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardPaste,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Sparkles,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { ApiDetectionResult, ApiProviderId, ApiSlot } from '../types';
import {
  CLOUD_PROVIDER_LIST,
  createEmptySlot,
  PROVIDER_META,
} from '../constants';
import {
  detectProviderFromKey,
  smartDetectAndValidateApiKey,
  testApiSlot,
} from '../services/aiEngine';
import { Translations } from '../services/i18n';

interface ApiManagerPanelProps {
  slots: ApiSlot[];
  onChangeSlots: (next: ApiSlot[]) => void;
  t: Translations;
  onNotify: (type: 'info' | 'success' | 'warning' | 'error', text: string) => void;
  onHaptic: () => void;
}

const ApiManagerPanel: React.FC<ApiManagerPanelProps> = ({
  slots,
  onChangeSlots,
  t,
  onNotify,
  onHaptic,
}) => {
  const [quickKey, setQuickKey] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [dialogResult, setDialogResult] = useState<ApiDetectionResult | null>(null);
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});
  const [testingSlotId, setTestingSlotId] = useState<string | null>(null);

  const findTargetSlotIndex = (provider: ApiProviderId): number => {
    const exactEmpty = slots.findIndex((s) => s.provider === provider && !s.apiKey.trim());
    if (exactEmpty !== -1) return exactEmpty;
    const exactAny = slots.findIndex((s) => s.provider === provider);
    if (exactAny !== -1) return exactAny;
    const firstEmpty = slots.findIndex((s) => !s.apiKey.trim());
    if (firstEmpty !== -1) return firstEmpty;
    return -1; // create a new slot
  };

  const handleRainbowDetect = async () => {
    onHaptic();
    const trimmed = quickKey.trim();
    if (!trimmed) {
      onNotify('warning', t.noKeyEntered);
      return;
    }
    setIsDetecting(true);
    try {
      const result = await smartDetectAndValidateApiKey(trimmed);
      setDialogResult(result);
      if (result.ok) {
        onNotify('success', `${PROVIDER_META[result.provider].name} · ${result.model}`);
      } else {
        onNotify('error', t.detectionFailed);
      }
    } finally {
      setIsDetecting(false);
    }
  };

  const handleSaveDetectedToSlot = () => {
    if (!dialogResult) return;
    onHaptic();
    const idx = findTargetSlotIndex(dialogResult.provider);
    const meta = PROVIDER_META[dialogResult.provider];
    const now = Date.now();
    let updated: ApiSlot[];
    if (idx >= 0) {
      updated = slots.map((slot, i) =>
        i === idx
          ? {
              ...slot,
              provider: dialogResult.provider,
              label: `Slot ${slot.order} · ${meta.name}`,
              apiKey: quickKey.trim(),
              model: dialogResult.model || meta.defaultModel,
              version: dialogResult.version || 'v1',
              details: dialogResult.details,
              endpoint: dialogResult.endpoint || meta.defaultEndpoint,
              enabled: true,
              lastChecked: now,
              lastStatus: dialogResult.ok ? 'ok' : 'error',
              lastError: dialogResult.error || '',
              latencyMs: dialogResult.latencyMs,
            }
          : slot
      );
    } else {
      const nextOrder = slots.length + 1;
      const newSlot: ApiSlot = {
        ...createEmptySlot(nextOrder, dialogResult.provider),
        id: `slot-${Date.now()}`,
        label: `Slot ${nextOrder} · ${meta.name}`,
        apiKey: quickKey.trim(),
        model: dialogResult.model || meta.defaultModel,
        version: dialogResult.version || 'v1',
        details: dialogResult.details,
        endpoint: dialogResult.endpoint || meta.defaultEndpoint,
        lastChecked: now,
        lastStatus: dialogResult.ok ? 'ok' : 'error',
        lastError: dialogResult.error || '',
        latencyMs: dialogResult.latencyMs,
      };
      updated = [...slots, newSlot];
    }

    onChangeSlots(updated.sort((a, b) => a.order - b.order));
    setQuickKey('');
    setDialogResult(null);
    onNotify('success', t.savedToSlotMsg);
  };

  const handleAddSlot = () => {
    onHaptic();
    const nextOrder = slots.length + 1;
    const newSlot = createEmptySlot(nextOrder, 'unknown');
    newSlot.id = `slot-${Date.now()}`;
    onChangeSlots([...slots, newSlot]);
  };

  const handleRemoveSlot = (id: string) => {
    onHaptic();
    if (slots.length <= 1) return;
    const reindexed = slots
      .filter((s) => s.id !== id)
      .map((s, idx) => ({ ...s, order: idx + 1 }));
    onChangeSlots(reindexed);
  };

  const handleUpdateSlot = (id: string, patch: Partial<ApiSlot>) => {
    onChangeSlots(slots.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const handleDetectForSlot = (slot: ApiSlot) => {
    onHaptic();
    if (!slot.apiKey.trim()) {
      onNotify('warning', t.noKeyEntered);
      return;
    }
    const detected = detectProviderFromKey(slot.apiKey);
    const meta = PROVIDER_META[detected];
    handleUpdateSlot(slot.id, {
      provider: detected,
      label: `Slot ${slot.order} · ${meta.name}`,
      endpoint: detected !== 'unknown' ? meta.defaultEndpoint : slot.endpoint,
      model: detected !== 'unknown' ? meta.defaultModel : slot.model,
    });
    onNotify('info', `${t.detectedProvider}: ${meta.name}`);
  };

  const handleTestSlot = async (slot: ApiSlot) => {
    onHaptic();
    if (!slot.apiKey.trim()) {
      onNotify('warning', t.noKeyEntered);
      return;
    }
    setTestingSlotId(slot.id);
    try {
      const result = await testApiSlot(slot);
      handleUpdateSlot(slot.id, {
        provider: result.provider !== 'unknown' ? result.provider : slot.provider,
        model: result.model || slot.model,
        version: result.version || slot.version,
        details: result.details,
        lastChecked: Date.now(),
        lastStatus: result.ok ? 'ok' : 'error',
        lastError: result.error || '',
        latencyMs: result.latencyMs,
      });
      if (result.ok) {
        onNotify('success', `${PROVIDER_META[result.provider].name} OK (${result.latencyMs}ms)`);
      } else {
        onNotify('error', `${PROVIDER_META[result.provider].name}: ${result.error || result.details}`);
      }
    } finally {
      setTestingSlotId(null);
    }
  };

  const handleCopy = async (text: string) => {
    onHaptic();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      onNotify('success', t.copied);
    } catch {
      onNotify('error', t.pasteError);
    }
  };

  const handlePaste = async (onValue: (v: string) => void) => {
    onHaptic();
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onValue(text.trim());
        onNotify('success', t.pastedOk);
      }
    } catch {
      onNotify('error', t.pasteError);
    }
  };

  const targetSlotPreview = dialogResult ? findTargetSlotIndex(dialogResult.provider) : -1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-black">{t.apiTitle}</h3>
          <p className="text-xs studio-muted mt-1 max-w-2xl">{t.apiSubtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleAddSlot}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-accent-bg text-xs font-bold whitespace-nowrap"
        >
          <Plus size={15} />
          <span>{t.addSlot}</span>
        </button>
      </div>

      {/* Big Dynamic Spinning Rainbow Wheel Smart Detection Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <h4 className="text-base font-black">{t.rainbowButtonTitle}</h4>
          <p className="text-xs studio-muted">
            Gemini AI (Helium / Hydrogen / future) · OpenRouter · xAI · Mammouth AI · OpenAI · Claude AI · DeepSeek · Perplexity
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="password"
            value={quickKey}
            onChange={(e) => setQuickKey(e.target.value)}
            placeholder={t.rainbowKeyPlaceholder}
            className="flex-1 studio-input rounded-2xl px-4 py-3.5 text-sm font-mono"
          />
          <button
            type="button"
            onClick={() => handlePaste((v) => setQuickKey(v))}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl studio-soft text-xs font-bold whitespace-nowrap"
          >
            <ClipboardPaste size={15} />
            <span>{t.pasteKey}</span>
          </button>
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            disabled={isDetecting}
            onClick={handleRainbowDetect}
            className={`rainbow-wheel-wrap w-full max-w-md h-16 sm:h-[72px] cursor-pointer disabled:opacity-80 ${
              isDetecting ? 'spinning-fast' : ''
            }`}
          >
            <span className="rainbow-wheel-ring" aria-hidden="true" />
            <span className="rainbow-wheel-inner px-6 font-black text-xs sm:text-sm tracking-wide">
              {isDetecting ? (
                <Loader2 size={20} className="animate-spin studio-accent-text" />
              ) : (
                <Sparkles size={20} className="studio-accent-text" />
              )}
              <span className="truncate">
                {isDetecting ? t.rainbowButtonScanning : t.rainbowButtonIdle}
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Slots Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {slots.map((slot) => {
          const isVisible = Boolean(visibleKeys[slot.id]);
          const isTesting = testingSlotId === slot.id;
          const meta = PROVIDER_META[slot.provider];
          return (
            <div key={slot.id} className="glass-panel rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl studio-soft flex items-center justify-center text-xs font-black tabular-nums shrink-0">
                    {slot.order}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-black truncate">{slot.label}</p>
                    <p className="text-xs studio-muted">
                      {slot.lastStatus === 'ok'
                        ? `${t.statusOk}${slot.latencyMs !== null ? ` · ${slot.latencyMs}ms` : ''}`
                        : slot.lastStatus === 'error'
                          ? `${t.statusError}${slot.lastError ? ` · ${slot.lastError}` : ''}`
                          : t.statusUntested}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <label className="flex items-center gap-1.5 text-xs studio-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={slot.enabled}
                      onChange={(e) => handleUpdateSlot(slot.id, { enabled: e.target.checked })}
                      className="accent-indigo-500"
                    />
                  </label>
                  {slots.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSlot(slot.id)}
                      className="p-2 rounded-xl studio-soft hover:text-rose-400"
                      aria-label={t.removeSlot}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={slot.provider}
                  onChange={(e) => {
                    const prov = e.target.value as ApiProviderId;
                    const pMeta = PROVIDER_META[prov];
                    handleUpdateSlot(slot.id, {
                      provider: prov,
                      label: `Slot ${slot.order} · ${pMeta.name}`,
                      endpoint: pMeta.defaultEndpoint,
                      model: pMeta.defaultModel,
                    });
                  }}
                  className="studio-input rounded-xl px-3 py-2.5 text-xs font-semibold"
                >
                  <option value="unknown">Auto-Detect</option>
                  {CLOUD_PROVIDER_LIST.map((provId) => (
                    <option key={provId} value={provId}>
                      {PROVIDER_META[provId].name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={slot.model}
                  onChange={(e) => handleUpdateSlot(slot.id, { model: e.target.value })}
                  list={`models-${slot.id}`}
                  placeholder="Model (e.g. gemini-helium)"
                  className="studio-input rounded-xl px-3 py-2.5 text-xs font-mono"
                />
                <datalist id={`models-${slot.id}`}>
                  {meta.models.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type={isVisible ? 'text' : 'password'}
                  value={slot.apiKey}
                  onChange={(e) => handleUpdateSlot(slot.id, { apiKey: e.target.value })}
                  placeholder={meta.keyHint}
                  className="flex-1 min-w-0 studio-input rounded-xl px-3 py-2.5 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() =>
                    setVisibleKeys((prev) => ({ ...prev, [slot.id]: !prev[slot.id] }))
                  }
                  className="p-2.5 rounded-xl studio-soft shrink-0"
                  title={isVisible ? t.hideKey : t.showKey}
                  aria-label={isVisible ? t.hideKey : t.showKey}
                >
                  {isVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(slot.apiKey)}
                  className="p-2.5 rounded-xl studio-soft shrink-0"
                  title={t.copyKey}
                  aria-label={t.copyKey}
                >
                  <Copy size={14} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handlePaste((val) => handleUpdateSlot(slot.id, { apiKey: val }))
                  }
                  className="p-2.5 rounded-xl studio-soft shrink-0"
                  title={t.pasteKey}
                  aria-label={t.pasteKey}
                >
                  <ClipboardPaste size={14} />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleDetectForSlot(slot)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl studio-soft text-xs font-bold"
                  >
                    <Sparkles size={13} />
                    <span>{t.detectProvider}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isTesting}
                    onClick={() => handleTestSlot(slot)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl studio-accent-bg text-xs font-bold disabled:opacity-60"
                  >
                    {isTesting ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <RefreshCw size={13} />
                    )}
                    <span>{t.testApi}</span>
                  </button>
                </div>
                {(slot.version || slot.details) && (
                  <span className="text-[11px] studio-muted truncate max-w-[200px]">
                    {slot.version ? `${slot.version} · ` : ''}
                    {slot.details}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detection Confirmation Dialog */}
      {dialogResult && (
        <div
          className="fixed inset-0 z-[92] flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl glass-panel p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {dialogResult.ok ? (
                  <CheckCircle2 size={22} className="text-emerald-400" />
                ) : (
                  <XCircle size={22} className="text-rose-400" />
                )}
                <h4 className="text-lg font-black">{t.detectedDialogTitle}</h4>
              </div>
              <button
                type="button"
                onClick={() => setDialogResult(null)}
                className="p-2 rounded-xl studio-soft"
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>

            <div className="studio-soft rounded-2xl p-4 space-y-2.5 text-xs">
              <div className="flex justify-between gap-4">
                <span className="studio-muted">{t.detectedProvider}</span>
                <span className="font-bold">{PROVIDER_META[dialogResult.provider].name}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="studio-muted">{t.detectedModel}</span>
                <span className="font-mono font-bold truncate">
                  {dialogResult.model || '—'}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="studio-muted">{t.detectedVersion}</span>
                <span className="font-mono font-bold">{dialogResult.version || '—'}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="studio-muted">{t.detectedLatency}</span>
                <span className="font-mono font-bold tabular-nums">
                  {dialogResult.latencyMs} ms
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="studio-muted">{t.detectedTargetSlot}</span>
                <span className="font-bold">
                  {targetSlotPreview >= 0
                    ? `Slot ${slots[targetSlotPreview].order}`
                    : `Slot ${slots.length + 1} (new)`}
                </span>
              </div>
              <div className="pt-2 border-t border-white/10">
                <span className="studio-muted block mb-1">{t.detectedDetails}</span>
                <p className="font-medium break-words leading-relaxed">
                  {dialogResult.details}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDialogResult(null)}
                className="px-4 py-2.5 rounded-xl studio-soft text-xs font-bold"
              >
                {t.close}
              </button>
              <button
                type="button"
                disabled={!dialogResult.ok}
                onClick={handleSaveDetectedToSlot}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl studio-accent-bg text-xs font-bold disabled:opacity-40"
              >
                <Save size={14} />
                <span>{t.saveToSlot}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApiManagerPanel;

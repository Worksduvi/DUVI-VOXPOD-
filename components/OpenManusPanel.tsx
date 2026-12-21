import React, { useState } from 'react';
import {
  Activity,
  Copy,
  Cpu,
  ExternalLink,
  HardDrive,
  Info,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  AppSettings,
  LocalBenchmarkResult,
  LocalModelInfo,
  OpenManusMemoryItem,
} from '../types';
import {
  FALLBACK_PRIORITY,
  HF_COMPATIBLE_MODELS,
  LOCAL_MODEL_FAMILIES,
  PROVIDER_META,
} from '../constants';
import { benchmarkLocalModel, detectLocalModels } from '../services/aiEngine';
import { Translations } from '../services/i18n';

interface OpenManusPanelProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  localModels: LocalModelInfo[];
  onChangeLocalModels: (models: LocalModelInfo[]) => void;
  memory: OpenManusMemoryItem[];
  onAddMemory: (content: string) => void;
  onDeleteMemory: (id: string) => void;
  onClearMemory: () => void;
  t: Translations;
  onNotify: (type: 'info' | 'success' | 'warning' | 'error', text: string) => void;
  onHaptic: () => void;
}

const OpenManusPanel: React.FC<OpenManusPanelProps> = ({
  settings,
  onUpdateSettings,
  localModels,
  onChangeLocalModels,
  memory,
  onAddMemory,
  onDeleteMemory,
  onClearMemory,
  t,
  onNotify,
  onHaptic,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const [benchmark, setBenchmark] = useState<LocalBenchmarkResult | null>(null);
  const [memoryDraft, setMemoryDraft] = useState('');

  const handleScan = async () => {
    onHaptic();
    setIsScanning(true);
    try {
      const models = await detectLocalModels(
        settings.localEndpointOllama,
        settings.localEndpointLmStudio
      );
      onChangeLocalModels(models);
      if (models.length > 0) {
        if (!settings.activeLocalModel) {
          onUpdateSettings({ activeLocalModel: models[0].id });
        }
        onNotify('success', `${models.length} local model(s) detected`);
      } else {
        onNotify('info', t.localNoModels);
      }
    } finally {
      setIsScanning(false);
    }
  };

  const handleBenchmark = async () => {
    onHaptic();
    const target =
      localModels.find((m) => m.id === settings.activeLocalModel) || localModels[0];
    if (!target) {
      onNotify('warning', t.localNoModels);
      return;
    }
    setIsBenchmarking(true);
    try {
      const res = await benchmarkLocalModel(target);
      setBenchmark(res);
      if (res.ok) {
        onNotify('success', `${res.latencyMs}ms · ${res.tokensPerSec} tok/s`);
      } else {
        onNotify('error', res.error || 'Benchmark failed');
      }
    } finally {
      setIsBenchmarking(false);
    }
  };

  const handleAddMemoryNote = () => {
    onHaptic();
    const trimmed = memoryDraft.trim();
    if (!trimmed) return;
    onAddMemory(trimmed);
    setMemoryDraft('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-black">{t.localTitle}</h3>
        <p className="text-xs studio-muted mt-1">{t.localSubtitle}</p>
      </div>

      {/* Priority Order */}
      <div className="glass-panel rounded-3xl p-5 space-y-3">
        <h4 className="text-xs font-black uppercase tracking-widest studio-muted">
          {t.priorityTitle}
        </h4>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {FALLBACK_PRIORITY.map((prov, index) => (
            <React.Fragment key={prov}>
              <span className="studio-soft px-3 py-1.5 rounded-xl">
                {index + 1}. {PROVIDER_META[prov].name}
              </span>
              {index < FALLBACK_PRIORITY.length - 1 && (
                <span className="studio-muted" aria-hidden="true">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
        <p className="text-xs studio-muted">{t.localPreferredNote}</p>
      </div>

      {/* Endpoints + Offline Mode */}
      <div className="glass-panel rounded-3xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold studio-muted block">
              {t.localEndpointOllama}
            </label>
            <input
              type="text"
              value={settings.localEndpointOllama}
              onChange={(e) => onUpdateSettings({ localEndpointOllama: e.target.value })}
              className="w-full studio-input rounded-xl px-3 py-2.5 text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold studio-muted block">
              {t.localEndpointLmStudio}
            </label>
            <input
              type="text"
              value={settings.localEndpointLmStudio}
              onChange={(e) => onUpdateSettings({ localEndpointLmStudio: e.target.value })}
              className="w-full studio-input rounded-xl px-3 py-2.5 text-xs font-mono"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
          <div>
            <p className="text-sm font-bold">{t.offlineModeLabel}</p>
            <p className="text-xs studio-muted">{t.offlineModeDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onHaptic();
              onUpdateSettings({ offlineMode: !settings.offlineMode });
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              settings.offlineMode ? 'studio-accent-bg' : 'studio-soft'
            }`}
          >
            {settings.offlineMode ? t.hapticOn : t.hapticOff}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs studio-muted">
          <span className="font-bold">{t.localFamilies}:</span>
          <span>{LOCAL_MODEL_FAMILIES.join(' · ')}</span>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={isScanning}
            onClick={handleScan}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-accent-bg text-xs font-bold disabled:opacity-60"
          >
            {isScanning ? <Loader2 size={15} className="animate-spin" /> : <RefreshCw size={15} />}
            <span>{isScanning ? t.scanningLocal : t.detectLocalModels}</span>
          </button>
          <button
            type="button"
            disabled={isBenchmarking || localModels.length === 0}
            onClick={handleBenchmark}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-soft text-xs font-bold disabled:opacity-40"
          >
            {isBenchmarking ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Activity size={15} />
            )}
            <span>{isBenchmarking ? t.benchmarkRunning : t.benchmarkBtn}</span>
          </button>
        </div>
      </div>

      {/* Detected Models & Dynamic Switch */}
      <div className="glass-panel rounded-3xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Cpu size={16} className="studio-accent-text" />
          <h4 className="text-sm font-black">{t.activeLocalModel}</h4>
        </div>

        {localModels.length === 0 ? (
          <p className="text-xs studio-muted">{t.localNoModels}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {localModels.map((m) => {
              const active = settings.activeLocalModel === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onHaptic();
                    onUpdateSettings({ activeLocalModel: m.id });
                  }}
                  className={`p-4 rounded-2xl text-left transition-all border ${
                    active ? 'studio-accent-soft' : 'studio-soft'
                  }`}
                >
                  <p className="text-sm font-bold truncate">{m.name}</p>
                  <p className="text-xs studio-muted mt-1">
                    {m.family} · {m.source} · {m.sizeLabel}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {benchmark && (
          <div className="studio-soft rounded-2xl p-4 text-xs space-y-1">
            <p className="font-bold">
              {benchmark.ok
                ? `${benchmark.latencyMs} ms · ${benchmark.tokensPerSec} tok/s`
                : `Error: ${benchmark.error}`}
            </p>
            {benchmark.responsePreview && (
              <p className="studio-muted">{benchmark.responsePreview}</p>
            )}
          </div>
        )}
      </div>

      {/* Compatible On-Demand Hugging Face / Ollama Catalog */}
      <div className="glass-panel rounded-3xl p-5 space-y-4">
        <div className="space-y-1">
          <h4 className="text-sm font-black">{t.hfCatalogTitle}</h4>
          <p className="text-xs studio-muted">{t.hfCatalogSubtitle}</p>
        </div>

        <div className="studio-soft rounded-2xl p-3.5 flex items-start gap-2.5 text-xs studio-muted leading-relaxed">
          <Info size={15} className="studio-accent-text shrink-0 mt-0.5" />
          <p>{t.hfTtsNotice}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {HF_COMPATIBLE_MODELS.map((item) => (
            <div
              key={item.id}
              className="studio-soft rounded-2xl p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-black truncate">{item.name}</p>
                    <p className="text-[11px] studio-muted tabular-nums">
                      {item.family} · {item.sizeLabel} · {t.hfMinRam} {item.minRamGb} GB ·{' '}
                      {item.license}
                    </p>
                  </div>
                  {item.recommended && (
                    <span className="text-[10px] font-black studio-accent-text shrink-0">
                      {t.hfRecommended}
                    </span>
                  )}
                </div>
                <p className="text-xs studio-muted leading-relaxed">{t[item.noteKey]}</p>
                <p className="text-[11px] studio-muted">
                  <span className="font-bold">{t.hfTasksLabel}: </span>
                  {item.compatibleTasks.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                <code className="flex-1 min-w-0 truncate text-[11px] font-mono studio-input rounded-lg px-2.5 py-1.5">
                  {item.ollamaCmd}
                </code>
                <button
                  type="button"
                  onClick={async () => {
                    onHaptic();
                    try {
                      await navigator.clipboard.writeText(item.ollamaCmd);
                      onNotify('success', `${t.copied}: ${item.ollamaCmd}`);
                    } catch {
                      onNotify('error', t.pasteError);
                    }
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg studio-accent-bg text-[11px] font-bold shrink-0"
                >
                  <Copy size={12} />
                  <span>{t.hfCopyCmd}</span>
                </button>
                <a
                  href={item.hfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg studio-elevated text-[11px] font-bold studio-accent-text shrink-0"
                >
                  <ExternalLink size={12} />
                  <span>{t.hfOpenRepo}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Persistent Memory */}
      <div className="glass-panel rounded-3xl p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HardDrive size={16} className="studio-accent-text" />
            <h4 className="text-sm font-black">{t.memoryTitle}</h4>
          </div>
          {memory.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onHaptic();
                onClearMemory();
              }}
              className="text-xs font-bold text-rose-400 hover:underline"
            >
              {t.memoryClear}
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={memoryDraft}
            onChange={(e) => setMemoryDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddMemoryNote();
            }}
            placeholder={t.memoryPlaceholder}
            className="flex-1 studio-input rounded-xl px-3 py-2.5 text-xs"
          />
          <button
            type="button"
            onClick={handleAddMemoryNote}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl studio-accent-bg text-xs font-bold whitespace-nowrap"
          >
            <Plus size={14} />
            <span>{t.memoryAdd}</span>
          </button>
        </div>

        {memory.length === 0 ? (
          <p className="text-xs studio-muted">{t.memoryEmpty}</p>
        ) : (
          <div className="space-y-2 max-h-56 overflow-y-auto custom-scrollbar">
            {memory.map((item) => (
              <div
                key={item.id}
                className="studio-soft rounded-xl p-3 flex items-start justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="break-words">{item.content}</p>
                  <p className="text-[11px] studio-muted mt-1 tabular-nums">
                    {new Date(item.timestamp).toLocaleString()} · {item.model} ({item.source})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onHaptic();
                    onDeleteMemory(item.id);
                  }}
                  className="p-1.5 studio-muted hover:text-rose-400 shrink-0"
                  aria-label={t.deleteBtn}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OpenManusPanel;

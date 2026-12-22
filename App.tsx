import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Languages, Monitor, RotateCw, ShieldAlert, Smartphone, Sparkles, Tablet, X } from 'lucide-react';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import AudioPlayer from './components/AudioPlayer';
import AtmosMixer from './components/AtmosMixer';
import PodcastStudio from './components/PodcastStudio';
import Stats from './components/Stats';
import SettingsPanel from './components/SettingsPanel';
import SplashScreen from './components/SplashScreen';
import OfflineIndicator from './components/OfflineIndicator';
import ToastContainer from './components/ToastContainer';
import LegalModal from './components/LegalModal';
import HeaderBanner from './components/HeaderBanner';
import VoxProToolkit from './components/VoxProToolkit';
import StudioSpecialistChat from './components/StudioSpecialistChat';
import AmbientWaveBackdrop from './components/AmbientWaveBackdrop';
import {
  ApiSlot,
  AppSettings,
  AppTab,
  BackupSnapshot,
  Emotion,
  GroundingSource,
  HapticSoundId,
  HistoryItem,
  Language,
  LocalModelInfo,
  OpenManusMemoryItem,
  PodcastFormatId,
  ThemeId,
  ToastMessage,
  ViewportMode,
  Voice,
} from './types';
import {
  DEFAULT_API_SLOTS,
  DEFAULT_SETTINGS,
  EMOTIONS,
  VOICES,
} from './constants';
import {
  addHistoryItem,
  addMemoryItem,
  applyBackupPayload,
  buildBackupPayload,
  clearAppCache,
  clearHistory,
  clearMemory,
  createRestorePoint,
  deleteMemoryItem,
  deleteRestorePoint,
  getApiSlots,
  getHistory,
  getMemory,
  getSettings,
  getStorageSummary,
  kvGet,
  kvSet,
  KV_KEYS,
  listRestorePoints,
  restoreFromPoint,
  saveApiSlots,
  saveSettings,
  validateBackupPayload,
} from './services/db';
import { getTranslations } from './services/i18n';
import { generateOfflineVoiceMaster, playHapticSound } from './services/sound';
import {
  checkFacts,
  generatePodcast,
  generateTTS,
  translateText,
} from './services/gemini';
import { detectLocalModels } from './services/aiEngine';

const THEME_META_COLOR: Record<ThemeId, string> = {
  indigo: '#080312',
  emerald: '#020d0a',
  amber: '#0d0904',
  ocean: '#020b18',
  crimson: '#120408',
  platinum: '#0c0e14',
  aurora: '#040d14',
  sunset: '#14070e',
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.VOX);
  const [voxText, setVoxText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<Voice>(VOICES[0]);
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion>(Emotion.NEUTRAL);
  const [atmosVolumes, setAtmosVolumes] = useState<Record<string, number>>({});
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [apiSlots, setApiSlots] = useState<ApiSlot[]>(DEFAULT_API_SLOTS);
  const [localModels, setLocalModels] = useState<LocalModelInfo[]>([]);
  const [memory, setMemory] = useState<OpenManusMemoryItem[]>([]);
  const [backups, setBackups] = useState<BackupSnapshot[]>([]);
  const [storageCounts, setStorageCounts] = useState({
    historyCount: 0,
    slotCount: DEFAULT_API_SLOTS.length,
    memoryCount: 0,
    backupCount: 0,
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [audioResult, setAudioResult] = useState<{
    buffer: AudioBuffer;
    context: AudioContext;
  } | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [podTopic, setPodTopic] = useState('');
  const [podDuration, setPodDuration] = useState(15);
  const [podFormat, setPodFormat] = useState<PodcastFormatId>('solo');
  const [podAudience, setPodAudience] = useState('');
  const [podScript, setPodScript] = useState('');
  const [podSources, setPodSources] = useState<GroundingSource[]>([]);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [factReport, setFactReport] = useState<string | null>(null);

  const t = getTranslations(settings.language);

  const getEmotionLabel = (emotion: Emotion): string => {
    switch (emotion) {
      case Emotion.HAPPY:
        return t.emotionHappy;
      case Emotion.WHISPER:
        return t.emotionWhisper;
      case Emotion.PROFESSIONAL:
        return t.emotionProfessional;
      case Emotion.NARRATIVE:
        return t.emotionNarrative;
      default:
        return t.emotionNeutral;
    }
  };

  const notify = useCallback(
    (type: ToastMessage['type'], text: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, text }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const triggerHaptic = useCallback(
    (forceSoundId?: HapticSoundId) => {
      const soundId = forceSoundId ?? settings.hapticSound;
      playHapticSound(soundId, forceSoundId ? true : settings.hapticEnabled);
    },
    [settings.hapticEnabled, settings.hapticSound]
  );

  const refreshCounts = useCallback(async () => {
    try {
      const counts = await getStorageSummary();
      setStorageCounts(counts);
    } catch {
      // ignore
    }
  }, []);

  const reloadAllFromDb = useCallback(async () => {
    const [
      loadedSettings,
      loadedTab,
      loadedDraft,
      loadedVoiceId,
      loadedEmotion,
      loadedVolumes,
      loadedHistory,
      loadedSlots,
      loadedMemory,
      loadedBackups,
    ] = await Promise.all([
      getSettings(),
      kvGet<AppTab>(KV_KEYS.ACTIVE_TAB, AppTab.VOX),
      kvGet<string>(KV_KEYS.VOX_DRAFT, ''),
      kvGet<string>(KV_KEYS.SELECTED_VOICE_ID, VOICES[0].id),
      kvGet<Emotion>(KV_KEYS.SELECTED_EMOTION, Emotion.NEUTRAL),
      kvGet<Record<string, number>>(KV_KEYS.ATMOS_VOLUMES, {}),
      getHistory(),
      getApiSlots(),
      getMemory(),
      listRestorePoints(),
    ]);

    setSettings(loadedSettings);
    setActiveTab(loadedTab);
    setVoxText(loadedDraft);
    setSelectedVoice(VOICES.find((v) => v.id === loadedVoiceId) || VOICES[0]);
    setSelectedEmotion(loadedEmotion);
    setAtmosVolumes(loadedVolumes);
    setHistory(loadedHistory);
    setApiSlots(loadedSlots);
    setMemory(loadedMemory);
    setBackups(loadedBackups);
    setStorageCounts({
      historyCount: loadedHistory.length,
      slotCount: loadedSlots.length,
      memoryCount: loadedMemory.length,
      backupCount: loadedBackups.length,
    });
    return loadedSettings;
  }, []);

  useEffect(() => {
    reloadAllFromDb()
      .then((loaded) => {
        setHydrated(true);
        // Passive local model discovery
        detectLocalModels(loaded.localEndpointOllama, loaded.localEndpointLmStudio)
          .then((models) => {
            if (models.length > 0) setLocalModels(models);
          })
          .catch(() => {});
      })
      .catch(() => {
        setHydrated(true);
      });
  }, [reloadAllFromDb]);

  // Apply Dark/Light Mode, 3 Themes, Language & theme-color meta
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', settings.darkMode);
    html.classList.toggle('light', !settings.darkMode);
    html.setAttribute('data-theme', settings.theme);
    html.setAttribute('lang', settings.language);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        settings.darkMode ? THEME_META_COLOR[settings.theme] || '#020617' : '#f1f5f9'
      );
    }
  }, [settings.darkMode, settings.theme, settings.language]);

  // Close previous AudioContext on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleUpdateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        saveSettings(next).catch(() => {});
        return next;
      });
    },
    []
  );

  const handleChangeTab = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    kvSet(KV_KEYS.ACTIVE_TAB, tab).catch(() => {});
  }, []);

  const handleChangeVoxText = useCallback((val: string) => {
    setVoxText(val);
    kvSet(KV_KEYS.VOX_DRAFT, val).catch(() => {});
  }, []);

  const handleChangeVoice = useCallback((v: Voice) => {
    setSelectedVoice(v);
    kvSet(KV_KEYS.SELECTED_VOICE_ID, v.id).catch(() => {});
  }, []);

  const handleChangeEmotion = useCallback((e: Emotion) => {
    setSelectedEmotion(e);
    kvSet(KV_KEYS.SELECTED_EMOTION, e).catch(() => {});
  }, []);

  const handleChangeVolumes = useCallback((next: Record<string, number>) => {
    setAtmosVolumes(next);
    kvSet(KV_KEYS.ATMOS_VOLUMES, next).catch(() => {});
  }, []);

  const handleChangeSlots = useCallback(
    (next: ApiSlot[]) => {
      setApiSlots(next);
      saveApiSlots(next)
        .then(() => refreshCounts())
        .catch(() => {});
    },
    [refreshCounts]
  );

  const recordHistory = useCallback(
    async (item: HistoryItem) => {
      await addHistoryItem(item);
      setHistory((prev) => [item, ...prev]);
      refreshCounts();
    },
    [refreshCounts]
  );

  const aiContext = { slots: apiSlots, settings, localModels };

  const handleTTS = async () => {
    triggerHaptic();
    if (!voxText.trim()) {
      notify('warning', t.needText);
      return;
    }
    setIsProcessing(true);
    try {
      let res: { buffer: AudioBuffer; context: AudioContext };
      let providerUsed: HistoryItem['provider'] = 'gemini';
      let modelUsed = 'gemini-2.5-flash-preview-tts';

      const hasGeminiKey =
        apiSlots.some((s) => s.enabled && s.provider === 'gemini' && s.apiKey.trim().length > 0) ||
        Boolean(
          (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
            ?.VITE_GEMINI_API_KEY?.trim()
        );

      if (hasGeminiKey && !settings.offlineMode) {
        try {
          res = await generateTTS(voxText, selectedVoice.id, selectedEmotion, aiContext);
          notify('success', t.generationSaved);
        } catch {
          // Fallback to offline procedural voice synthesizer
          res = await generateOfflineVoiceMaster(voxText, selectedVoice.gender, settings.language);
          providerUsed = 'local';
          modelUsed = 'offline-procedural-preview';
          notify('info', t.audioOfflineNotice);
        }
      } else {
        res = await generateOfflineVoiceMaster(voxText, selectedVoice.gender, settings.language);
        providerUsed = 'local';
        modelUsed = 'offline-procedural-preview';
        notify('info', t.audioOfflineNotice);
      }

      if (audioCtxRef.current && audioCtxRef.current !== res.context && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
      audioCtxRef.current = res.context;
      setAudioResult(res);

      const words = voxText.trim().split(/\s+/).filter(Boolean).length;
      await recordHistory({
        id: `vox-${Date.now()}`,
        timestamp: Date.now(),
        text: voxText.slice(0, 140),
        type: 'vox',
        words,
        durationSec: Math.max(1, Math.round(res.buffer.duration)),
        provider: providerUsed,
        model: modelUsed,
      });
    } catch (err) {
      notify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTranslate = async () => {
    triggerHaptic();
    if (!voxText.trim()) {
      notify('warning', t.needText);
      return;
    }
    setIsProcessing(true);
    const targetLang =
      settings.language === 'es' ? 'Inglés' : settings.language === 'zh' ? 'English' : 'Español';
    try {
      const translated = await translateText(voxText, targetLang, aiContext);
      if (translated) {
        handleChangeVoxText(translated);
        notify('success', t.translate);
      }
    } catch (err) {
      notify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFactCheck = async () => {
    triggerHaptic();
    if (!voxText.trim()) {
      notify('warning', t.needText);
      return;
    }
    setIsProcessing(true);
    try {
      const report = await checkFacts(voxText, aiContext);
      setFactReport(report);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePodGenerate = async () => {
    if (!podTopic.trim()) {
      notify('warning', t.needText);
      return;
    }
    setIsProcessing(true);
    try {
      const enrichedTopic = [
        podTopic.trim(),
        `[Format: ${podFormat}]`,
        podAudience.trim() ? `[Audience: ${podAudience.trim()}]` : '',
        `[Language: ${settings.language}]`,
      ]
        .filter(Boolean)
        .join(' ');
      const res = await generatePodcast(enrichedTopic, podDuration, aiContext);
      setPodScript(res.text || '');
      setPodSources(res.sources || []);
      const words = (res.text || '').trim().split(/\s+/).filter(Boolean).length;
      await recordHistory({
        id: `pod-${Date.now()}`,
        timestamp: Date.now(),
        text: podTopic.slice(0, 140),
        type: 'podcast',
        words,
        durationSec: podDuration * 60,
        provider: res.provider === 'local' ? 'local' : (res.provider as HistoryItem['provider']),
        model: res.model,
      });
      notify('success', t.generationSaved);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClearHistory = async () => {
    await clearHistory();
    setHistory([]);
    refreshCounts();
  };

  const handleAddMemory = async (content: string) => {
    const activeLocal = localModels.find((m) => m.id === settings.activeLocalModel);
    const item: OpenManusMemoryItem = {
      id: `mem-${Date.now()}`,
      timestamp: Date.now(),
      role: 'note',
      content,
      model: activeLocal ? activeLocal.name : 'manual',
      source: activeLocal ? 'local' : 'cloud',
    };
    await addMemoryItem(item);
    setMemory((prev) => [item, ...prev]);
    refreshCounts();
  };

  const handleDeleteMemory = async (id: string) => {
    await deleteMemoryItem(id);
    setMemory((prev) => prev.filter((m) => m.id !== id));
    refreshCounts();
  };

  const handleClearMemory = async () => {
    await clearMemory();
    setMemory([]);
    refreshCounts();
  };

  const handleExportJson = async () => {
    try {
      const payload = await buildBackupPayload();
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jamkai-duvivox-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      notify('success', t.exportSuccess);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : String(err));
    }
  };

  const handleImportJsonFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!validateBackupPayload(parsed)) {
        notify('error', t.importError);
        return;
      }
      await applyBackupPayload(parsed);
      await reloadAllFromDb();
      notify('success', t.importSuccess);
    } catch {
      notify('error', t.importError);
    }
  };

  const handleCreateBackup = async () => {
    const label = `Snapshot ${new Date().toLocaleTimeString()}`;
    const snap = await createRestorePoint(label);
    setBackups((prev) => [snap, ...prev]);
    refreshCounts();
    notify('success', t.backupCreated);
  };

  const handleRestoreBackup = async (id: string) => {
    const ok = await restoreFromPoint(id);
    if (ok) {
      await reloadAllFromDb();
      notify('success', t.restoreSuccess);
    }
  };

  const handleDeleteBackup = async (id: string) => {
    await deleteRestorePoint(id);
    setBackups((prev) => prev.filter((b) => b.id !== id));
    refreshCounts();
  };

  const handleClearCache = async () => {
    await clearAppCache();
    notify('success', t.cacheCleared);
  };

  if (!hydrated) {
    return <SplashScreen onDone={() => {}} />;
  }

  const activeViewport: ViewportMode = settings.viewportMode || 'desktop';
  const isLandscape = Boolean(settings.landscapeMode);

  const viewportDimensions =
    activeViewport === 'mobile'
      ? isLandscape
        ? '740 × 412'
        : '390 × 844'
      : activeViewport === 'tablet'
        ? isLandscape
          ? '1024 × 768'
          : '768 × 1024'
        : '100%';

  const frameClass =
    activeViewport === 'mobile'
      ? isLandscape
        ? 'w-full max-w-[740px] h-[min(412px,calc(100vh-4.25rem))] rounded-[2rem] border border-white/20 shadow-2xl mx-auto transform-gpu'
        : 'w-full max-w-[390px] h-[min(844px,calc(100vh-4.25rem))] rounded-[2.25rem] border border-white/20 shadow-2xl mx-auto transform-gpu'
      : activeViewport === 'tablet'
        ? isLandscape
          ? 'w-full max-w-[1024px] h-[min(768px,calc(100vh-4.25rem))] rounded-[1.75rem] border border-white/20 shadow-2xl mx-auto transform-gpu'
          : 'w-full max-w-[768px] h-[min(1024px,calc(100vh-4.25rem))] rounded-[1.75rem] border border-white/20 shadow-2xl mx-auto transform-gpu'
        : 'w-full h-screen';

  const handleSetViewport = (mode: ViewportMode) => {
    triggerHaptic();
    handleUpdateSettings({
      viewportMode: mode,
      landscapeMode: mode === 'desktop' ? false : settings.landscapeMode,
    });
  };

  return (
    <div
      className={`h-screen w-full flex flex-col items-center ${
        activeViewport === 'desktop' ? 'justify-center' : 'justify-center gap-2 py-2 px-2'
      } overflow-hidden studio-root relative selection:bg-violet-500/30`}
    >
      <AmbientWaveBackdrop />
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}

      {activeViewport !== 'desktop' && (
        <div
          role="toolbar"
          aria-label={t.viewportLabel}
          className="switch-menu-60 z-[80] shrink-0 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-2xl border border-white/15 shadow-lg max-w-full"
        >
          <button
            type="button"
            onClick={() => handleSetViewport('desktop')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl studio-soft text-[11px] font-bold hover:opacity-95 transition-opacity"
            title={t.viewportDesktop}
          >
            <Monitor size={13} />
            <span className="hidden sm:inline">{t.viewportDesktop}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSetViewport('tablet')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
              activeViewport === 'tablet' ? 'studio-accent-bg' : 'studio-soft hover:opacity-95'
            }`}
            title={t.viewportIpad}
          >
            <Tablet size={13} />
            <span className="hidden sm:inline">{t.viewportIpad}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSetViewport('mobile')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
              activeViewport === 'mobile' ? 'studio-accent-bg' : 'studio-soft hover:opacity-95'
            }`}
            title={t.viewportMobile}
          >
            <Smartphone size={13} />
            <span className="hidden sm:inline">{t.viewportMobile}</span>
          </button>

          <span className="px-2 py-0.5 rounded-lg studio-soft text-[10px] font-black tabular-nums tracking-wide studio-muted">
            {viewportDimensions}
          </span>

          <button
            type="button"
            onClick={() => {
              triggerHaptic();
              handleUpdateSettings({ landscapeMode: !settings.landscapeMode });
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
              isLandscape ? 'studio-accent-bg' : 'studio-soft hover:opacity-95'
            }`}
            title={isLandscape ? t.orientationPortrait : t.orientationLandscape}
          >
            <RotateCw size={13} />
            <span className="hidden md:inline">
              {isLandscape ? t.orientationLandscape : t.orientationPortrait}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSetViewport('desktop')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl studio-soft text-[11px] font-bold text-rose-300 hover:opacity-95 transition-opacity"
            title={t.viewportExitDesktop}
          >
            <X size={13} />
            <span className="hidden md:inline">{t.viewportExitDesktop}</span>
          </button>
        </div>
      )}

      <div
        data-viewport={activeViewport}
        data-orientation={isLandscape ? 'landscape' : 'portrait'}
        className={`studio-viewport-frame flex flex-col overflow-hidden relative z-10 transition-all duration-300 ${frameClass}`}
      >
      <TopBar
        t={t}
        darkMode={settings.darkMode}
        theme={settings.theme}
        language={settings.language}
        viewportMode={activeViewport}
        landscapeMode={isLandscape}
        onToggleDarkMode={() => handleUpdateSettings({ darkMode: !settings.darkMode })}
        onChangeTheme={(nextTheme: ThemeId) => handleUpdateSettings({ theme: nextTheme })}
        onChangeLanguage={(lang: Language) => handleUpdateSettings({ language: lang })}
        onChangeViewportMode={(mode: ViewportMode) =>
          handleUpdateSettings({
            viewportMode: mode,
            landscapeMode: mode === 'desktop' ? false : settings.landscapeMode,
          })
        }
        onToggleLandscape={() =>
          handleUpdateSettings({ landscapeMode: !settings.landscapeMode })
        }
        onHaptic={() => triggerHaptic()}
      />

      <div className="flex flex-1 overflow-hidden relative z-10">
        <Sidebar
          current={activeTab}
          onChange={handleChangeTab}
          t={t}
          recordCount={history.length}
          onHaptic={() => triggerHaptic()}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 overflow-y-auto custom-scrollbar relative">
          <div className="absolute top-0 right-0 w-[420px] h-[420px] studio-orb blur-[120px] -z-10 rounded-full pointer-events-none" />

          <HeaderBanner
            visible={settings.showHeaderBanner}
            onToggle={() =>
              handleUpdateSettings({ showHeaderBanner: !settings.showHeaderBanner })
            }
            t={t}
            onHaptic={() => triggerHaptic()}
          />

          {activeTab === AppTab.VOX && (
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 pb-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="glass-panel rounded-[2.5rem] p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl sm:text-2xl font-black">{t.voxTitle}</h2>
                    <div className="flex flex-wrap gap-2">
                      {[t.tagPause, t.tagLaugh, t.tagSigh].map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            triggerHaptic();
                            handleChangeVoxText(`${voxText}${voxText ? ' ' : ''}${tag}`);
                          }}
                          className="px-3 py-1 studio-soft rounded-lg text-[10px] font-bold studio-muted hover:opacity-100 transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={voxText}
                    onChange={(e) => handleChangeVoxText(e.target.value)}
                    placeholder={t.voxPlaceholder}
                    className="w-full h-56 sm:h-64 bg-transparent border-none focus:outline-none text-base sm:text-lg leading-relaxed resize-none font-medium"
                  />
                  <div className="flex flex-wrap justify-between items-center gap-3 pt-5 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={handleTranslate}
                        className="flex items-center gap-2 px-4 py-2 studio-soft rounded-xl text-xs font-bold disabled:opacity-50"
                      >
                        <Languages size={14} />
                        <span>{t.translate}</span>
                      </button>
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={handleFactCheck}
                        className="flex items-center gap-2 px-4 py-2 studio-soft rounded-xl text-xs font-bold disabled:opacity-50"
                      >
                        <ShieldAlert size={14} />
                        <span>{t.factCheck}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={handleTTS}
                      className="px-6 sm:px-8 py-3 studio-accent-bg rounded-2xl font-black text-xs sm:text-sm glow-button disabled:opacity-50 flex items-center gap-2.5"
                    >
                      <Sparkles size={17} />
                      <span>{isProcessing ? t.processing : t.generateMaster}</span>
                    </button>
                  </div>
                </div>

                <AudioPlayer
                  buffer={audioResult?.buffer || null}
                  context={audioResult?.context || null}
                  t={t}
                  onHaptic={() => triggerHaptic()}
                />

                <VoxProToolkit
                  text={voxText}
                  onChangeText={handleChangeVoxText}
                  lang={settings.language}
                  t={t}
                  onNotify={notify}
                  onHaptic={() => triggerHaptic()}
                />
              </div>

              <div className="space-y-6">
                <div className="glass-panel p-6 rounded-3xl">
                  <h3 className="text-xs font-black uppercase tracking-widest studio-muted mb-5">
                    {t.voicesAvailable}
                  </h3>
                  <div className="space-y-2.5">
                    {VOICES.map((v) => {
                      const active = selectedVoice.id === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => {
                            triggerHaptic();
                            handleChangeVoice(v);
                          }}
                          className={`w-full flex items-center gap-3.5 p-3.5 rounded-2xl transition-all border ${
                            active ? 'studio-accent-soft' : 'studio-soft'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-black shrink-0 ${
                              active ? 'studio-accent-bg' : 'bg-slate-800/60 text-white'
                            }`}
                          >
                            {v.name[0]}
                          </div>
                          <div className="text-left min-w-0">
                            <p className="text-sm font-bold truncate">{v.name}</p>
                            <p className="text-[10px] studio-muted font-bold uppercase">
                              {v.lang} · {v.gender === 'M' ? t.voiceMale : t.voiceFemale}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-3xl">
                  <h3 className="text-xs font-black uppercase tracking-widest studio-muted mb-5">
                    {t.emotionLabel}
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {EMOTIONS.map((e) => {
                      const active = selectedEmotion === e;
                      return (
                        <button
                          key={e}
                          type="button"
                          onClick={() => {
                            triggerHaptic();
                            handleChangeEmotion(e);
                          }}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all border ${
                            active ? 'studio-accent-bg border-transparent' : 'studio-soft'
                          }`}
                        >
                          {getEmotionLabel(e)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === AppTab.PODCAST && (
            <PodcastStudio
              topic={podTopic}
              onChangeTopic={setPodTopic}
              duration={podDuration}
              onChangeDuration={setPodDuration}
              format={podFormat}
              onChangeFormat={setPodFormat}
              audience={podAudience}
              onChangeAudience={setPodAudience}
              lang={settings.language}
              script={podScript}
              sources={podSources}
              isProcessing={isProcessing}
              onGenerate={handlePodGenerate}
              onSendToVox={(script) => {
                handleChangeVoxText(script);
                setActiveTab(AppTab.VOX);
              }}
              t={t}
              onNotify={notify}
              onHaptic={() => triggerHaptic()}
            />
          )}

          {activeTab === AppTab.MIXER && (
            <AtmosMixer
              volumes={atmosVolumes}
              onChangeVolumes={handleChangeVolumes}
              t={t}
              onHaptic={() => triggerHaptic()}
            />
          )}

          {activeTab === AppTab.STATS && (
            <Stats
              history={history}
              onClearHistory={handleClearHistory}
              t={t}
              onHaptic={() => triggerHaptic()}
            />
          )}

          {activeTab === AppTab.SETTINGS && (
            <SettingsPanel
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              apiSlots={apiSlots}
              onChangeSlots={handleChangeSlots}
              localModels={localModels}
              onChangeLocalModels={setLocalModels}
              memory={memory}
              onAddMemory={handleAddMemory}
              onDeleteMemory={handleDeleteMemory}
              onClearMemory={handleClearMemory}
              backups={backups}
              storageCounts={storageCounts}
              onExportJson={handleExportJson}
              onImportJsonFile={handleImportJsonFile}
              onCreateBackup={handleCreateBackup}
              onRestoreBackup={handleRestoreBackup}
              onDeleteBackup={handleDeleteBackup}
              onClearCache={handleClearCache}
              onOpenLegal={setLegalModal}
              t={t}
              onNotify={notify}
              onHaptic={triggerHaptic}
            />
          )}
        </main>
      </div>

      {/* Fact Check Dialog */}
      {factReport && (
        <div
          className="fixed inset-0 z-[92] flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl rounded-3xl glass-panel p-6 sm:p-8 space-y-4 max-h-[85vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-black">{t.factCheckTitle}</h3>
              <button
                type="button"
                onClick={() => setFactReport(null)}
                className="p-2 rounded-xl studio-soft"
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed studio-muted">
              {factReport}
            </pre>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setFactReport(null)}
                className="px-5 py-2.5 rounded-xl studio-accent-bg text-xs font-bold"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      <StudioSpecialistChat
        lang={settings.language}
        localModels={localModels}
        activeLocalModelId={settings.activeLocalModel}
        t={t}
        onHaptic={() => triggerHaptic()}
      />
      <LegalModal mode={legalModal} t={t} onClose={() => setLegalModal(null)} />
      <OfflineIndicator t={t} />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </div>
  );
};

export default App;

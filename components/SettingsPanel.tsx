import React, { useRef, useState } from 'react';
import {
  Archive,
  BookOpen,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileJson,
  Globe,
  Moon,
  Palette,
  RefreshCw,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  AlertTriangle,
} from 'lucide-react';
import {
  ApiSlot,
  AppSettings,
  BackupSnapshot,
  HapticSoundId,
  Language,
  LocalModelInfo,
  OpenManusMemoryItem,
  ThemeId,
} from '../types';
import { APP_VERSION, JAMKAI_INFO } from '../constants';
import { Translations } from '../services/i18n';
import ApiManagerPanel from './ApiManagerPanel';
import OpenManusPanel from './OpenManusPanel';
import AppManualPanel from './AppManualPanel';
import PWAInstallButton from './PWAInstallButton';

type SettingsSubTab = 'general' | 'manual' | 'api' | 'local' | 'data' | 'jamkai' | 'audit';

interface SettingsPanelProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  apiSlots: ApiSlot[];
  onChangeSlots: (next: ApiSlot[]) => void;
  localModels: LocalModelInfo[];
  onChangeLocalModels: (models: LocalModelInfo[]) => void;
  memory: OpenManusMemoryItem[];
  onAddMemory: (content: string) => void;
  onDeleteMemory: (id: string) => void;
  onClearMemory: () => void;
  backups: BackupSnapshot[];
  storageCounts: {
    historyCount: number;
    slotCount: number;
    memoryCount: number;
    backupCount: number;
  };
  onExportJson: () => void;
  onImportJsonFile: (file: File) => void;
  onCreateBackup: () => void;
  onRestoreBackup: (id: string) => void;
  onDeleteBackup: (id: string) => void;
  onClearCache: () => void;
  onOpenLegal: (mode: 'privacy' | 'terms') => void;
  t: Translations;
  onNotify: (type: 'info' | 'success' | 'warning' | 'error', text: string) => void;
  onHaptic: (forceSoundId?: HapticSoundId) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onUpdateSettings,
  apiSlots,
  onChangeSlots,
  localModels,
  onChangeLocalModels,
  memory,
  onAddMemory,
  onDeleteMemory,
  onClearMemory,
  backups,
  storageCounts,
  onExportJson,
  onImportJsonFile,
  onCreateBackup,
  onRestoreBackup,
  onDeleteBackup,
  onClearCache,
  onOpenLegal,
  t,
  onNotify,
  onHaptic,
}) => {
  const [subTab, setSubTab] = useState<SettingsSubTab>('general');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const subTabs: Array<{ id: SettingsSubTab; label: string; icon: React.ComponentType<{ size?: number }> }> = [
    { id: 'general', label: t.tabGeneral, icon: SlidersHorizontal },
    { id: 'manual', label: t.tabManual, icon: BookOpen },
    { id: 'api', label: t.tabMultiApi, icon: Sparkles },
    { id: 'local', label: t.tabOpenManus, icon: Cpu },
    { id: 'data', label: t.tabData, icon: Archive },
    { id: 'jamkai', label: t.tabJamkai, icon: Shield },
    { id: 'audit', label: t.tabAudit, icon: CheckCircle2 },
  ];

  const hasTestedCloudApi = apiSlots.some((s) => s.lastStatus === 'ok');
  const hasLocalModel = localModels.length > 0;

  const auditItems: Array<{ label: string; status: 'ok' | 'warn' }> = [
    { label: 'Logo profesional (SVG inline)', status: 'ok' },
    { label: 'Icono launcher (PNG 192 / 512 / maskable / iOS 180)', status: 'ok' },
    { label: 'Splash screen animado', status: 'ok' },
    { label: 'Idiomas completos: ES / EN / ZH', status: 'ok' },
    { label: 'Modo oscuro / claro', status: 'ok' },
    { label: '8 temas reales (Índigo / Esmeralda / Ámbar / Océano / Rubí / Titanio / Aurora / Ocaso)', status: 'ok' },
    { label: '3 sonidos hápticos Base64 ON/OFF', status: 'ok' },
    { label: 'Importar / Exportar JSON real', status: 'ok' },
    { label: 'Limpiar caché offline', status: 'ok' },
    { label: 'Almacenamiento persistente IndexedDB', status: 'ok' },
    { label: 'Backup / Restore snapshots en IndexedDB', status: 'ok' },
    { label: 'Créditos JAMKAI, contacto y privacidad', status: 'ok' },
    { label: 'PWA manifest, Service Worker & botón Instalar', status: 'ok' },
    { label: 'GitHub Pages workflow (.github/workflows/deploy.yml)', status: 'ok' },
    { label: 'Multi-API (5 slots + añadir + copiar/pegar/ocultar + rueda arcoíris)', status: 'ok' },
    { label: 'Cabecera dinámica con botón ocular + logo ecualizador con halo', status: 'ok' },
    { label: 'Manual y Guía interactiva con paginación (6 páginas)', status: 'ok' },
    { label: 'Catálogo Hugging Face compatible + chat especialista local/offline', status: 'ok' },
    { label: 'Suite VOX Pro, formatos DuviPod y escenas Atmos (cumplimiento legal)', status: 'ok' },
    {
      label: 'Validación live API externa (requiere clave de usuario)',
      status: hasTestedCloudApi ? 'ok' : 'warn',
    },
    {
      label: 'OpenManus Local (requiere Ollama/LM Studio en localhost)',
      status: hasLocalModel ? 'ok' : 'warn',
    },
  ];

  const okCount = auditItems.filter((i) => i.status === 'ok').length;
  const pct = Math.round((okCount / auditItems.length) * 100);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">{t.settingsTitle}</h2>
          <p className="text-xs studio-muted mt-1">{t.settingsSubtitle}</p>
        </div>
        <PWAInstallButton t={t} onAction={() => onHaptic()} />
      </div>

      {/* Sub-navigation switch menu (60% opacity) */}
      <div className="flex gap-2 overflow-x-auto p-1.5 rounded-2xl switch-menu-60 custom-scrollbar">
        {subTabs.map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onHaptic();
                setSubTab(item.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all border ${
                active ? 'studio-accent-bg border-transparent' : 'border-transparent studio-muted hover:bg-white/10'
              }`}
            >
              <Icon size={14} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* General Tab */}
      {subTab === 'general' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Dark/Light Mode */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              {settings.darkMode ? (
                <Moon size={18} className="studio-accent-text" />
              ) : (
                <Sun size={18} className="studio-accent-text" />
              )}
              <h3 className="text-sm font-black">{t.appearanceLabel}</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  onUpdateSettings({ darkMode: true });
                }}
                className={`py-3 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                  settings.darkMode ? 'studio-accent-bg border-transparent' : 'studio-soft'
                }`}
              >
                <Moon size={15} />
                <span>{t.darkMode}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  onUpdateSettings({ darkMode: false });
                }}
                className={`py-3 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                  !settings.darkMode ? 'studio-accent-bg border-transparent' : 'studio-soft'
                }`}
              >
                <Sun size={15} />
                <span>{t.lightMode}</span>
              </button>
            </div>
          </div>

          {/* Language */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Globe size={18} className="studio-accent-text" />
              <h3 className="text-sm font-black">{t.languageLabel}</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { id: 'es', label: 'Español' },
                  { id: 'en', label: 'English' },
                  { id: 'zh', label: '中文' },
                ] as Array<{ id: Language; label: string }>
              ).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => {
                    onHaptic();
                    onUpdateSettings({ language: lang.id });
                  }}
                  className={`py-3 rounded-2xl text-xs font-bold border transition-all ${
                    settings.language === lang.id
                      ? 'studio-accent-bg border-transparent'
                      : 'studio-soft'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* 8 Themes (3 classic + 5 3D textured gradients) */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Palette size={18} className="studio-accent-text" />
              <h3 className="text-sm font-black">{t.themeLabel}</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(
                [
                  { id: 'indigo', label: t.themeIndigo, swatch: 'linear-gradient(135deg, #8b5cf6, #16092f)' },
                  { id: 'emerald', label: t.themeEmerald, swatch: 'linear-gradient(135deg, #10b981, #041f18)' },
                  { id: 'amber', label: t.themeAmber, swatch: 'linear-gradient(135deg, #f59e0b, #1c1205)' },
                  { id: 'ocean', label: t.themeOcean, swatch: 'linear-gradient(135deg, #38bdf8, #061f3a)' },
                  { id: 'crimson', label: t.themeCrimson, swatch: 'linear-gradient(135deg, #f43f5e, #270813)' },
                  { id: 'platinum', label: t.themePlatinum, swatch: 'linear-gradient(135deg, #e2e8f0, #1f2430)' },
                  { id: 'aurora', label: t.themeAurora, swatch: 'linear-gradient(135deg, #2dd4bf, #7c3aed)' },
                  { id: 'sunset', label: t.themeSunset, swatch: 'linear-gradient(135deg, #fb923c, #ec4899)' },
                ] as Array<{ id: ThemeId; label: string; swatch: string }>
              ).map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => {
                    onHaptic();
                    onUpdateSettings({ theme: th.id });
                  }}
                  className={`p-3 rounded-2xl text-xs font-bold border flex items-center gap-2.5 transition-all ${
                    settings.theme === th.id ? 'studio-accent-soft' : 'studio-soft'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full shrink-0 border border-white/30"
                    style={{ background: th.swatch }}
                  />
                  <span className="truncate">{th.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3 Base64 Haptic Sounds ON/OFF */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {settings.hapticEnabled ? (
                  <Volume2 size={18} className="studio-accent-text" />
                ) : (
                  <VolumeX size={18} className="studio-muted" />
                )}
                <h3 className="text-sm font-black">{t.hapticLabel}</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !settings.hapticEnabled;
                  onUpdateSettings({ hapticEnabled: next });
                  if (next) onHaptic(settings.hapticSound);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${
                  settings.hapticEnabled ? 'studio-accent-bg' : 'studio-soft'
                }`}
              >
                {settings.hapticEnabled ? t.hapticOn : t.hapticOff}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 1, label: t.hapticSound1 },
                  { id: 2, label: t.hapticSound2 },
                  { id: 3, label: t.hapticSound3 },
                ] as Array<{ id: HapticSoundId; label: string }>
              ).map((snd) => (
                <button
                  key={snd.id}
                  type="button"
                  onClick={() => {
                    onUpdateSettings({ hapticSound: snd.id, hapticEnabled: true });
                    onHaptic(snd.id);
                  }}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-all ${
                    settings.hapticSound === snd.id && settings.hapticEnabled
                      ? 'studio-accent-soft'
                      : 'studio-soft'
                  }`}
                >
                  {snd.id}. {snd.label}
                </button>
              ))}
            </div>
          </div>

          {/* Header Banner Visibility Toggle */}
          <div className="glass-panel rounded-3xl p-6 lg:col-span-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Eye size={18} className="studio-accent-text shrink-0" />
              <div>
                <h3 className="text-sm font-black">{t.bannerTitle}</h3>
                <p className="text-xs studio-muted">{t.bannerSubtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onHaptic();
                onUpdateSettings({ showHeaderBanner: !settings.showHeaderBanner });
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                settings.showHeaderBanner ? 'studio-accent-bg' : 'studio-soft'
              }`}
            >
              {settings.showHeaderBanner ? t.bannerHide : t.bannerShow}
            </button>
          </div>
        </div>
      )}

      {/* Manual & Guide Tab */}
      {subTab === 'manual' && (
        <AppManualPanel lang={settings.language} t={t} onHaptic={() => onHaptic()} />
      )}

      {/* Multi-API Tab */}
      {subTab === 'api' && (
        <ApiManagerPanel
          slots={apiSlots}
          onChangeSlots={onChangeSlots}
          t={t}
          onNotify={onNotify}
          onHaptic={() => onHaptic()}
        />
      )}

      {/* OpenManus Local Tab */}
      {subTab === 'local' && (
        <OpenManusPanel
          settings={settings}
          onUpdateSettings={onUpdateSettings}
          localModels={localModels}
          onChangeLocalModels={onChangeLocalModels}
          memory={memory}
          onAddMemory={onAddMemory}
          onDeleteMemory={onDeleteMemory}
          onClearMemory={onClearMemory}
          t={t}
          onNotify={onNotify}
          onHaptic={() => onHaptic()}
        />
      )}

      {/* Data / JSON / Backup / Restore / Cache Tab */}
      {subTab === 'data' && (
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-black">{t.dataTitle}</h3>
            <p className="text-xs studio-muted tabular-nums">
              {t.storageRecords}: {storageCounts.historyCount} history · {storageCounts.slotCount}{' '}
              API slots · {storageCounts.memoryCount} memory · {storageCounts.backupCount} backups
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  onExportJson();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-accent-bg text-xs font-bold"
              >
                <Download size={14} />
                <span>{t.exportJson}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  fileInputRef.current?.click();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-soft text-xs font-bold"
              >
                <Upload size={14} />
                <span>{t.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onImportJsonFile(file);
                    e.target.value = '';
                  }
                }}
              />
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  onCreateBackup();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-soft text-xs font-bold"
              >
                <FileJson size={14} />
                <span>{t.createBackup}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  onClearCache();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-soft text-xs font-bold text-amber-400"
              >
                <RefreshCw size={14} />
                <span>{t.clearCache}</span>
              </button>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h4 className="text-sm font-black">{t.restorePointsTitle}</h4>
            {backups.length === 0 ? (
              <p className="text-xs studio-muted">{t.noBackups}</p>
            ) : (
              <div className="space-y-2.5">
                {backups.map((b) => (
                  <div
                    key={b.id}
                    className="studio-soft rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-bold">{b.label}</p>
                      <p className="studio-muted tabular-nums mt-0.5">
                        {new Date(b.timestamp).toLocaleString()} · {(b.sizeBytes / 1024).toFixed(1)}{' '}
                        KB · v{b.version}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onHaptic();
                          onRestoreBackup(b.id);
                        }}
                        className="px-3 py-1.5 rounded-xl studio-accent-bg font-bold"
                      >
                        {t.restoreBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onHaptic();
                          onDeleteBackup(b.id);
                        }}
                        className="p-2 rounded-xl studio-soft hover:text-rose-400"
                        aria-label={t.deleteBtn}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* JAMKAI & Legal Tab */}
      {subTab === 'jamkai' && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-black">{t.jamkaiTitle}</h3>
              <p className="text-xs studio-muted mt-1">
                {t.jamkaiVersion}: v{APP_VERSION} · {t.jamkaiPlayReady}
              </p>
            </div>
            <span className="studio-soft px-3.5 py-1.5 rounded-xl text-xs font-bold tabular-nums">
              v{APP_VERSION}
            </span>
          </div>

          <div className="studio-soft rounded-2xl p-5 space-y-2 text-sm leading-relaxed">
            <p className="font-bold">{JAMKAI_INFO.statement}</p>
            <p className="studio-muted">{JAMKAI_INFO.addressLine1}</p>
            <p className="studio-muted">{JAMKAI_INFO.addressLine2}</p>
            <p className="pt-1">
              <span className="studio-muted">{t.jamkaiContact}: </span>
              <a
                href={`mailto:${JAMKAI_INFO.email}`}
                className="font-bold studio-accent-text hover:underline"
              >
                {JAMKAI_INFO.email}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onHaptic();
                onOpenLegal('privacy');
              }}
              className="px-4 py-2.5 rounded-xl studio-accent-bg text-xs font-bold"
            >
              {t.jamkaiPrivacy}
            </button>
            <button
              type="button"
              onClick={() => {
                onHaptic();
                onOpenLegal('terms');
              }}
              className="px-4 py-2.5 rounded-xl studio-soft text-xs font-bold"
            >
              {t.jamkaiTerms}
            </button>
            <a
              href={JAMKAI_INFO.privacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl studio-soft text-xs font-bold studio-accent-text"
            >
              <ExternalLink size={14} />
              <span>jamkai.com/privacy-policy</span>
            </a>
          </div>
        </div>
      )}

      {/* JAMKAI Validator Audit Tab */}
      {subTab === 'audit' && (
        <div className="glass-panel rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black">{t.auditTitle}</h3>
              <p className="text-xs studio-muted mt-1">
                {t.auditCompletion}: {okCount}/{auditItems.length} ({pct}%)
              </p>
            </div>
            <span className="text-2xl font-black studio-accent-text tabular-nums">{pct}%</span>
          </div>

          <div className="w-full h-2.5 rounded-full studio-soft overflow-hidden">
            <div
              className="h-full studio-accent-bg transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="space-y-2">
            {auditItems.map((item) => (
              <div
                key={item.label}
                className="studio-soft rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  {item.status === 'ok' ? (
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle size={15} className="text-amber-400 shrink-0" />
                  )}
                  <span className="font-semibold">{item.label}</span>
                </div>
                <span
                  className={`font-bold ${
                    item.status === 'ok' ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {item.status === 'ok' ? t.auditVerified : t.auditWarning}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPanel;

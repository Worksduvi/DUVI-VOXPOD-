export enum AppTab {
  VOX = 'vox',
  PODCAST = 'podcast',
  MIXER = 'mixer',
  STATS = 'stats',
  SETTINGS = 'settings'
}

export enum Emotion {
  NEUTRAL = 'Neutral',
  HAPPY = 'Alegre',
  WHISPER = 'Susurro',
  PROFESSIONAL = 'Profesional',
  NARRATIVE = 'Narrativo'
}

export type Language = 'es' | 'en' | 'zh';
export type ThemeId =
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'ocean'
  | 'crimson'
  | 'platinum'
  | 'aurora'
  | 'sunset';
export type HapticSoundId = 1 | 2 | 3;
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type ApiProviderId =
  | 'gemini'
  | 'openrouter'
  | 'openai'
  | 'claude'
  | 'xai'
  | 'mammouth'
  | 'deepseek'
  | 'perplexity'
  | 'local'
  | 'unknown';

export interface Voice {
  id: string;
  name: string;
  lang: 'es' | 'en';
  gender: 'M' | 'F';
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  text: string;
  type: 'vox' | 'podcast';
  words: number;
  durationSec: number;
  provider?: ApiProviderId;
  model?: string;
}

export interface ApiSlot {
  id: string;
  order: number;
  label: string;
  provider: ApiProviderId;
  apiKey: string;
  model: string;
  version: string;
  details: string;
  endpoint: string;
  enabled: boolean;
  lastChecked: number | null;
  lastStatus: 'untested' | 'ok' | 'error';
  lastError: string;
  latencyMs: number | null;
}

export interface ApiDetectionResult {
  provider: ApiProviderId;
  model: string;
  version: string;
  details: string;
  endpoint: string;
  availableModels: string[];
  ok: boolean;
  error?: string;
  latencyMs: number;
  httpStatus?: number;
}

export type LocalModelFamily = 'Gemma' | 'Qwen' | 'Llama' | 'Phi' | 'Mistral';

export interface LocalModelInfo {
  id: string;
  name: string;
  family: LocalModelFamily | 'Other';
  source: 'ollama' | 'lmstudio';
  endpoint: string;
  sizeLabel: string;
  available: boolean;
}

export interface LocalBenchmarkResult {
  modelId: string;
  latencyMs: number;
  tokensPerSec: number;
  timestamp: number;
  responsePreview: string;
  ok: boolean;
  error?: string;
}

export interface OpenManusMemoryItem {
  id: string;
  timestamp: number;
  role: 'user' | 'assistant' | 'note';
  content: string;
  model: string;
  source: 'local' | 'cloud';
}

export interface AppSettings {
  darkMode: boolean;
  language: Language;
  theme: ThemeId;
  hapticEnabled: boolean;
  hapticSound: HapticSoundId;
  offlineMode: boolean;
  showHeaderBanner: boolean;
  localEndpointOllama: string;
  localEndpointLmStudio: string;
  activeLocalModel: string;
  viewportMode: ViewportMode;
  landscapeMode: boolean;
}

export interface LocalHfModelCatalogItem {
  id: string;
  name: string;
  family: LocalModelFamily;
  sizeLabel: string;
  minRamGb: number;
  license: string;
  ollamaCmd: string;
  hfRepoId: string;
  hfUrl: string;
  compatibleTasks: Array<'podcast' | 'translate' | 'factCheck' | 'chat'>;
  recommended?: boolean;
  noteKey:
    | 'hfNoteGemma1b'
    | 'hfNoteGemma4b'
    | 'hfNoteQwen15b'
    | 'hfNoteQwen3b'
    | 'hfNoteLlama1b'
    | 'hfNoteLlama3b'
    | 'hfNotePhi4Mini'
    | 'hfNoteMistral7b';
}

export interface SpecialistChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  engine: 'local' | 'offline-guide';
  modelName: string;
}

export type PodcastFormatId = 'solo' | 'interview' | 'brief' | 'deepDive' | 'story';

export interface AtmosPreset {
  id: 'deepFocus' | 'podcastWarmth' | 'midnightWrite' | 'morningFlow' | 'clearMind';
  labelKey:
    | 'presetDeepFocus'
    | 'presetPodcastWarmth'
    | 'presetMidnightWrite'
    | 'presetMorningFlow'
    | 'presetClearMind';
  volumes: Record<'rain' | 'cafe' | 'lofi' | 'forest', number>;
}

export interface BackupSnapshot {
  id: string;
  timestamp: number;
  label: string;
  version: string;
  sizeBytes: number;
  payload: BackupPayload;
}

export interface BackupPayload {
  app: 'DuviVoxProStudio';
  vendor: 'VICO JAMKAI LIMITED';
  version: string;
  exportedAt: number;
  settings: AppSettings;
  history: HistoryItem[];
  apiSlots: ApiSlot[];
  atmosVolumes: Record<string, number>;
  voxDraft: string;
  activeTab: AppTab;
  selectedVoiceId: string;
  selectedEmotion: Emotion;
  memory: OpenManusMemoryItem[];
}

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  text: string;
}
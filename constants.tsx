import {
  Voice,
  Emotion,
  ApiProviderId,
  ApiSlot,
  AppSettings,
  LocalModelFamily,
  LocalHfModelCatalogItem,
  AtmosPreset,
} from './types';

export const APP_VERSION = '2.6.0-stable';

export const JAMKAI_INFO = {
  brand: 'JAMKAI',
  legalName: 'VICO JAMKAI LIMITED',
  statement:
    'JAMKAI is the commercial brand of VICO JAMKAI LIMITED, registered in Hong Kong.',
  addressLine1: 'Unit 2904-05, 29/F, Universal Trade Centre',
  addressLine2: '3 Arbuthnot Road, Central, Hong Kong',
  email: 'contact@jamkai.com',
  privacyUrl: 'https://jamkai.com/privacy-policy',
  termsUrl: 'https://jamkai.com/terms',
};

export const VOICES: Voice[] = [
  { id: 'Kore', name: 'Sofía', lang: 'es', gender: 'F' },
  { id: 'Puck', name: 'Javier', lang: 'es', gender: 'M' },
  { id: 'Charon', name: 'Emma', lang: 'en', gender: 'F' },
  { id: 'Fenrir', name: 'Lucas', lang: 'en', gender: 'M' },
  { id: 'Zephyr', name: 'Oliver', lang: 'en', gender: 'M' },
];

export const EMOTIONS: Emotion[] = [
  Emotion.NEUTRAL,
  Emotion.HAPPY,
  Emotion.WHISPER,
  Emotion.PROFESSIONAL,
  Emotion.NARRATIVE,
];

export interface AmbientSoundDef {
  id: 'rain' | 'cafe' | 'lofi' | 'forest';
  nameKey: 'soundRain' | 'soundCafe' | 'soundLofi' | 'soundForest';
  name: string;
  icon: string;
}

export const AMBIENT_SOUNDS: AmbientSoundDef[] = [
  { id: 'rain', nameKey: 'soundRain', name: 'Lluvia Zen', icon: '🌧️' },
  { id: 'cafe', nameKey: 'soundCafe', name: 'Jazz Café', icon: '☕' },
  { id: 'lofi', nameKey: 'soundLofi', name: 'Lofi Focus', icon: '🎧' },
  { id: 'forest', nameKey: 'soundForest', name: 'Bosque', icon: '🌲' },
];

export const POMODORO_TIMES = [
  { label: 'Foco', value: 25 },
  { label: 'Deep', value: 50 },
  { label: 'Short', value: 5 },
  { label: 'Long', value: 15 },
];

export const LOCAL_MODEL_FAMILIES: LocalModelFamily[] = [
  'Gemma',
  'Qwen',
  'Llama',
  'Phi',
  'Mistral',
];

export const FALLBACK_PRIORITY: ApiProviderId[] = [
  'local',
  'openrouter',
  'gemini',
  'claude',
  'openai',
];

export interface ProviderMeta {
  id: ApiProviderId;
  name: string;
  defaultEndpoint: string;
  defaultModel: string;
  keyHint: string;
  models: string[];
  accent: string;
}

export const PROVIDER_META: Record<ApiProviderId, ProviderMeta> = {
  gemini: {
    id: 'gemini',
    name: 'Gemini AI',
    defaultEndpoint: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-helium',
    keyHint: 'AIza...',
    models: [
      'gemini-helium',
      'gemini-4-hydrogen',
      'gemini-4-neon',
      'gemini-4-argon',
      'gemini-4-carbon',
      'gemini-3.5-flash-lite',
      'gemini-3.8-flash-lite-tts',
      'gemini-2.5-flash-preview-tts',
    ],
    accent: '#4285F4',
  },
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter',
    defaultEndpoint: 'https://openrouter.ai/api/v1',
    defaultModel: 'google/gemini-2.5-flash',
    keyHint: 'sk-or-v1-...',
    models: [
      'google/gemini-2.5-flash',
      'anthropic/claude-sonnet-4',
      'openai/gpt-4o-mini',
      'deepseek/deepseek-chat',
    ],
    accent: '#6366f1',
  },
  openai: {
    id: 'openai',
    name: 'OpenAI',
    defaultEndpoint: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    keyHint: 'sk-...',
    models: ['gpt-4o-mini', 'gpt-4o', 'gpt-4.1-mini', 'o4-mini'],
    accent: '#10a37f',
  },
  claude: {
    id: 'claude',
    name: 'Claude AI',
    defaultEndpoint: 'https://api.anthropic.com/v1',
    defaultModel: 'claude-sonnet-4-20250514',
    keyHint: 'sk-ant-...',
    models: ['claude-sonnet-4-20250514', 'claude-3-5-haiku-latest', 'claude-opus-4-20250514'],
    accent: '#d97706',
  },
  xai: {
    id: 'xai',
    name: 'xAI (Grok)',
    defaultEndpoint: 'https://api.x.ai/v1',
    defaultModel: 'grok-3-mini',
    keyHint: 'xai-...',
    models: ['grok-3-mini', 'grok-3', 'grok-2-latest'],
    accent: '#e2e8f0',
  },
  mammouth: {
    id: 'mammouth',
    name: 'Mammouth AI',
    defaultEndpoint: 'https://api.mammouth.ai/v1',
    defaultModel: 'gpt-4o-mini',
    keyHint: 'sk-...',
    models: ['gpt-4o-mini', 'claude-3-7-sonnet', 'gemini-2.5-flash', 'mistral-large'],
    accent: '#ec4899',
  },
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek',
    defaultEndpoint: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    keyHint: 'sk-...',
    models: ['deepseek-chat', 'deepseek-reasoner'],
    accent: '#06b6d4',
  },
  perplexity: {
    id: 'perplexity',
    name: 'Perplexity',
    defaultEndpoint: 'https://api.perplexity.ai',
    defaultModel: 'sonar',
    keyHint: 'pplx-...',
    models: ['sonar', 'sonar-pro', 'sonar-reasoning'],
    accent: '#14b8a6',
  },
  local: {
    id: 'local',
    name: 'OpenManus Local',
    defaultEndpoint: 'http://localhost:11434',
    defaultModel: 'gemma3',
    keyHint: 'local',
    models: ['gemma3', 'qwen2.5', 'llama3.2', 'phi4', 'mistral'],
    accent: '#22c55e',
  },
  unknown: {
    id: 'unknown',
    name: 'Auto-Detect',
    defaultEndpoint: '',
    defaultModel: '',
    keyHint: 'API Key...',
    models: [],
    accent: '#94a3b8',
  },
};

export const CLOUD_PROVIDER_LIST: ApiProviderId[] = [
  'gemini',
  'openrouter',
  'xai',
  'mammouth',
  'openai',
  'claude',
  'deepseek',
  'perplexity',
];

export const DEFAULT_SETTINGS: AppSettings = {
  darkMode: true,
  language: 'es',
  theme: 'indigo',
  hapticEnabled: true,
  hapticSound: 1,
  offlineMode: false,
  showHeaderBanner: true,
  localEndpointOllama: 'http://localhost:11434',
  localEndpointLmStudio: 'http://localhost:1234',
  activeLocalModel: '',
  viewportMode: 'desktop',
  landscapeMode: false,
};

export const HF_COMPATIBLE_MODELS: LocalHfModelCatalogItem[] = [
  {
    id: 'hf-gemma3-1b',
    name: 'Gemma 3 1B Instruct',
    family: 'Gemma',
    sizeLabel: '~0.8 GB',
    minRamGb: 4,
    license: 'Gemma Terms',
    ollamaCmd: 'ollama pull gemma3:1b',
    hfRepoId: 'google/gemma-3-1b-it',
    hfUrl: 'https://huggingface.co/google/gemma-3-1b-it',
    compatibleTasks: ['chat', 'translate', 'podcast'],
    recommended: true,
    noteKey: 'hfNoteGemma1b',
  },
  {
    id: 'hf-qwen25-15b',
    name: 'Qwen 2.5 1.5B Instruct',
    family: 'Qwen',
    sizeLabel: '~1.0 GB',
    minRamGb: 4,
    license: 'Apache-2.0',
    ollamaCmd: 'ollama pull qwen2.5:1.5b',
    hfRepoId: 'Qwen/Qwen2.5-1.5B-Instruct',
    hfUrl: 'https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct',
    compatibleTasks: ['chat', 'translate', 'podcast', 'factCheck'],
    recommended: true,
    noteKey: 'hfNoteQwen15b',
  },
  {
    id: 'hf-llama32-1b',
    name: 'Llama 3.2 1B Instruct',
    family: 'Llama',
    sizeLabel: '~1.3 GB',
    minRamGb: 4,
    license: 'Llama 3.2 Community',
    ollamaCmd: 'ollama pull llama3.2:1b',
    hfRepoId: 'meta-llama/Llama-3.2-1B-Instruct',
    hfUrl: 'https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct',
    compatibleTasks: ['chat', 'podcast'],
    noteKey: 'hfNoteLlama1b',
  },
  {
    id: 'hf-qwen25-3b',
    name: 'Qwen 2.5 3B Instruct',
    family: 'Qwen',
    sizeLabel: '~1.9 GB',
    minRamGb: 6,
    license: 'Qwen Research',
    ollamaCmd: 'ollama pull qwen2.5:3b',
    hfRepoId: 'Qwen/Qwen2.5-3B-Instruct',
    hfUrl: 'https://huggingface.co/Qwen/Qwen2.5-3B-Instruct',
    compatibleTasks: ['chat', 'translate', 'podcast', 'factCheck'],
    noteKey: 'hfNoteQwen3b',
  },
  {
    id: 'hf-llama32-3b',
    name: 'Llama 3.2 3B Instruct',
    family: 'Llama',
    sizeLabel: '~2.0 GB',
    minRamGb: 6,
    license: 'Llama 3.2 Community',
    ollamaCmd: 'ollama pull llama3.2:3b',
    hfRepoId: 'meta-llama/Llama-3.2-3B-Instruct',
    hfUrl: 'https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct',
    compatibleTasks: ['chat', 'translate', 'podcast', 'factCheck'],
    noteKey: 'hfNoteLlama3b',
  },
  {
    id: 'hf-phi4-mini',
    name: 'Phi-4 Mini Instruct',
    family: 'Phi',
    sizeLabel: '~2.5 GB',
    minRamGb: 6,
    license: 'MIT',
    ollamaCmd: 'ollama pull phi4-mini',
    hfRepoId: 'microsoft/Phi-4-mini-instruct',
    hfUrl: 'https://huggingface.co/microsoft/Phi-4-mini-instruct',
    compatibleTasks: ['chat', 'translate', 'podcast', 'factCheck'],
    recommended: true,
    noteKey: 'hfNotePhi4Mini',
  },
  {
    id: 'hf-gemma3-4b',
    name: 'Gemma 3 4B Instruct',
    family: 'Gemma',
    sizeLabel: '~3.3 GB',
    minRamGb: 8,
    license: 'Gemma Terms',
    ollamaCmd: 'ollama pull gemma3:4b',
    hfRepoId: 'google/gemma-3-4b-it',
    hfUrl: 'https://huggingface.co/google/gemma-3-4b-it',
    compatibleTasks: ['chat', 'translate', 'podcast', 'factCheck'],
    noteKey: 'hfNoteGemma4b',
  },
  {
    id: 'hf-mistral-7b',
    name: 'Mistral 7B Instruct v0.3',
    family: 'Mistral',
    sizeLabel: '~4.1 GB',
    minRamGb: 10,
    license: 'Apache-2.0',
    ollamaCmd: 'ollama pull mistral:7b-instruct',
    hfRepoId: 'mistralai/Mistral-7B-Instruct-v0.3',
    hfUrl: 'https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.3',
    compatibleTasks: ['chat', 'translate', 'podcast', 'factCheck'],
    noteKey: 'hfNoteMistral7b',
  },
];

export const ATMOS_PRESETS: AtmosPreset[] = [
  {
    id: 'deepFocus',
    labelKey: 'presetDeepFocus',
    volumes: { rain: 45, cafe: 10, lofi: 60, forest: 15 },
  },
  {
    id: 'podcastWarmth',
    labelKey: 'presetPodcastWarmth',
    volumes: { rain: 0, cafe: 35, lofi: 20, forest: 0 },
  },
  {
    id: 'midnightWrite',
    labelKey: 'presetMidnightWrite',
    volumes: { rain: 65, cafe: 0, lofi: 40, forest: 20 },
  },
  {
    id: 'morningFlow',
    labelKey: 'presetMorningFlow',
    volumes: { rain: 15, cafe: 45, lofi: 30, forest: 35 },
  },
  {
    id: 'clearMind',
    labelKey: 'presetClearMind',
    volumes: { rain: 30, cafe: 0, lofi: 0, forest: 65 },
  },
];

export function createEmptySlot(order: number, provider: ApiProviderId = 'unknown'): ApiSlot {
  const meta = PROVIDER_META[provider];
  return {
    id: `slot-${order}-${provider}`,
    order,
    label: `API Slot ${order}`,
    provider,
    apiKey: '',
    model: meta.defaultModel,
    version: '',
    details: '',
    endpoint: meta.defaultEndpoint,
    enabled: true,
    lastChecked: null,
    lastStatus: 'untested',
    lastError: '',
    latencyMs: null,
  };
}

export const DEFAULT_API_SLOTS: ApiSlot[] = [
  { ...createEmptySlot(1, 'gemini'), id: 'slot-1', label: 'Slot 1 · Gemini AI' },
  { ...createEmptySlot(2, 'openrouter'), id: 'slot-2', label: 'Slot 2 · OpenRouter' },
  { ...createEmptySlot(3, 'claude'), id: 'slot-3', label: 'Slot 3 · Claude AI' },
  { ...createEmptySlot(4, 'openai'), id: 'slot-4', label: 'Slot 4 · OpenAI' },
  { ...createEmptySlot(5, 'xai'), id: 'slot-5', label: 'Slot 5 · xAI / Multi' },
];
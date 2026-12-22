import { Language } from '../types';

export interface Translations {
  // Brand & TopBar
  appTitle: string;
  studioSubtitle: string;
  focusLabel: string;
  start: string;
  pause: string;
  reset: string;
  offlineBadge: string;
  onlineBadge: string;
  installApp: string;
  installIOS: string;
  iosGuideTitle: string;
  iosGuideStep1: string;
  iosGuideStep2: string;
  installGuideTitle: string;
  installGuideStep1: string;
  installGuideStep2: string;
  installGuideNote: string;
  close: string;

  // Sidebar / Nav
  navVox: string;
  navVoxDesc: string;
  navPodcast: string;
  navPodcastDesc: string;
  navMixer: string;
  navMixerDesc: string;
  navStats: string;
  navStatsDesc: string;
  navSettings: string;
  navSettingsDesc: string;
  sessionsCount: string;

  // VOX Studio
  voxTitle: string;
  voxPlaceholder: string;
  translate: string;
  factCheck: string;
  generateMaster: string;
  processing: string;
  voicesAvailable: string;
  emotionLabel: string;
  voiceMale: string;
  voiceFemale: string;
  masterOutput: string;
  generatedAudio: string;
  downloadWav: string;
  mute: string;
  unmute: string;
  restart: string;
  needText: string;
  factCheckTitle: string;
  tagPause: string;
  tagLaugh: string;
  tagSigh: string;

  // Podcast Studio
  podTopicLabel: string;
  podTopicPlaceholder: string;
  podDurationLabel: string;
  podGenerate: string;
  podResearching: string;
  podSources: string;
  podEmpty: string;
  copyScript: string;
  copied: string;

  // Mixer
  mixerTitle: string;
  mixerSubtitle: string;
  muteAll: string;
  soundRain: string;
  soundCafe: string;
  soundLofi: string;
  soundForest: string;
  ambientOfflineLabel: string;

  // Stats
  statsTotalTime: string;
  statsTotalWords: string;
  statsTotalItems: string;
  statsWeeklyTitle: string;
  statsEmpty: string;
  statsClearHistory: string;
  statsMinutes: string;

  // Settings sections
  settingsTitle: string;
  settingsSubtitle: string;
  tabGeneral: string;
  tabMultiApi: string;
  tabOpenManus: string;
  tabData: string;
  tabJamkai: string;
  tabAudit: string;

  // General settings
  darkMode: string;
  lightMode: string;
  appearanceLabel: string;
  languageLabel: string;
  themeLabel: string;
  themeIndigo: string;
  themeEmerald: string;
  themeAmber: string;
  themeOcean: string;
  themeCrimson: string;
  themePlatinum: string;
  themeAurora: string;
  themeSunset: string;
  hapticLabel: string;
  hapticOn: string;
  hapticOff: string;
  hapticSound1: string;
  hapticSound2: string;
  hapticSound3: string;
  testSound: string;

  // Data / Backup / Restore
  dataTitle: string;
  exportJson: string;
  importJson: string;
  clearCache: string;
  createBackup: string;
  restorePointsTitle: string;
  restoreBtn: string;
  deleteBtn: string;
  noBackups: string;
  backupCreated: string;
  restoreSuccess: string;
  importSuccess: string;
  importError: string;
  cacheCleared: string;
  exportSuccess: string;
  storageRecords: string;

  // Multi-API Manager
  apiTitle: string;
  apiSubtitle: string;
  rainbowButtonTitle: string;
  rainbowButtonIdle: string;
  rainbowButtonScanning: string;
  rainbowKeyPlaceholder: string;
  addSlot: string;
  detectProvider: string;
  testApi: string;
  hideKey: string;
  showKey: string;
  copyKey: string;
  pasteKey: string;
  saveToSlot: string;
  detectedDialogTitle: string;
  detectedProvider: string;
  detectedModel: string;
  detectedVersion: string;
  detectedDetails: string;
  detectedLatency: string;
  detectedTargetSlot: string;
  detectionFailed: string;
  statusOk: string;
  statusError: string;
  statusUntested: string;
  removeSlot: string;
  noKeyEntered: string;
  savedToSlotMsg: string;
  pastedOk: string;
  pasteError: string;

  // OpenManus Local
  localTitle: string;
  localSubtitle: string;
  detectLocalModels: string;
  scanningLocal: string;
  localEndpointOllama: string;
  localEndpointLmStudio: string;
  localFamilies: string;
  localNoModels: string;
  offlineModeLabel: string;
  offlineModeDesc: string;
  benchmarkBtn: string;
  benchmarkRunning: string;
  activeLocalModel: string;
  priorityTitle: string;
  memoryTitle: string;
  memoryPlaceholder: string;
  memoryAdd: string;
  memoryClear: string;
  memoryEmpty: string;
  localPreferredNote: string;

  // JAMKAI & Legal
  jamkaiTitle: string;
  jamkaiContact: string;
  jamkaiPrivacy: string;
  jamkaiTerms: string;
  jamkaiVersion: string;
  jamkaiPlayReady: string;
  openLegal: string;
  privacyTitle: string;
  termsTitle: string;
  privacyBody: string;
  termsBody: string;

  // Audit
  auditTitle: string;
  auditCompletion: string;
  auditVerified: string;
  auditWarning: string;
  auditMissing: string;

  // Offline / Toasts
  offlineBanner: string;
  noApiConfigured: string;
  generationSaved: string;

  // Header Banner & TopBar Controls
  bannerTitle: string;
  bannerSubtitle: string;
  bannerHide: string;
  bannerShow: string;
  pomodoroFocus: string;
  pomodoroDeep: string;
  pomodoroShort: string;
  pomodoroLong: string;
  languageSwitchAria: string;
  darkModeToggleAria: string;
  onlineTooltip: string;
  viewportLabel: string;
  viewportDesktop: string;
  viewportTablet: string;
  viewportMobile: string;
  orientationLandscape: string;
  orientationPortrait: string;

  // Emotion Display Labels
  emotionNeutral: string;
  emotionHappy: string;
  emotionWhisper: string;
  emotionProfessional: string;
  emotionNarrative: string;

  // Settings Manual Tab
  tabManual: string;
  manualTitle: string;
  manualSubtitle: string;
  manualPageLabel: string;
  manualPrev: string;
  manualNext: string;

  // Hugging Face Compatible Local Catalog
  hfCatalogTitle: string;
  hfCatalogSubtitle: string;
  hfTtsNotice: string;
  hfCopyCmd: string;
  hfOpenRepo: string;
  hfMinRam: string;
  hfRecommended: string;
  hfTasksLabel: string;
  hfNoteGemma1b: string;
  hfNoteGemma4b: string;
  hfNoteQwen15b: string;
  hfNoteQwen3b: string;
  hfNoteLlama1b: string;
  hfNoteLlama3b: string;
  hfNotePhi4Mini: string;
  hfNoteMistral7b: string;

  // Local Specialist Chat
  chatOpenBtn: string;
  chatTitle: string;
  chatSubtitle: string;
  chatEngineLocal: string;
  chatEngineOffline: string;
  chatPlaceholder: string;
  chatSend: string;
  chatClear: string;
  chatThinking: string;
  chatQuickPrompt1: string;
  chatQuickPrompt2: string;
  chatQuickPrompt3: string;
  chatQuickPrompt4: string;
  chatWelcome: string;

  // VOX Pro Expansion
  voxToolkitTitle: string;
  voxWords: string;
  voxChars: string;
  voxEstDuration: string;
  voxPaceSlow: string;
  voxPaceNormal: string;
  voxPaceFast: string;
  voxTemplatesTitle: string;
  voxMoreTagsTitle: string;
  tagEmphasis: string;
  tagBreath: string;
  tagSlow: string;
  tagOutro: string;
  voxReplaceFind: string;
  voxReplaceWith: string;
  voxReplaceApply: string;
  voxReplaceDone: string;
  voxExportTxt: string;
  voxClearDraft: string;
  voxPolicyNote: string;

  // Podcast Pro Expansion
  podFormatLabel: string;
  podFormatSolo: string;
  podFormatInterview: string;
  podFormatBrief: string;
  podFormatDeepDive: string;
  podFormatStory: string;
  podAudienceLabel: string;
  podAudiencePlaceholder: string;
  podStartersTitle: string;
  podExportTxt: string;
  podExportMd: string;
  podReadStats: string;

  // Atmos Mixer Pro Expansion
  mixerPresetsTitle: string;
  presetDeepFocus: string;
  presetPodcastWarmth: string;
  presetMidnightWrite: string;
  presetMorningFlow: string;
  presetClearMind: string;
  mixerMasterVolume: string;
  mixerSleepTimer: string;
  mixerTimerOff: string;
  mixerTimerActive: string;
  mixerPolicyNote: string;

  // Extra Useful Studio Tools
  voxVoiceStyleTitle: string;
  voxCleanScript: string;
  voxCleanedMsg: string;
  voxSentences: string;
  voxAvgWords: string;
  voxLongSentenceTip: string;
  podShowNotesBtn: string;
  podShowNotesTitle: string;
  podShowNotesCopied: string;
  statsBreakdownTitle: string;
  statsVoxCount: string;
  statsPodCount: string;
  statsExportCsv: string;
  voxTeleprompterBtn: string;
  voxTeleprompterTitle: string;
  voxTeleprompterMirror: string;
  voxTeleprompterSpeed: string;
  voxTeleprompterSize: string;
  voxExportSrt: string;
  voxCopyClean: string;
  voxCopiedClean: string;
  voxSrtExported: string;
  voxPackAll: string;
  voxPackClassic: string;
  voxPackNew: string;
  voxPackNewBadge: string;
  viewportExitDesktop: string;
  viewportIpad: string;
  podSendToVox: string;
  podSentToVoxMsg: string;
  audioSeekAria: string;
  audioOfflineNotice: string;
}

const es: Translations = {
  appTitle: 'DUVI VOXPOD',
  studioSubtitle: 'JAMKAI STUDIO',
  focusLabel: 'Foco',
  start: 'Iniciar',
  pause: 'Pausar',
  reset: 'Reiniciar',
  offlineBadge: 'Offline',
  onlineBadge: 'Online',
  installApp: 'Instalar App',
  installIOS: 'Instalar en iOS',
  iosGuideTitle: 'Instalar en iPhone / iPad',
  iosGuideStep1: 'Pulsa el botón Compartir en Safari.',
  iosGuideStep2: 'Selecciona "Añadir a pantalla de inicio".',
  installGuideTitle: 'Instalar App',
  installGuideStep1: 'Abre el menú del navegador (⋮ o iconos de la barra de direcciones).',
  installGuideStep2: 'Selecciona "Instalar app" o "Añadir a pantalla de inicio".',
  installGuideNote: 'En navegadores compatibles fuera de vista previa, este botón abrirá el diálogo de instalación directa.',
  close: 'Cerrar',

  navVox: 'VOX STUDIO',
  navVoxDesc: 'Generación de Voz',
  navPodcast: 'DUVIPOD PRO',
  navPodcastDesc: 'Podcast AI',
  navMixer: 'ATMOS MIXER',
  navMixerDesc: 'Ambiente Offline',
  navStats: 'ANALYTICS',
  navStatsDesc: 'Rendimiento Real',
  navSettings: 'AJUSTES',
  navSettingsDesc: 'IA, Datos & JAMKAI',
  sessionsCount: 'Registros',

  voxTitle: 'VOX EDITOR',
  voxPlaceholder: 'Escribe el guión para tu voz IA...',
  translate: 'Traducir',
  factCheck: 'Fact Check',
  generateMaster: 'GENERAR MASTER',
  processing: 'PROCESANDO...',
  voicesAvailable: 'Voces Disponibles',
  emotionLabel: 'Emoción',
  voiceMale: 'Masculina',
  voiceFemale: 'Femenina',
  masterOutput: 'Master Output',
  generatedAudio: 'Audio Generado DuviVox',
  downloadWav: 'Descargar WAV',
  mute: 'Silenciar',
  unmute: 'Activar sonido',
  restart: 'Reiniciar audio',
  needText: 'Introduce un texto primero.',
  factCheckTitle: 'Verificación de hechos',
  tagPause: '[Pausa]',
  tagLaugh: '[Risa]',
  tagSigh: '[Suspiro]',

  podTopicLabel: 'Tema del Podcast',
  podTopicPlaceholder: 'Ej: Futuro de la computación cuántica',
  podDurationLabel: 'Duración Est.',
  podGenerate: 'GENERAR GUIÓN MAESTRO',
  podResearching: 'INVESTIGANDO...',
  podSources: 'Fuentes Verificadas',
  podEmpty: 'Configura el episodio para generar el guión.',
  copyScript: 'Copiar guión',
  copied: 'Copiado',

  mixerTitle: 'ATMOS MIXER',
  mixerSubtitle: 'Entorno sonoro sintetizado localmente (100% offline).',
  muteAll: 'Silenciar Todo',
  soundRain: 'Lluvia Zen',
  soundCafe: 'Jazz Café',
  soundLofi: 'Lofi Focus',
  soundForest: 'Bosque',
  ambientOfflineLabel: 'Síntesis Web Audio Offline',

  statsTotalTime: 'Tiempo Estimado',
  statsTotalWords: 'Palabras Totales',
  statsTotalItems: 'Generaciones',
  statsWeeklyTitle: 'Actividad Semanal (IndexedDB)',
  statsEmpty: 'Aún no hay registros. Genera voz o podcast para ver métricas reales.',
  statsClearHistory: 'Limpiar Historial',
  statsMinutes: 'min',

  settingsTitle: 'Centro de Ajustes & IA',
  settingsSubtitle: 'Persistencia IndexedDB, Multi-API, OpenManus Local y PWA.',
  tabGeneral: 'General',
  tabMultiApi: 'Multi-API',
  tabOpenManus: 'OpenManus Local',
  tabData: 'Datos & Backup',
  tabJamkai: 'JAMKAI & Legal',
  tabAudit: 'Validador',

  darkMode: 'Modo Oscuro',
  lightMode: 'Modo Claro',
  appearanceLabel: 'Apariencia',
  languageLabel: 'Idioma',
  themeLabel: 'Temas (8)',
  themeIndigo: 'Índigo Cosmos',
  themeEmerald: 'Esmeralda Studio',
  themeAmber: 'Ámbar Vinilo',
  themeOcean: 'Océano 3D',
  themeCrimson: 'Rubí Carbón 3D',
  themePlatinum: 'Titanio Aura 3D',
  themeAurora: 'Aurora Neón 3D',
  themeSunset: 'Ocaso Solar 3D',
  hapticLabel: 'Sonidos Hápticos (Base64)',
  hapticOn: 'Activado',
  hapticOff: 'Silenciado',
  hapticSound1: 'Seda Suave',
  hapticSound2: 'Pulso Cristal',
  hapticSound3: 'Madera Velvet',
  testSound: 'Probar',

  dataTitle: 'Almacenamiento Persistente (IndexedDB)',
  exportJson: 'Exportar JSON',
  importJson: 'Importar JSON',
  clearCache: 'Limpiar Caché',
  createBackup: 'Crear Backup',
  restorePointsTitle: 'Puntos de Restauración',
  restoreBtn: 'Restaurar',
  deleteBtn: 'Eliminar',
  noBackups: 'No hay backups guardados todavía.',
  backupCreated: 'Backup guardado en IndexedDB.',
  restoreSuccess: 'Estado restaurado correctamente.',
  importSuccess: 'JSON importado y guardado en IndexedDB.',
  importError: 'Archivo JSON inválido o incompatible.',
  cacheCleared: 'Caché offline limpiada correctamente.',
  exportSuccess: 'Archivo JSON exportado.',
  storageRecords: 'Registros en IndexedDB',

  apiTitle: 'Gestor Multi-API',
  apiSubtitle: 'Soporta Gemini AI (Helium / Hydrogen / futuras), OpenRouter, xAI, Mammouth AI, OpenAI, Claude AI, DeepSeek y Perplexity.',
  rainbowButtonTitle: 'Detección Inteligente Multi-API',
  rainbowButtonIdle: 'DETECTAR API, MODELO Y VERSIÓN',
  rainbowButtonScanning: 'ANALIZANDO CLAVE...',
  rainbowKeyPlaceholder: 'Pega aquí cualquier API Key para detectar proveedor, modelo y versión...',
  addSlot: 'Añadir Slot',
  detectProvider: 'Detectar',
  testApi: 'Probar API',
  hideKey: 'Ocultar',
  showKey: 'Mostrar',
  copyKey: 'Copiar',
  pasteKey: 'Pegar',
  saveToSlot: 'Guardar en Slot',
  detectedDialogTitle: 'Resultado de Detección API',
  detectedProvider: 'Proveedor',
  detectedModel: 'Modelo',
  detectedVersion: 'Versión',
  detectedDetails: 'Detalles',
  detectedLatency: 'Latencia',
  detectedTargetSlot: 'Celda destino',
  detectionFailed: 'La validación real falló. Revisa la clave, CORS o conexión.',
  statusOk: 'Verificada',
  statusError: 'Error',
  statusUntested: 'Sin probar',
  removeSlot: 'Quitar',
  noKeyEntered: 'Introduce o pega una clave API.',
  savedToSlotMsg: 'API guardada en orden en su slot.',
  pastedOk: 'Clave pegada desde el portapapeles.',
  pasteError: 'No se pudo leer el portapapeles.',

  localTitle: 'Módulo OpenManus Local',
  localSubtitle: 'Detección local real (Ollama / LM Studio) con memoria persistente y modo offline.',
  detectLocalModels: 'Detectar Modelos Locales',
  scanningLocal: 'Escaneando localhost...',
  localEndpointOllama: 'Endpoint Ollama',
  localEndpointLmStudio: 'Endpoint LM Studio',
  localFamilies: 'Familias soportadas',
  localNoModels: 'No se detectaron servidores locales activos en localhost (11434 / 1234).',
  offlineModeLabel: 'Modo Offline Estricto',
  offlineModeDesc: 'Prioriza únicamente modelos locales y bloquea llamadas externas.',
  benchmarkBtn: 'Benchmark Básico',
  benchmarkRunning: 'Midiendo...',
  activeLocalModel: 'Modelo Local Activo',
  priorityTitle: 'Prioridad de Fallback Automático',
  memoryTitle: 'Memoria Persistente Local',
  memoryPlaceholder: 'Añade una nota o contexto persistente...',
  memoryAdd: 'Guardar memoria',
  memoryClear: 'Vaciar memoria',
  memoryEmpty: 'Memoria vacía.',
  localPreferredNote: 'Si el modelo local responde correctamente, NO se utilizan APIs externas.',

  jamkaiTitle: 'Créditos JAMKAI',
  jamkaiContact: 'Contacto',
  jamkaiPrivacy: 'Política de Privacidad',
  jamkaiTerms: 'Términos de Servicio',
  jamkaiVersion: 'Versión Estable',
  jamkaiPlayReady: 'Play Store & PWA Ready',
  openLegal: 'Ver documento',
  privacyTitle: 'Política de Privacidad',
  termsTitle: 'Términos y Condiciones',
  privacyBody: 'DuviVox & DuviPod Pro Studio almacena tus ajustes, historial, copias de seguridad y claves API exclusivamente en tu dispositivo mediante IndexedDB local. Ninguna clave se envía a servidores de JAMKAI. Al probar o invocar un proveedor externo (Gemini, OpenRouter, OpenAI, Claude, xAI, Mammouth, DeepSeek, Perplexity), las solicitudes se envían directamente al proveedor elegido bajo su propia política de privacidad.',
  termsBody: 'Esta aplicación se distribuye bajo la marca comercial JAMKAI (VICO JAMKAI LIMITED, Hong Kong). El usuario es responsable del uso legal de los contenidos de audio y texto generados y de proteger sus claves API personales.',

  auditTitle: 'Validador JAMKAI — Auditoría Real',
  auditCompletion: 'Completitud verificada',
  auditVerified: 'IMPLEMENTADO Y VERIFICADO',
  auditWarning: 'IMPLEMENTADO SIN PRUEBAS EXTERNAS',
  auditMissing: 'NO IMPLEMENTADO',

  offlineBanner: 'Modo Offline — Usando recursos locales en caché e IndexedDB.',
  noApiConfigured: 'Configura una API en Ajustes > Multi-API o activa OpenManus Local.',
  generationSaved: 'Guardado en historial IndexedDB.',

  bannerTitle: 'Acústica Neural & Estudio Creativo',
  bannerSubtitle: 'Síntesis de voz, guiones inteligentes y mezcla ambiental offline con total privacidad.',
  bannerHide: 'Ocultar cabecera',
  bannerShow: 'Mostrar cabecera',
  pomodoroFocus: 'Foco',
  pomodoroDeep: 'Deep',
  pomodoroShort: 'Corto',
  pomodoroLong: 'Largo',
  languageSwitchAria: 'Cambiar idioma',
  darkModeToggleAria: 'Cambiar modo oscuro o claro',
  onlineTooltip: 'Conectado · Persistencia local activa',
  viewportLabel: 'Vista',
  viewportDesktop: 'Escritorio',
  viewportTablet: 'Tablet',
  viewportMobile: 'Móvil',
  orientationLandscape: 'Horizontal',
  orientationPortrait: 'Vertical',

  emotionNeutral: 'Neutral',
  emotionHappy: 'Alegre',
  emotionWhisper: 'Susurro',
  emotionProfessional: 'Profesional',
  emotionNarrative: 'Narrativo',

  tabManual: 'Manual y Guía',
  manualTitle: 'Manual y Guía de Uso',
  manualSubtitle: 'Documentación interactiva paginada sobre funciones, flujos creativos y cumplimiento.',
  manualPageLabel: 'Página',
  manualPrev: 'Anterior',
  manualNext: 'Siguiente',

  hfCatalogTitle: 'Modelos Ligeros Compatibles (Hugging Face / Ollama)',
  hfCatalogSubtitle: 'Descarga bajo demanda para Ollama o LM Studio. Solo modelos de texto compatibles con las funciones reales de esta app.',
  hfTtsNotice: 'Aviso técnico: No se incluyen modelos TTS neuronales locales embebidos en el navegador para evitar descargas pesadas y errores offline. La síntesis TTS usa Gemini TTS y estos modelos locales impulsan Podcast AI, traducción, verificación y el chat especialista.',
  hfCopyCmd: 'Copiar comando',
  hfOpenRepo: 'Hugging Face',
  hfMinRam: 'RAM mín.',
  hfRecommended: 'Recomendado',
  hfTasksLabel: 'Compatible con',
  hfNoteGemma1b: 'Ultraligero y rápido para chat especialista, traducción y borradores cortos.',
  hfNoteGemma4b: 'Equilibrio excelente para guiones de podcast y resúmenes multilingües.',
  hfNoteQwen15b: 'Destaca en español, inglés y chino con licencia permisiva Apache-2.0.',
  hfNoteQwen3b: 'Gran fluidez narrativa multilingüe para guiones y fact-check asistido.',
  hfNoteLlama1b: 'Arranque veloz en equipos modestos para lluvia de ideas y chat guía.',
  hfNoteLlama3b: 'Sólido en estructura de episodios, traducción y notas técnicas.',
  hfNotePhi4Mini: 'Licencia MIT; sobresale en razonamiento compacto y verificación de guiones.',
  hfNoteMistral7b: 'Calidad editorial avanzada si dispones de al menos 10 GB de RAM libre.',

  chatOpenBtn: 'Especialista',
  chatTitle: 'Asistente Especialista DuviVox',
  chatSubtitle: 'Domina cada módulo, flujo creativo y política de cumplimiento.',
  chatEngineLocal: 'Modelo local activo',
  chatEngineOffline: 'Base de conocimiento offline',
  chatPlaceholder: 'Pregunta cómo crear podcasts, voces, usar modelos locales...',
  chatSend: 'Enviar',
  chatClear: 'Limpiar chat',
  chatThinking: 'Analizando...',
  chatQuickPrompt1: '¿Qué puedo crear con esta app?',
  chatQuickPrompt2: '¿Qué modelo local me recomiendas?',
  chatQuickPrompt3: '¿Cómo lograr una locución natural?',
  chatQuickPrompt4: 'Políticas de Google y copyright',
  chatWelcome: 'Hola, soy el especialista de DuviVox & DuviPod Pro Studio. Pregúntame sobre cualquier función, flujos profesionales de audio, modelos locales compatibles o cumplimiento de políticas.',

  voxToolkitTitle: 'Suite de Producción VOX',
  voxWords: 'Palabras',
  voxChars: 'Caracteres',
  voxEstDuration: 'Duración est.',
  voxPaceSlow: 'Pausado (130 ppm)',
  voxPaceNormal: 'Natural (155 ppm)',
  voxPaceFast: 'Dinámico (180 ppm)',
  voxTemplatesTitle: 'Plantillas originales libres de copyright',
  voxMoreTagsTitle: 'Marcadores de dirección vocal',
  tagEmphasis: '[Énfasis]',
  tagBreath: '[Respiro]',
  tagSlow: '[Lento]',
  tagOutro: '[Cierre]',
  voxReplaceFind: 'Buscar término o sigla...',
  voxReplaceWith: 'Reemplazar por pronunciación...',
  voxReplaceApply: 'Aplicar',
  voxReplaceDone: 'Reemplazos aplicados.',
  voxExportTxt: 'Exportar .TXT',
  voxClearDraft: 'Limpiar',
  voxPolicyNote: 'Cumplimiento: usa guiones propios o autorizados, no suplantes identidades reales sin consentimiento e indica el uso de voz sintética según las políticas de Google y plataformas destino.',

  podFormatLabel: 'Formato del episodio',
  podFormatSolo: 'Monólogo experto',
  podFormatInterview: 'Entrevista (2 voces)',
  podFormatBrief: 'Resumen ejecutivo',
  podFormatDeepDive: 'Análisis profundo',
  podFormatStory: 'Narrativa documental',
  podAudienceLabel: 'Audiencia objetivo',
  podAudiencePlaceholder: 'Ej: creadores, estudiantes, equipos de producto',
  podStartersTitle: 'Ideas originales de episodio',
  podExportTxt: 'Exportar .TXT',
  podExportMd: 'Exportar .MD',
  podReadStats: 'Lectura est.',

  mixerPresetsTitle: 'Escenas sonoras profesionales',
  presetDeepFocus: 'Foco profundo',
  presetPodcastWarmth: 'Calidez Podcast',
  presetMidnightWrite: 'Escritura nocturna',
  presetMorningFlow: 'Mañana activa',
  presetClearMind: 'Mente despejada',
  mixerMasterVolume: 'Volumen maestro',
  mixerSleepTimer: 'Temporizador de apagado',
  mixerTimerOff: 'Desactivado',
  mixerTimerActive: 'Apagado en',
  mixerPolicyNote: '100% síntesis procedural Web Audio en tu dispositivo. Cero samples externos ni material con copyright de terceros.',

  voxVoiceStyleTitle: 'Estilos rápidos de ritmo',
  voxCleanScript: 'Limpiar formato',
  voxCleanedMsg: 'Guión normalizado y limpio.',
  voxSentences: 'Frases',
  voxAvgWords: 'Prom./frase',
  voxLongSentenceTip: 'Sugerencia: divide frases de +32 palabras para una respiración natural.',
  podShowNotesBtn: 'Generar Show Notes',
  podShowNotesTitle: 'Show Notes y Capítulos',
  podShowNotesCopied: 'Show Notes copiados al portapapeles.',
  statsBreakdownTitle: 'Distribución Real (IndexedDB)',
  statsVoxCount: 'Sesiones VOX',
  statsPodCount: 'Guiones Podcast',
  statsExportCsv: 'Exportar CSV',
  voxTeleprompterBtn: 'Teleprompter',
  voxTeleprompterTitle: 'Teleprompter en Vivo',
  voxTeleprompterMirror: 'Espejo',
  voxTeleprompterSpeed: 'Velocidad',
  voxTeleprompterSize: 'Tamaño',
  voxExportSrt: 'Exportar .SRT',
  voxCopyClean: 'Copiar limpio',
  voxCopiedClean: 'Texto sin etiquetas copiado.',
  voxSrtExported: 'Subtítulos .SRT descargados.',
  voxPackAll: 'Todos',
  voxPackClassic: 'Clásico',
  voxPackNew: 'Pack Nuevo',
  voxPackNewBadge: 'NUEVO',
  viewportExitDesktop: 'Volver a Escritorio',
  viewportIpad: 'iPad / Tablet',
  podSendToVox: 'Enviar a VOX Studio',
  podSentToVoxMsg: 'Guión cargado en VOX Studio listo para masterizar.',
  audioSeekAria: 'Barra de reproducción interactiva',
  audioOfflineNotice: 'Audio generado con motor de voz Offline (añade clave Gemini para neural).',
};

const en: Translations = {
  appTitle: 'DUVI VOXPOD',
  studioSubtitle: 'JAMKAI STUDIO',
  focusLabel: 'Focus',
  start: 'Start',
  pause: 'Pause',
  reset: 'Reset',
  offlineBadge: 'Offline',
  onlineBadge: 'Online',
  installApp: 'Install App',
  installIOS: 'Install on iOS',
  iosGuideTitle: 'Install on iPhone / iPad',
  iosGuideStep1: 'Tap the Share button in Safari.',
  iosGuideStep2: 'Scroll down and tap "Add to Home Screen".',
  installGuideTitle: 'Install App',
  installGuideStep1: 'Open your browser menu (⋮ or address bar install icon).',
  installGuideStep2: 'Select "Install app" or "Add to Home Screen".',
  installGuideNote: 'On supported browsers outside preview mode, this button launches the native install prompt directly.',
  close: 'Close',

  navVox: 'VOX STUDIO',
  navVoxDesc: 'Voice Generation',
  navPodcast: 'DUVIPOD PRO',
  navPodcastDesc: 'AI Podcast',
  navMixer: 'ATMOS MIXER',
  navMixerDesc: 'Offline Ambience',
  navStats: 'ANALYTICS',
  navStatsDesc: 'Real Usage Data',
  navSettings: 'SETTINGS',
  navSettingsDesc: 'AI, Data & JAMKAI',
  sessionsCount: 'Records',

  voxTitle: 'VOX EDITOR',
  voxPlaceholder: 'Write the script for your AI voice...',
  translate: 'Translate',
  factCheck: 'Fact Check',
  generateMaster: 'GENERATE MASTER',
  processing: 'PROCESSING...',
  voicesAvailable: 'Available Voices',
  emotionLabel: 'Emotion',
  voiceMale: 'Male',
  voiceFemale: 'Female',
  masterOutput: 'Master Output',
  generatedAudio: 'DuviVox Generated Audio',
  downloadWav: 'Download WAV',
  mute: 'Mute',
  unmute: 'Unmute',
  restart: 'Restart audio',
  needText: 'Enter some text first.',
  factCheckTitle: 'Fact Check Report',
  tagPause: '[Pause]',
  tagLaugh: '[Laugh]',
  tagSigh: '[Sigh]',

  podTopicLabel: 'Podcast Topic',
  podTopicPlaceholder: 'Ex: Future of quantum computing',
  podDurationLabel: 'Est. Duration',
  podGenerate: 'GENERATE MASTER SCRIPT',
  podResearching: 'RESEARCHING...',
  podSources: 'Verified Sources',
  podEmpty: 'Configure your episode to generate a script.',
  copyScript: 'Copy script',
  copied: 'Copied',

  mixerTitle: 'ATMOS MIXER',
  mixerSubtitle: 'Locally synthesized soundscape (100% offline).',
  muteAll: 'Mute All',
  soundRain: 'Zen Rain',
  soundCafe: 'Jazz Café',
  soundLofi: 'Lofi Focus',
  soundForest: 'Forest',
  ambientOfflineLabel: 'Offline Web Audio Synthesis',

  statsTotalTime: 'Estimated Time',
  statsTotalWords: 'Total Words',
  statsTotalItems: 'Generations',
  statsWeeklyTitle: 'Weekly Activity (IndexedDB)',
  statsEmpty: 'No records yet. Generate voice or podcast content to view real metrics.',
  statsClearHistory: 'Clear History',
  statsMinutes: 'min',

  settingsTitle: 'Settings & AI Center',
  settingsSubtitle: 'IndexedDB persistence, Multi-API, OpenManus Local & PWA.',
  tabGeneral: 'General',
  tabMultiApi: 'Multi-API',
  tabOpenManus: 'OpenManus Local',
  tabData: 'Data & Backup',
  tabJamkai: 'JAMKAI & Legal',
  tabAudit: 'Validator',

  darkMode: 'Dark Mode',
  lightMode: 'Light Mode',
  appearanceLabel: 'Appearance',
  languageLabel: 'Language',
  themeLabel: 'Themes (8)',
  themeIndigo: 'Indigo Cosmos',
  themeEmerald: 'Emerald Studio',
  themeAmber: 'Amber Vinyl',
  themeOcean: 'Abyssal Ocean 3D',
  themeCrimson: 'Carbon Ruby 3D',
  themePlatinum: 'Titanium Aura 3D',
  themeAurora: 'Neon Aurora 3D',
  themeSunset: 'Solar Sunset 3D',
  hapticLabel: 'Haptic Sounds (Base64)',
  hapticOn: 'On',
  hapticOff: 'Muted',
  hapticSound1: 'Soft Silk',
  hapticSound2: 'Crystal Pulse',
  hapticSound3: 'Velvet Wood',
  testSound: 'Preview',

  dataTitle: 'Persistent Storage (IndexedDB)',
  exportJson: 'Export JSON',
  importJson: 'Import JSON',
  clearCache: 'Clear Cache',
  createBackup: 'Create Backup',
  restorePointsTitle: 'Restore Points',
  restoreBtn: 'Restore',
  deleteBtn: 'Delete',
  noBackups: 'No backups saved yet.',
  backupCreated: 'Backup saved to IndexedDB.',
  restoreSuccess: 'State restored successfully.',
  importSuccess: 'JSON imported and saved to IndexedDB.',
  importError: 'Invalid or incompatible JSON file.',
  cacheCleared: 'Offline cache cleared successfully.',
  exportSuccess: 'JSON file exported.',
  storageRecords: 'IndexedDB Records',

  apiTitle: 'Multi-API Manager',
  apiSubtitle: 'Supports Gemini AI (Helium / Hydrogen / future), OpenRouter, xAI, Mammouth AI, OpenAI, Claude AI, DeepSeek & Perplexity.',
  rainbowButtonTitle: 'Smart Multi-API Detection',
  rainbowButtonIdle: 'DETECT API, MODEL & VERSION',
  rainbowButtonScanning: 'ANALYZING KEY...',
  rainbowKeyPlaceholder: 'Paste any API key to detect provider, model and version...',
  addSlot: 'Add Slot',
  detectProvider: 'Detect',
  testApi: 'Test API',
  hideKey: 'Hide',
  showKey: 'Show',
  copyKey: 'Copy',
  pasteKey: 'Paste',
  saveToSlot: 'Save to Slot',
  detectedDialogTitle: 'API Detection Result',
  detectedProvider: 'Provider',
  detectedModel: 'Model',
  detectedVersion: 'Version',
  detectedDetails: 'Details',
  detectedLatency: 'Latency',
  detectedTargetSlot: 'Target Slot',
  detectionFailed: 'Real validation failed. Check key, CORS or network.',
  statusOk: 'Verified',
  statusError: 'Error',
  statusUntested: 'Untested',
  removeSlot: 'Remove',
  noKeyEntered: 'Enter or paste an API key.',
  savedToSlotMsg: 'API saved in order in its slot.',
  pastedOk: 'Key pasted from clipboard.',
  pasteError: 'Could not read clipboard.',

  localTitle: 'OpenManus Local Module',
  localSubtitle: 'Real local detection (Ollama / LM Studio) with persistent memory and offline mode.',
  detectLocalModels: 'Detect Local Models',
  scanningLocal: 'Scanning localhost...',
  localEndpointOllama: 'Ollama Endpoint',
  localEndpointLmStudio: 'LM Studio Endpoint',
  localFamilies: 'Supported families',
  localNoModels: 'No active local servers detected on localhost (11434 / 1234).',
  offlineModeLabel: 'Strict Offline Mode',
  offlineModeDesc: 'Prioritizes local models only and blocks external API calls.',
  benchmarkBtn: 'Run Benchmark',
  benchmarkRunning: 'Measuring...',
  activeLocalModel: 'Active Local Model',
  priorityTitle: 'Automatic Fallback Priority',
  memoryTitle: 'Persistent Local Memory',
  memoryPlaceholder: 'Add a persistent note or context...',
  memoryAdd: 'Save memory',
  memoryClear: 'Clear memory',
  memoryEmpty: 'Memory is empty.',
  localPreferredNote: 'If the local model responds successfully, external APIs are NOT used.',

  jamkaiTitle: 'JAMKAI Credits',
  jamkaiContact: 'Contact',
  jamkaiPrivacy: 'Privacy Policy',
  jamkaiTerms: 'Terms of Service',
  jamkaiVersion: 'Stable Version',
  jamkaiPlayReady: 'Play Store & PWA Ready',
  openLegal: 'View document',
  privacyTitle: 'Privacy Policy',
  termsTitle: 'Terms & Conditions',
  privacyBody: 'DuviVox & DuviPod Pro Studio stores your settings, history, backups, and API keys exclusively on your device via local IndexedDB. No keys are sent to JAMKAI servers. Requests go directly to the external AI provider you configure under that provider’s own privacy policy.',
  termsBody: 'This application is distributed under the JAMKAI commercial brand (VICO JAMKAI LIMITED, Hong Kong). You are responsible for lawful use of generated content and protecting your personal API keys.',

  auditTitle: 'JAMKAI Validator — Real Audit',
  auditCompletion: 'Verified completion',
  auditVerified: 'IMPLEMENTED & VERIFIED',
  auditWarning: 'IMPLEMENTED WITHOUT EXTERNAL TEST',
  auditMissing: 'NOT IMPLEMENTED',

  offlineBanner: 'Offline Mode — Using cached local assets & IndexedDB.',
  noApiConfigured: 'Configure an API in Settings > Multi-API or enable OpenManus Local.',
  generationSaved: 'Saved to IndexedDB history.',

  bannerTitle: 'Neural Acoustics & Creative Studio',
  bannerSubtitle: 'Voice synthesis, smart scripting, and offline ambient mixing with local-first privacy.',
  bannerHide: 'Hide header',
  bannerShow: 'Show header',
  pomodoroFocus: 'Focus',
  pomodoroDeep: 'Deep',
  pomodoroShort: 'Short',
  pomodoroLong: 'Long',
  languageSwitchAria: 'Switch language',
  darkModeToggleAria: 'Toggle dark or light mode',
  onlineTooltip: 'Connected · Local persistence active',
  viewportLabel: 'Viewport',
  viewportDesktop: 'Desktop',
  viewportTablet: 'Tablet',
  viewportMobile: 'Mobile',
  orientationLandscape: 'Landscape',
  orientationPortrait: 'Portrait',

  emotionNeutral: 'Neutral',
  emotionHappy: 'Cheerful',
  emotionWhisper: 'Whisper',
  emotionProfessional: 'Professional',
  emotionNarrative: 'Narrative',

  tabManual: 'Manual & Guide',
  manualTitle: 'App Manual & User Guide',
  manualSubtitle: 'Paginated interactive handbook covering features, workflows, and policy compliance.',
  manualPageLabel: 'Page',
  manualPrev: 'Previous',
  manualNext: 'Next',

  hfCatalogTitle: 'Compatible Lightweight Models (Hugging Face / Ollama)',
  hfCatalogSubtitle: 'Download on demand for Ollama or LM Studio. Only text models genuinely compatible with this app are listed.',
  hfTtsNotice: 'Technical note: No heavy browser-embedded Hugging Face TTS model is bundled to keep offline mode reliable. Speech synthesis uses Gemini TTS, while these local models power Podcast AI, translation, fact-checking, and the specialist chat.',
  hfCopyCmd: 'Copy command',
  hfOpenRepo: 'Hugging Face',
  hfMinRam: 'Min RAM',
  hfRecommended: 'Recommended',
  hfTasksLabel: 'Supports',
  hfNoteGemma1b: 'Ultra-lightweight and fast for the specialist chat, translation, and short drafts.',
  hfNoteGemma4b: 'Great balance for podcast scripts and multilingual summaries.',
  hfNoteQwen15b: 'Strong across Spanish, English, and Chinese under the permissive Apache-2.0 license.',
  hfNoteQwen3b: 'Smooth multilingual narrative flow for scripting and assisted fact-checking.',
  hfNoteLlama1b: 'Quick startup on modest laptops for brainstorming and guided chat.',
  hfNoteLlama3b: 'Solid episode structuring, translation, and production notes.',
  hfNotePhi4Mini: 'MIT license; excels at compact reasoning and script review.',
  hfNoteMistral7b: 'Advanced editorial depth if your machine has at least 10 GB of RAM.',

  chatOpenBtn: 'Specialist',
  chatTitle: 'DuviVox Specialist Assistant',
  chatSubtitle: 'Knows every studio feature, creative workflow, and policy rule.',
  chatEngineLocal: 'Active local model',
  chatEngineOffline: 'Offline knowledge engine',
  chatPlaceholder: 'Ask how to build podcasts, tune voices, or pick a local model...',
  chatSend: 'Send',
  chatClear: 'Clear chat',
  chatThinking: 'Thinking...',
  chatQuickPrompt1: 'What can I create with this app?',
  chatQuickPrompt2: 'Which local model fits my PC?',
  chatQuickPrompt3: 'How to make voiceovers sound natural?',
  chatQuickPrompt4: 'Google policy & copyright rules',
  chatWelcome: 'Hello! I am the DuviVox & DuviPod Pro Studio specialist. Ask me about any feature, professional audio workflow, compatible local model, or compliance requirement.',

  voxToolkitTitle: 'VOX Production Suite',
  voxWords: 'Words',
  voxChars: 'Chars',
  voxEstDuration: 'Est. duration',
  voxPaceSlow: 'Measured (130 wpm)',
  voxPaceNormal: 'Natural (155 wpm)',
  voxPaceFast: 'Dynamic (180 wpm)',
  voxTemplatesTitle: 'Original copyright-free templates',
  voxMoreTagsTitle: 'Vocal direction markers',
  tagEmphasis: '[Emphasis]',
  tagBreath: '[Breath]',
  tagSlow: '[Slow]',
  tagOutro: '[Outro]',
  voxReplaceFind: 'Find term or acronym...',
  voxReplaceWith: 'Replace with pronunciation...',
  voxReplaceApply: 'Apply',
  voxReplaceDone: 'Replacements applied.',
  voxExportTxt: 'Export .TXT',
  voxClearDraft: 'Clear',
  voxPolicyNote: 'Compliance: use original or licensed scripts, never impersonate real people without consent, and disclose synthetic audio where required by Google and distribution platforms.',

  podFormatLabel: 'Episode format',
  podFormatSolo: 'Solo essay',
  podFormatInterview: 'Interview (2 hosts)',
  podFormatBrief: 'Executive brief',
  podFormatDeepDive: 'Deep dive',
  podFormatStory: 'Documentary narrative',
  podAudienceLabel: 'Target audience',
  podAudiencePlaceholder: 'Ex: creators, students, product teams',
  podStartersTitle: 'Original episode starters',
  podExportTxt: 'Export .TXT',
  podExportMd: 'Export .MD',
  podReadStats: 'Est. read',

  mixerPresetsTitle: 'Pro soundscape presets',
  presetDeepFocus: 'Deep Focus',
  presetPodcastWarmth: 'Podcast Warmth',
  presetMidnightWrite: 'Midnight Write',
  presetMorningFlow: 'Morning Flow',
  presetClearMind: 'Clear Mind',
  mixerMasterVolume: 'Master volume',
  mixerSleepTimer: 'Sleep fade timer',
  mixerTimerOff: 'Off',
  mixerTimerActive: 'Fades out in',
  mixerPolicyNote: '100% procedural Web Audio synthesis on your device. Zero external samples or third-party copyrighted loops.',

  voxVoiceStyleTitle: 'Quick pacing profiles',
  voxCleanScript: 'Clean formatting',
  voxCleanedMsg: 'Script normalized and cleaned.',
  voxSentences: 'Sentences',
  voxAvgWords: 'Avg/sentence',
  voxLongSentenceTip: 'Tip: split sentences over 32 words for smoother breathing.',
  podShowNotesBtn: 'Build Show Notes',
  podShowNotesTitle: 'Show Notes & Chapters',
  podShowNotesCopied: 'Show notes copied to clipboard.',
  statsBreakdownTitle: 'Real Breakdown (IndexedDB)',
  statsVoxCount: 'VOX Sessions',
  statsPodCount: 'Podcast Scripts',
  statsExportCsv: 'Export CSV',
  voxTeleprompterBtn: 'Teleprompter',
  voxTeleprompterTitle: 'Live Teleprompter',
  voxTeleprompterMirror: 'Mirror',
  voxTeleprompterSpeed: 'Speed',
  voxTeleprompterSize: 'Size',
  voxExportSrt: 'Export .SRT',
  voxCopyClean: 'Copy clean',
  voxCopiedClean: 'Clean script copied (tags removed).',
  voxSrtExported: '.SRT captions downloaded.',
  voxPackAll: 'All',
  voxPackClassic: 'Classic',
  voxPackNew: 'New Pack',
  voxPackNewBadge: 'NEW',
  viewportExitDesktop: 'Back to Desktop',
  viewportIpad: 'iPad / Tablet',
  podSendToVox: 'Send to VOX Studio',
  podSentToVoxMsg: 'Script loaded into VOX Studio ready to master.',
  audioSeekAria: 'Interactive playback progress bar',
  audioOfflineNotice: 'Audio generated with Offline Voice engine (add Gemini key for neural voice).',
};

const zh: Translations = {
  appTitle: 'DUVI VOXPOD',
  studioSubtitle: 'JAMKAI STUDIO',
  focusLabel: '专注',
  start: '开始',
  pause: '暂停',
  reset: '重置',
  offlineBadge: '离线',
  onlineBadge: '在线',
  installApp: '安装应用',
  installIOS: '在 iOS 安装',
  iosGuideTitle: '安装到 iPhone / iPad',
  iosGuideStep1: '点击 Safari 工具栏中的“分享”按钮。',
  iosGuideStep2: '向下滚动并点击“添加到主屏幕”。',
  installGuideTitle: '安装应用',
  installGuideStep1: '打开浏览器菜单（⋮ 或地址栏安装图标）。',
  installGuideStep2: '选择“安装应用”或“添加到主屏幕”。',
  installGuideNote: '在支持 PWA 的浏览器中，此按钮会直接触发系统安装对话框。',
  close: '关闭',

  navVox: 'VOX 语音',
  navVoxDesc: 'AI 语音合成',
  navPodcast: 'DUVIPOD 播客',
  navPodcastDesc: 'AI 播客脚本',
  navMixer: 'ATMOS 混音',
  navMixerDesc: '离线环境音',
  navStats: '数据分析',
  navStatsDesc: '真实使用统计',
  navSettings: '系统设置',
  navSettingsDesc: 'AI、数据与 JAMKAI',
  sessionsCount: '条记录',

  voxTitle: 'VOX 编辑器',
  voxPlaceholder: '在此输入用于 AI 语音生成的脚本...',
  translate: '翻译',
  factCheck: '事实核查',
  generateMaster: '生成母带音频',
  processing: '处理中...',
  voicesAvailable: '可用音色',
  emotionLabel: '情绪风格',
  voiceMale: '男声',
  voiceFemale: '女声',
  masterOutput: '母带输出',
  generatedAudio: 'DuviVox 生成音频',
  downloadWav: '下载 WAV',
  mute: '静音',
  unmute: '取消静音',
  restart: '重播',
  needText: '请先输入文本内容。',
  factCheckTitle: '事实核查报告',
  tagPause: '[停顿]',
  tagLaugh: '[笑声]',
  tagSigh: '[叹气]',

  podTopicLabel: '播客主题',
  podTopicPlaceholder: '例如：量子计算的未来',
  podDurationLabel: '预计时长',
  podGenerate: '生成主脚本',
  podResearching: '检索与生成中...',
  podSources: '参考来源',
  podEmpty: '请配置主题后生成播客脚本。',
  copyScript: '复制脚本',
  copied: '已复制',

  mixerTitle: 'ATMOS 混音台',
  mixerSubtitle: '本地实时合成环境音（100% 离线可用）。',
  muteAll: '全部静音',
  soundRain: '禅意细雨',
  soundCafe: '爵士咖啡',
  soundLofi: 'Lofi 专注',
  soundForest: '森林微风',
  ambientOfflineLabel: '离线 Web Audio 合成',

  statsTotalTime: '预计时长',
  statsTotalWords: '总字词数',
  statsTotalItems: '生成次数',
  statsWeeklyTitle: '每周使用统计 (IndexedDB)',
  statsEmpty: '暂无记录。生成语音或播客后将显示真实数据。',
  statsClearHistory: '清空历史',
  statsMinutes: '分钟',

  settingsTitle: '设置与 AI 中心',
  settingsSubtitle: 'IndexedDB 持久化、多 API 管理、OpenManus 本地模型与 PWA。',
  tabGeneral: '常规设置',
  tabMultiApi: '多 API 管理',
  tabOpenManus: 'OpenManus 本地',
  tabData: '数据与备份',
  tabJamkai: 'JAMKAI 与条款',
  tabAudit: '验证报告',

  darkMode: '深色模式',
  lightMode: '浅色模式',
  appearanceLabel: '外观模式',
  languageLabel: '界面语言',
  themeLabel: '主题切换 (8)',
  themeIndigo: '靛蓝星云',
  themeEmerald: '翡翠工作室',
  themeAmber: '琥珀黑胶',
  themeOcean: '深海蓝镜 3D',
  themeCrimson: '曜石绯红 3D',
  themePlatinum: '钛银极光 3D',
  themeAurora: '极光霓虹 3D',
  themeSunset: '落日熔金 3D',
  hapticLabel: '轻柔触感音效 (Base64)',
  hapticOn: '开启',
  hapticOff: '关闭',
  hapticSound1: '轻柔丝滑',
  hapticSound2: '晶透脉冲',
  hapticSound3: '丝绒木质',
  testSound: '试听',

  dataTitle: '持久化存储 (IndexedDB)',
  exportJson: '导出 JSON',
  importJson: '导入 JSON',
  clearCache: '清理缓存',
  createBackup: '创建备份',
  restorePointsTitle: '历史还原点',
  restoreBtn: '还原',
  deleteBtn: '删除',
  noBackups: '尚未创建任何备份。',
  backupCreated: '备份已保存至 IndexedDB。',
  restoreSuccess: '状态已成功还原。',
  importSuccess: 'JSON 已导入并写入 IndexedDB。',
  importError: 'JSON 文件无效或格式不兼容。',
  cacheCleared: '离线缓存已清理。',
  exportSuccess: 'JSON 文件已导出。',
  storageRecords: 'IndexedDB 记录数',

  apiTitle: '多 API 管理器',
  apiSubtitle: '支持 Gemini AI（Helium / Hydrogen 及未来版本）、OpenRouter、xAI、Mammouth AI、OpenAI、Claude AI、DeepSeek 和 Perplexity。',
  rainbowButtonTitle: '智能多 API 检测',
  rainbowButtonIdle: '检测 API、模型与版本',
  rainbowButtonScanning: '正在检测密钥...',
  rainbowKeyPlaceholder: '粘贴任意 API 密钥以自动检测提供商、模型与版本...',
  addSlot: '添加槽位',
  detectProvider: '检测',
  testApi: '测试 API',
  hideKey: '隐藏',
  showKey: '显示',
  copyKey: '复制',
  pasteKey: '粘贴',
  saveToSlot: '保存到槽位',
  detectedDialogTitle: 'API 检测结果',
  detectedProvider: '提供商',
  detectedModel: '模型',
  detectedVersion: '版本',
  detectedDetails: '详情',
  detectedLatency: '延迟',
  detectedTargetSlot: '目标槽位',
  detectionFailed: '真实校验失败，请检查密钥、CORS 或网络连接。',
  statusOk: '已验证',
  statusError: '错误',
  statusUntested: '未测试',
  removeSlot: '移除',
  noKeyEntered: '请输入或粘贴 API 密钥。',
  savedToSlotMsg: 'API 已按顺序保存至对应槽位。',
  pastedOk: '已从剪贴板粘贴密钥。',
  pasteError: '无法读取剪贴板内容。',

  localTitle: 'OpenManus 本地模块',
  localSubtitle: '真实本地模型检测（Ollama / LM Studio），含持久记忆与离线模式。',
  detectLocalModels: '检测本地模型',
  scanningLocal: '正在扫描本地端口...',
  localEndpointOllama: 'Ollama 地址',
  localEndpointLmStudio: 'LM Studio 地址',
  localFamilies: '支持的模型家族',
  localNoModels: '未在 localhost (11434 / 1234) 检测到运行中的本地服务。',
  offlineModeLabel: '严格离线模式',
  offlineModeDesc: '仅优先使用本地模型并阻止外部 API 请求。',
  benchmarkBtn: '运行基准测试',
  benchmarkRunning: '测试中...',
  activeLocalModel: '当前本地模型',
  priorityTitle: '自动回退优先级',
  memoryTitle: '本地持久记忆',
  memoryPlaceholder: '输入需要持久保存的笔记或上下文...',
  memoryAdd: '保存记忆',
  memoryClear: '清空记忆',
  memoryEmpty: '暂无记忆内容。',
  localPreferredNote: '若本地模型成功响应，将不再调用外部 API。',

  jamkaiTitle: 'JAMKAI 企业信息',
  jamkaiContact: '联系方式',
  jamkaiPrivacy: '隐私政策',
  jamkaiTerms: '服务条款',
  jamkaiVersion: '稳定版本',
  jamkaiPlayReady: 'Play 商店与 PWA 就绪',
  openLegal: '查看全文',
  privacyTitle: '隐私政策',
  termsTitle: '服务条款',
  privacyBody: 'DuviVox & DuviPod Pro Studio 将您的设置、历史记录、备份与 API 密钥全部存储在本地设备的 IndexedDB 中，不会上传至 JAMKAI 服务器。调用外部 AI 提供商时，请求将直接发送至对应服务商并受其隐私政策约束。',
  termsBody: '本应用以 JAMKAI 商业品牌发布（VICO JAMKAI LIMITED，香港注册）。使用者须自行负责生成内容的合规性及个人 API 密钥的安全。',

  auditTitle: 'JAMKAI 验证器 — 真实审计报告',
  auditCompletion: '已验证完成度',
  auditVerified: '已实现并验证',
  auditWarning: '已实现（待外部服务验证）',
  auditMissing: '未实现',

  offlineBanner: '离线模式 — 正在使用本地缓存资源与 IndexedDB。',
  noApiConfigured: '请在“设置 > 多 API 管理”中配置密钥或启用 OpenManus 本地模型。',
  generationSaved: '已保存至 IndexedDB 历史记录。',

  bannerTitle: '神经声学与创意工作室',
  bannerSubtitle: '语音合成、智能播客脚本与离线环境混音，隐私优先本地存储。',
  bannerHide: '隐藏顶部横幅',
  bannerShow: '显示顶部横幅',
  pomodoroFocus: '专注',
  pomodoroDeep: '深度',
  pomodoroShort: '短休',
  pomodoroLong: '长休',
  languageSwitchAria: '切换语言',
  darkModeToggleAria: '切换深色或浅色模式',
  onlineTooltip: '已连接 · 本地持久化运行中',
  viewportLabel: '视图模式',
  viewportDesktop: '桌面端',
  viewportTablet: '平板端',
  viewportMobile: '手机端',
  orientationLandscape: '横屏',
  orientationPortrait: '竖屏',

  emotionNeutral: '中性',
  emotionHappy: '欢快',
  emotionWhisper: '耳语',
  emotionProfessional: '专业',
  emotionNarrative: '叙事',

  tabManual: '使用手册',
  manualTitle: '应用手册与指南',
  manualSubtitle: '分页交互式指南，涵盖全部功能、创作流程与合规要求。',
  manualPageLabel: '第',
  manualPrev: '上一页',
  manualNext: '下一页',

  hfCatalogTitle: '兼容的轻量本地模型 (Hugging Face / Ollama)',
  hfCatalogSubtitle: '按需下载至 Ollama 或 LM Studio。仅列出真正兼容本应用文本功能的模型。',
  hfTtsNotice: '技术说明：为保障离线稳定性，本应用未在浏览器内嵌入大型 Hugging Face 语音模型。TTS 语音合成使用 Gemini TTS，以下本地模型负责播客脚本、翻译、核查与专家对话。',
  hfCopyCmd: '复制命令',
  hfOpenRepo: 'Hugging Face',
  hfMinRam: '最低内存',
  hfRecommended: '推荐',
  hfTasksLabel: '支持功能',
  hfNoteGemma1b: '超轻量且极速，适合专家对话、翻译与简短文稿。',
  hfNoteGemma4b: '兼顾质量与体积，适合播客脚本与多语言摘要。',
  hfNoteQwen15b: '在中、英、西三语表现均衡，采用 Apache-2.0 许可。',
  hfNoteQwen3b: '多语言叙事流畅，适合脚本创作与辅助事实核查。',
  hfNoteLlama1b: '在入门配置电脑上启动迅速，适合头脑风暴与导览问答。',
  hfNoteLlama3b: '擅长节目结构编排、翻译与制作笔记。',
  hfNotePhi4Mini: 'MIT 许可，在紧凑推理与脚本审校方面表现突出。',
  hfNoteMistral7b: '编辑级文本深度，建议至少具备 10 GB 可用内存。',

  chatOpenBtn: '应用专家',
  chatTitle: 'DuviVox 应用专家助手',
  chatSubtitle: '熟悉每项功能、创作方案与合规政策。',
  chatEngineLocal: '当前本地模型',
  chatEngineOffline: '离线知识引擎',
  chatPlaceholder: '询问如何制作播客、调整语音或选择本地模型...',
  chatSend: '发送',
  chatClear: '清空对话',
  chatThinking: '思考中...',
  chatQuickPrompt1: '这个应用能创作什么？',
  chatQuickPrompt2: '推荐哪个轻量本地模型？',
  chatQuickPrompt3: '如何让配音更自然？',
  chatQuickPrompt4: 'Google 政策与版权规范',
  chatWelcome: '你好，我是 DuviVox & DuviPod Pro Studio 专家助手。欢迎咨询任何功能、音频创作流程、兼容本地模型或版权合规规则。',

  voxToolkitTitle: 'VOX 专业制作套件',
  voxWords: '词数',
  voxChars: '字符',
  voxEstDuration: '预计时长',
  voxPaceSlow: '舒缓 (130 词/分)',
  voxPaceNormal: '自然 (155 词/分)',
  voxPaceFast: '紧凑 (180 词/分)',
  voxTemplatesTitle: '原创免版权模板',
  voxMoreTagsTitle: '语音导演标记',
  tagEmphasis: '[重音]',
  tagBreath: '[换气]',
  tagSlow: '[放慢]',
  tagOutro: '[收尾]',
  voxReplaceFind: '查找术语或缩写...',
  voxReplaceWith: '替换为发音文本...',
  voxReplaceApply: '应用',
  voxReplaceDone: '已完成替换。',
  voxExportTxt: '导出 .TXT',
  voxClearDraft: '清空',
  voxPolicyNote: '合规提示：请使用原创或已授权脚本，未经许可不得冒充真人声音，并按 Google 及分发平台要求披露合成音频。',

  podFormatLabel: '节目形式',
  podFormatSolo: '单人专栏',
  podFormatInterview: '双人访谈',
  podFormatBrief: '执行摘要',
  podFormatDeepDive: '深度解析',
  podFormatStory: '纪实叙事',
  podAudienceLabel: '目标听众',
  podAudiencePlaceholder: '例如：创作者、学生、产品团队',
  podStartersTitle: '原创选题灵感',
  podExportTxt: '导出 .TXT',
  podExportMd: '导出 .MD',
  podReadStats: '预计阅读',

  mixerPresetsTitle: '专业声景预设',
  presetDeepFocus: '深度专注',
  presetPodcastWarmth: '播客暖调',
  presetMidnightWrite: '午夜写作',
  presetMorningFlow: '晨间律动',
  presetClearMind: '静心澄明',
  mixerMasterVolume: '主音量',
  mixerSleepTimer: '定时淡出关闭',
  mixerTimerOff: '关闭',
  mixerTimerActive: '淡出倒计时',
  mixerPolicyNote: '100% 本地 Web Audio 程序化合成，不含任何外部采样或第三方版权循环素材。',

  voxVoiceStyleTitle: '快速语速预设',
  voxCleanScript: '清理格式',
  voxCleanedMsg: '文稿已规范清理。',
  voxSentences: '句数',
  voxAvgWords: '均词/句',
  voxLongSentenceTip: '建议：将超过 32 词的长句拆分，让换气更自然。',
  podShowNotesBtn: '生成节目简介',
  podShowNotesTitle: '节目简介与章节',
  podShowNotesCopied: '节目简介已复制。',
  statsBreakdownTitle: '真实分类统计 (IndexedDB)',
  statsVoxCount: 'VOX 语音',
  statsPodCount: '播客脚本',
  statsExportCsv: '导出 CSV',
  voxTeleprompterBtn: '提词器',
  voxTeleprompterTitle: '实时提词器',
  voxTeleprompterMirror: '镜像',
  voxTeleprompterSpeed: '滚动速度',
  voxTeleprompterSize: '字号',
  voxExportSrt: '导出 .SRT',
  voxCopyClean: '纯净复制',
  voxCopiedClean: '已复制无标记纯净文稿。',
  voxSrtExported: '已下载 .SRT 字幕文件。',
  voxPackAll: '全部',
  voxPackClassic: '经典包',
  voxPackNew: '全新内容包',
  voxPackNewBadge: '新',
  viewportExitDesktop: '返回桌面端',
  viewportIpad: 'iPad / 平板',
  podSendToVox: '发送至 VOX 录音室',
  podSentToVoxMsg: '文稿已载入 VOX 录音室，可直接进行母带制作。',
  audioSeekAria: '可交互音频播放进度条',
  audioOfflineNotice: '已使用离线语音引擎生成母带（添加 Gemini Key 可启用神经网络拟真语音）。',
};

export const I18N: Record<Language, Translations> = { es, en, zh };

export function getTranslations(lang: Language): Translations {
  return I18N[lang] || I18N.es;
}

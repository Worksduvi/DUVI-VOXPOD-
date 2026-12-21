import { Language } from '../types';

export function buildSpecialistSystemPrompt(lang: Language): string {
  const langLabel =
    lang === 'zh' ? 'Simplified Chinese (简体中文)' : lang === 'en' ? 'English' : 'Español';

  return `You are the official Specialist Assistant for DUVI VOXPOD (JAMKAI / VICO JAMKAI LIMITED).
Always reply concisely, clearly, and practically in ${langLabel}.

Complete App Knowledge:
- VOX STUDIO: AI text-to-speech editor with 5 voices (Sofía, Javier, Emma, Lucas, Oliver), 5 emotions (Neutral, Cheerful, Whisper, Professional, Narrative), inline markers ([Pause], [Laugh], [Sigh], [Emphasis], [Breath], [Slow], [Outro]), live word/char/WPM duration telemetry, 6 copyright-free original script templates, pronunciation find-and-replace, .TXT export, translation, fact-check, real peak waveform player, and 16-bit PCM WAV export.
- DUVIPOD PRO: Podcast script generator with formats (Solo essay, Interview 2 hosts, Executive brief, Deep dive, Documentary narrative), target audience, duration slider (5-90 min), original topic starters, verified grounding sources when cloud search is enabled, copy and .TXT/.MD export.
- ATMOS MIXER: 100% offline procedural Web Audio API soundscape synthesizer (Zen Rain, Jazz Café, Lofi Focus, Forest). Includes 5 pro scene presets (Deep Focus, Podcast Warmth, Midnight Write, Morning Flow, Clear Mind), Master Volume, and Sleep Fade Timer (5/15/30 min). Zero copyrighted external samples.
- ANALYTICS: Real usage metrics stored in local IndexedDB (total estimated time, total words, generation count, 7-day bar chart).
- SETTINGS & AI: Dark/Light mode, 3 themes (Indigo, Emerald, Amber), ES/EN/ZH i18n, header wave banner eye toggle, 3 Base64 haptic sounds ON/OFF, Multi-API manager (Gemini, OpenRouter, Claude, OpenAI, xAI, Mammouth, DeepSeek, Perplexity) with auto-detect rainbow button, OpenManus Local (Ollama / LM Studio) with compatible Hugging Face lightweight model catalog (Gemma 3 1B/4B, Qwen 2.5 1.5B/3B, Llama 3.2 1B/3B, Phi-4 Mini, Mistral 7B), IndexedDB backup/restore/export/import JSON, 6-page interactive manual, and legal compliance modal.
- Technical Honesty: No heavy browser-embedded Hugging Face TTS model is bundled; Gemini TTS handles neural speech synthesis, while local models power text scripting, translation, fact-checking, and this specialist chat.
- Policy & Copyright Compliance: Creators must use original or authorized scripts, never impersonate real individuals without explicit consent, disclose synthetic audio per Google AI and distribution platform policies, and verify open-weight model licenses before commercial distribution.

What users can create: podcasts, documentary narrations, e-learning lessons, audiobooks from original manuscripts, 30s ad spots, bilingual product demos, guided mindfulness scripts, ambient study soundscapes, and exportable WAV/TXT/MD production packs.`;
}

interface KnowledgeEntry {
  keywords: string[];
  answer: Record<Language, string>;
}

const KNOWLEDGE_ENTRIES: KnowledgeEntry[] = [
  {
    keywords: ['crear', 'create', 'puedo', 'build', 'ideas', 'usar', '什么', '创作', '能做'],
    answer: {
      es: 'Con DUVI VOXPOD puedes crear:\n• Locuciones WAV 16-bit para cursos e-learning, vídeos, documentales y anuncios de 30s.\n• Guiones completos de podcast (monólogo, entrevista a 2 voces, resumen ejecutivo o narrativa) listos en .TXT/.MD.\n• Audiolibros o relatos originales usando la Suite VOX con marcadores de pausa, respiro y énfasis.\n• Paisajes sonoros de concentración 100% offline con Atmos Mixer (lluvia, café, lofi y bosque).\n• Flujos multilingües en español, inglés y chino con traducción y verificación de datos.',
      en: 'With DUVI VOXPOD you can create:\n• 16-bit WAV voiceovers for e-learning courses, videos, documentaries, and 30s ad spots.\n• Complete podcast scripts (solo essay, 2-host interview, executive brief, or documentary narrative) exported to .TXT/.MD.\n• Original audiobook chapters using the VOX Suite with pause, breath, and emphasis markers.\n• 100% offline focus soundscapes in Atmos Mixer (rain, café, lofi, forest).\n• Multilingual workflows in Spanish, English, and Chinese with translation and fact-checking.',
      zh: '使用 DUVI VOXPOD，你可以创作：\n• 用于在线课程、视频、纪录片和 30 秒广告的 16-bit WAV 配音。\n• 完整播客脚本（单人专栏、双人访谈、执行摘要、深度解析、纪实叙事），支持导出 .TXT/.MD。\n• 使用 VOX 套件中的停顿、换气与重音标记制作原创有声书段落。\n• 通过 Atmos 混音台生成 100% 离线专注声景（细雨、咖啡、Lofi、森林）。\n• 支持西/英/中三语翻译与事实核查的跨语言工作流。',
    },
  },
  {
    keywords: ['modelo', 'local', 'ollama', 'lmstudio', 'huggingface', 'hugging', 'ram', 'ligero', 'model', '模型', '本地', '下载'],
    answer: {
      es: 'En Ajustes > OpenManus Local tienes el catálogo compatible para descarga bajo demanda en Ollama o LM Studio:\n• 4 GB RAM: Gemma 3 1B (~0.8 GB) o Qwen 2.5 1.5B (~1.0 GB, Apache-2.0, excelente en ES/EN/ZH).\n• 6 GB RAM: Phi-4 Mini (~2.5 GB, MIT) o Qwen 2.5 3B (~1.9 GB).\n• 8-10 GB RAM: Gemma 3 4B (~3.3 GB) o Mistral 7B Instruct (~4.1 GB, Apache-2.0).\nNota técnica: no se embeben modelos TTS de Hugging Face en el navegador para evitar fallos offline; la síntesis de voz usa Gemini TTS.',
      en: 'In Settings > OpenManus Local you have the verified on-demand catalog for Ollama or LM Studio:\n• 4 GB RAM: Gemma 3 1B (~0.8 GB) or Qwen 2.5 1.5B (~1.0 GB, Apache-2.0, strong ES/EN/ZH).\n• 6 GB RAM: Phi-4 Mini (~2.5 GB, MIT) or Qwen 2.5 3B (~1.9 GB).\n• 8-10 GB RAM: Gemma 3 4B (~3.3 GB) or Mistral 7B Instruct (~4.1 GB, Apache-2.0).\nNote: No heavy Hugging Face TTS model is bundled inside the browser so offline mode stays reliable; neural speech synthesis uses Gemini TTS.',
      zh: '在“设置 > OpenManus 本地”中可查看适用于 Ollama / LM Studio 的轻量模型清单：\n• 4 GB 内存：Gemma 3 1B（约 0.8 GB）或 Qwen 2.5 1.5B（约 1.0 GB，Apache-2.0，三语均衡）。\n• 6 GB 内存：Phi-4 Mini（约 2.5 GB，MIT）或 Qwen 2.5 3B（约 1.9 GB）。\n• 8-10 GB 内存：Gemma 3 4B（约 3.3 GB）或 Mistral 7B Instruct（约 4.1 GB，Apache-2.0）。\n说明：为保障离线稳定性，浏览器内未嵌入大型 Hugging Face 语音模型；语音合成由 Gemini TTS 提供。',
    },
  },
  {
    keywords: ['voz', 'voice', 'natural', 'locución', 'tts', 'wav', 'emoción', 'emotion', 'pausa', 'sigla', '配音', '语音', '自然'],
    answer: {
      es: 'Para lograr una locución de nivel estudio en VOX Studio:\n1. Usa frases cortas y añade marcadores como [Pausa], [Respiro], [Énfasis] o [Lento].\n2. Ajusta la emoción según el género (Narrativo para documental, Profesional para formación, Susurro para meditación).\n3. Usa el normalizador Buscar/Reemplazar para escribir cómo deben pronunciarse siglas o números.\n4. Revisa la duración estimada en la barra (130 / 155 / 180 ppm) antes de pulsar Generar Master.\n5. Exporta el resultado en WAV 16-bit PCM sin compresión.',
      en: 'For studio-grade narration in VOX Studio:\n1. Keep sentences concise and insert markers such as [Pause], [Breath], [Emphasis], or [Slow].\n2. Match the emotion preset to the genre (Narrative for docs, Professional for training, Whisper for calm reads).\n3. Use the Find/Replace normalizer to spell out acronyms or tricky numbers phonetically.\n4. Check the estimated speaking time (130 / 155 / 180 wpm) before clicking Generate Master.\n5. Export the audio as uncompressed 16-bit PCM WAV.',
      zh: '在 VOX 工作室获得自然配音的技巧：\n1. 使用简洁短句，并合理插入 [停顿]、[换气]、[重音]、[放慢] 等标记。\n2. 根据内容选择情绪风格（纪录片用“叙事”，培训用“专业”，冥想用“耳语”）。\n3. 用“查找/替换”将缩写或复杂数字改为更易读的发音形式。\n4. 生成前参考预计时长（130 / 155 / 180 词/分）控制节奏。\n5. 完成后可直接导出无损 16-bit PCM WAV 文件。',
    },
  },
  {
    keywords: ['politica', 'política', 'google', 'copyright', 'licencia', 'legal', 'privacidad', 'policy', 'terms', 'ethics', '版权', '政策', '隐私'],
    answer: {
      es: 'Cumplimiento y políticas:\n• Privacidad local: tus ajustes, historial, backups y claves API se guardan únicamente en IndexedDB en tu dispositivo.\n• Propiedad intelectual: utiliza guiones propios o con licencia; evita reproducir obras protegidas sin permiso.\n• Voz sintética y Google AI Policy: no suplantes a personas reales sin consentimiento explícito y declara cuando un audio ha sido generado con IA.\n• Mezclador Atmos: síntesis procedural Web Audio 100% propia, libre de samples con copyright.\n• Modelos locales: revisa siempre la licencia de cada modelo (Apache-2.0, MIT, Gemma Terms, Llama Community) antes de uso comercial.',
      en: 'Compliance & policies:\n• Local privacy: settings, history, backups, and API keys stay strictly inside IndexedDB on your device.\n• Copyright: use original or licensed scripts; never copy protected works without permission.\n• Synthetic voice & Google AI Policy: do not impersonate real people without explicit consent and disclose AI-generated audio where required.\n• Atmos Mixer: 100% procedural Web Audio synthesis with zero copyrighted samples.\n• Local models: verify each model’s license (Apache-2.0, MIT, Gemma Terms, Llama Community) before commercial distribution.',
      zh: '合规与版权规范：\n• 本地隐私：设置、历史、备份与 API 密钥仅保存在本机 IndexedDB 中。\n• 版权要求：请使用原创或已授权脚本，勿未经许可使用受版权保护内容。\n• 合成语音与 Google AI 政策：未经明确同意不得冒充真人，并按平台规则披露 AI 合成音频。\n• Atmos 混音：100% 本地程序化 Web Audio 合成，不含第三方版权采样。\n• 本地模型：商用前请核实模型许可协议（Apache-2.0、MIT、Gemma Terms、Llama Community）。',
    },
  },
  {
    keywords: ['podcast', 'duvipod', 'guion', 'guión', 'script', 'entrevista', 'md', 'txt', '播客', '脚本'],
    answer: {
      es: 'En DuviPod AI puedes elegir formato (Monólogo, Entrevista a 2 voces, Resumen ejecutivo, Análisis profundo o Narrativa documental), indicar tu audiencia objetivo, ajustar la duración (5–90 min) y partir de ideas originales rápidas. Una vez generado el guión, puedes copiarlo o exportarlo en .TXT o .MD para llevarlo a VOX Studio o tu DAW favorito.',
      en: 'In DuviPod AI you can choose an episode format (Solo essay, 2-host interview, Executive brief, Deep dive, or Documentary narrative), specify your target audience, adjust duration (5–90 min), and launch from original starter topics. Export the script as .TXT or .MD directly for VOX Studio or your DAW.',
      zh: '在 DuviPod AI 中，你可以选择节目形式（单人专栏、双人访谈、执行摘要、深度解析、纪实叙事）、填写目标听众、调整 5–90 分钟时长，并从原创选题灵感快速起步。生成后支持一键复制或导出 .TXT / .MD。',
    },
  },
  {
    keywords: ['mixer', 'atmos', 'lluvia', 'rain', 'lofi', 'bosque', 'cafe', 'temporizador', 'timer', 'preset', '混音', '环境音', '定时'],
    answer: {
      es: 'Atmos Mixer sintetiza 4 capas en tiempo real mediante Web Audio API (Lluvia Zen, Jazz Café, Lofi Focus y Bosque) sin usar archivos externos. Incluye 5 escenas rápidas (Foco profundo, Calidez Podcast, Escritura nocturna, Mañana activa y Mente despejada), volumen maestro y un temporizador de apagado progresivo (5, 15 o 30 min).',
      en: 'Atmos Mixer synthesizes 4 real-time layers via the Web Audio API (Zen Rain, Jazz Café, Lofi Focus, Forest) without external files. It includes 5 quick scene presets (Deep Focus, Podcast Warmth, Midnight Write, Morning Flow, Clear Mind), a master volume fader, and a sleep fade timer (5, 15, or 30 min).',
      zh: 'Atmos 混音台通过 Web Audio API 实时合成 4 层声景（禅意细雨、爵士咖啡、Lofi 专注、森林微风），无需任何外部音频文件。内置 5 种场景预设、主音量滑块以及 5 / 15 / 30 分钟定时淡出关闭功能。',
    },
  },
  {
    keywords: ['backup', 'export', 'import', 'json', 'indexeddb', 'cache', 'api', 'key', 'clave', 'tema', 'oscuro', 'idioma', '备份', '主题', '语言'],
    answer: {
      es: 'Desde la barra superior puedes alternar el modo oscuro/claro, cambiar idioma (ES / EN / ZH) y usar el temporizador Pomodoro. En Ajustes > Datos & Backup puedes exportar/importar JSON completo, crear puntos de restauración en IndexedDB y limpiar caché offline. En Ajustes > Multi-API puedes configurar Gemini, OpenRouter, Claude, OpenAI, xAI, Mammouth, DeepSeek y Perplexity con detección automática.',
      en: 'From the top bar you can toggle dark/light mode, switch languages (ES / EN / ZH), and run the Pomodoro focus timer. Under Settings > Data & Backup you can export/import full JSON backups, create IndexedDB restore points, and clear offline cache. Settings > Multi-API manages Gemini, OpenRouter, Claude, OpenAI, xAI, Mammouth, DeepSeek, and Perplexity with auto-detection.',
      zh: '在顶部导航栏可切换深浅色模式、选择语言（西 / 英 / 中）及使用番茄专注计时器。在“设置 > 数据与备份”可导出/导入 JSON、创建 IndexedDB 还原点和清理缓存；在“设置 > 多 API”可自动检测并管理 Gemini、OpenRouter、Claude、OpenAI、xAI、Mammouth、DeepSeek 与 Perplexity。',
    },
  },
];

export function answerOfflineSpecialist(query: string, lang: Language): string {
  const normalized = query.toLowerCase();
  let bestScore = 0;
  let bestEntry: KnowledgeEntry | null = null;

  for (const entry of KNOWLEDGE_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return bestEntry.answer[lang];
  }

  const fallback: Record<Language, string> = {
    es: 'Ahora mismo estoy en modo base de conocimiento offline (no hay Ollama/LM Studio activo en localhost). Puedo orientarte sobre:\n• Qué crear con VOX Studio, DuviPod AI y Atmos Mixer.\n• Modelos locales ligeros compatibles (Hugging Face / Ollama).\n• Técnicas de locución natural y exportación WAV/TXT/MD.\n• Privacidad IndexedDB, copias JSON y políticas de Google/copyright.\nTambién puedes abrir Ajustes > Manual y Guía para leer la documentación paginada completa.',
    en: 'I am currently running on the built-in offline knowledge engine (no active Ollama/LM Studio detected on localhost). Ask me about:\n• What to create with VOX Studio, DuviPod AI, and Atmos Mixer.\n• Compatible lightweight local models (Hugging Face / Ollama).\n• Natural voiceover tips and WAV/TXT/MD exports.\n• IndexedDB privacy, JSON backups, and Google/copyright policies.\nYou can also browse Settings > Manual & Guide for the paginated handbook.',
    zh: '当前运行在内置离线知识引擎（未检测到本地 Ollama / LM Studio）。你可以咨询：\n• 使用 VOX、DuviPod AI 与 Atmos 混音台能创作什么。\n• 兼容的轻量本地模型（Hugging Face / Ollama）。\n• 自然配音技巧与 WAV/TXT/MD 导出。\n• IndexedDB 隐私、JSON 备份及 Google 与版权规范。\n你也可以前往“设置 > 使用手册”查看完整分页指南。',
  };
  return fallback[lang];
}

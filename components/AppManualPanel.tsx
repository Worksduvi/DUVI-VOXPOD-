import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../types';
import { Translations } from '../services/i18n';

interface AppManualPanelProps {
  lang: Language;
  t: Translations;
  onHaptic: () => void;
}

interface ManualPage {
  title: string;
  summary: string;
  points: string[];
}

const MANUAL_PAGES: Record<Language, ManualPage[]> = {
  es: [
    {
      title: '1. Inicio rápido y navegación',
      summary: 'DUVI VOXPOD reúne producción de voz, guiones inteligentes y paisaje sonoro offline en un único entorno privado.',
      points: [
        'Usa la barra superior para controlar el temporizador Pomodoro (solo iconos), alternar modo oscuro/claro y cambiar idioma entre Español, English y 中文.',
        'Pulsa el icono del ojo en la cabecera rectangular animada para ocultarla o mostrarla según tu preferencia (se guarda en IndexedDB).',
        'En escritorio navega desde el panel izquierdo; en móvil el menú inferior semitransparente (60% de opacidad) da acceso rápido a los 5 módulos.',
      ],
    },
    {
      title: '2. VOX Studio y Suite de Producción',
      summary: 'Redacta, normaliza, traduce y sintetiza locuciones de calidad estudio exportables en WAV 16-bit PCM.',
      points: [
        'Selecciona entre 5 voces y 5 emociones (Neutral, Alegre, Susurro, Profesional, Narrativo).',
        'Inserta marcadores de interpretación: [Pausa], [Risa], [Suspiro], [Énfasis], [Respiro], [Lento] y [Cierre].',
        'Aprovecha las 6 plantillas originales libres de copyright, el contador de palabras/duración (130 / 155 / 180 ppm) y el normalizador Buscar/Reemplazar para siglas.',
      ],
    },
    {
      title: '3. DuviPod AI (Guiones de Podcast)',
      summary: 'Convierte cualquier idea en un episodio estructurado adaptado a tu audiencia y duración.',
      points: [
        'Elige formato: Monólogo experto, Entrevista (2 voces), Resumen ejecutivo, Análisis profundo o Narrativa documental.',
        'Define la audiencia objetivo, ajusta la duración entre 5 y 90 minutos o parte de las ideas originales incluidas.',
        'Exporta el guión en .TXT o .MD, o cópialo directamente para pasarlo a VOX Studio o a tu editor de audio.',
      ],
    },
    {
      title: '4. Atmos Mixer (Web Audio 100% Offline)',
      summary: 'Sintetiza fondos ambientales en tiempo real dentro de tu navegador sin archivos ni loops externos.',
      points: [
        'Combina Lluvia Zen, Jazz Café, Lofi Focus y Bosque, o aplica en un clic 5 escenas profesionales.',
        'Regula el volumen maestro y activa el temporizador de apagado progresivo (5, 15 o 30 minutos).',
        'Al ser síntesis procedural pura, no contiene samples con copyright de terceros y funciona sin internet.',
      ],
    },
    {
      title: '5. Multi-API, Modelos Locales y Especialista',
      summary: 'Trabaja con prioridad local-first y fallback automático opcional a proveedores cloud.',
      points: [
        'Orden de fallback: OpenManus Local → OpenRouter → Gemini → Claude → OpenAI (y resto de slots configurados).',
        'En OpenManus Local tienes el catálogo verificado de modelos ligeros de Hugging Face / Ollama compatibles con texto, guiones, traducción y chat.',
        'Abre el botón flotante “Especialista” en cualquier momento para consultar dudas usando tu modelo local activo o la base offline integrada.',
      ],
    },
    {
      title: '6. Privacidad, Backups y Políticas',
      summary: 'Tus datos permanecen bajo tu control y el contenido generado debe respetar las normas de Google y de terceros.',
      points: [
        'Todo el historial, ajustes, claves API y backups JSON se almacenan exclusivamente en IndexedDB local en tu dispositivo.',
        'Crea puntos de restauración antes de cambios grandes y exporta copias JSON para migrar entre dispositivos.',
        'Cumplimiento: usa guiones propios o con licencia, no suplantes personas reales sin permiso y declara el uso de audio sintético cuando la plataforma lo exija.',
      ],
    },
  ],
  en: [
    {
      title: '1. Quick Start & Navigation',
      summary: 'DUVI VOXPOD combines voice synthesis, smart scripting, and offline soundscapes in one local-first workspace.',
      points: [
        'Use the top bar for the icon-only Pomodoro timer, dark/light mode toggle, and Spanish / English / Chinese language switcher.',
        'Click the eye button on the animated rectangular wave banner to hide or restore it (saved in IndexedDB).',
        'Use the left sidebar on desktop; on mobile the translucent bottom nav (60% opacity) provides quick thumb access to all 5 sections.',
      ],
    },
    {
      title: '2. VOX Studio & Production Suite',
      summary: 'Draft, normalize, translate, and synthesize studio voiceovers ready for uncompressed 16-bit PCM WAV export.',
      points: [
        'Pick from 5 voices and 5 emotions (Neutral, Cheerful, Whisper, Professional, Narrative).',
        'Insert delivery cues: [Pause], [Laugh], [Sigh], [Emphasis], [Breath], [Slow], and [Outro].',
        'Use 6 original copyright-free templates, live word/duration telemetry (130 / 155 / 180 wpm), and Find/Replace acronym normalization.',
      ],
    },
    {
      title: '3. DuviPod AI (Podcast Scripting)',
      summary: 'Turn any topic into a structured episode tailored to your audience and runtime.',
      points: [
        'Choose a format: Solo essay, Interview (2 hosts), Executive brief, Deep dive, or Documentary narrative.',
        'Set your target audience, adjust length between 5 and 90 minutes, or launch from built-in original topic starters.',
        'Export scripts as .TXT or .MD, or copy them straight into VOX Studio or your DAW.',
      ],
    },
    {
      title: '4. Atmos Mixer (100% Offline Web Audio)',
      summary: 'Real-time procedural soundscape synthesis inside your browser with zero external audio downloads.',
      points: [
        'Blend Zen Rain, Jazz Café, Lofi Focus, and Forest, or load 5 curated pro presets in one click.',
        'Control overall output with the Master Volume slider and fade out cleanly using the 5/15/30 min Sleep Timer.',
        'Pure procedural Web Audio synthesis means zero copyrighted loops or third-party sample risks.',
      ],
    },
    {
      title: '5. Multi-API, Local Models & Specialist',
      summary: 'Built local-first with automatic fallback to cloud providers when configured.',
      points: [
        'Fallback order: OpenManus Local → OpenRouter → Gemini → Claude → OpenAI (plus remaining enabled slots).',
        'OpenManus Local lists verified lightweight Hugging Face / Ollama models compatible with scripting, translation, fact-checking, and chat.',
        'Tap the floating “Specialist” button anytime to ask questions powered by your local model or the offline knowledge engine.',
      ],
    },
    {
      title: '6. Privacy, Backups & Policy Compliance',
      summary: 'Local storage keeps you in control while ensuring alignment with Google and third-party policies.',
      points: [
        'History, settings, API keys, and backup snapshots stay strictly inside local IndexedDB on your device.',
        'Create restore points before big edits and export JSON files for portable backups.',
        'Compliance: use original or licensed scripts, never impersonate real individuals without consent, and disclose synthetic audio where required.',
      ],
    },
  ],
  zh: [
    {
      title: '1. 快速上手与导航',
      summary: 'DUVI VOXPOD 将 AI 语音合成、智能播客脚本与离线声景混音集成于隐私优先的工作台。',
      points: [
        '顶部栏提供极简图标番茄计时器、深浅色模式切换以及西班牙语 / 英语 / 中文即时切换。',
        '点击矩形波形横幅上的眼睛图标可隐藏或恢复横幅（偏好自动保存至 IndexedDB）。',
        '桌面端使用左侧导航，移动端底部导航栏采用 60% 不透明度毛玻璃设计。',
      ],
    },
    {
      title: '2. VOX 工作室与制作套件',
      summary: '撰写、校对、翻译并生成可导出的无损 16-bit PCM WAV 语音。',
      points: [
        '支持 5 种音色与 5 种情绪风格（中性、欢快、耳语、专业、叙事）。',
        '可插入导演标记：[停顿]、[笑声]、[叹气]、[重音]、[换气]、[放慢]、[收尾]。',
        '内置 6 套原创免版权模板、实时字数与时长估算（130 / 155 / 180 词/分）及缩写发音替换工具。',
      ],
    },
    {
      title: '3. DuviPod AI 播客脚本',
      summary: '根据主题、受众与目标时长快速生成结构化节目脚本。',
      points: [
        '支持单人专栏、双人访谈、执行摘要、深度解析、纪实叙事 5 种形式。',
        '可设置目标听众、5–90 分钟时长或直接选用内置原创灵感选题。',
        '支持导出 .TXT 或 .MD，或复制至 VOX 工作室继续配音。',
      ],
    },
    {
      title: '4. Atmos 离线环境混音台',
      summary: '完全在浏览器本地通过 Web Audio API 实时合成，零外部素材依赖。',
      points: [
        '自由调节禅意细雨、爵士咖啡、Lofi 专注与森林微风，或一键应用 5 种专业场景预设。',
        '配备主音量控制与 5 / 15 / 30 分钟定时淡出关闭功能。',
        '纯程序化音频合成，不含第三方版权循环采样，离线环境下随时可用。',
      ],
    },
    {
      title: '5. 多 API、本地模型与专家助手',
      summary: '默认本地优先，并在需要时自动回退至已配置的云端接口。',
      points: [
        '回退顺序：OpenManus 本地 → OpenRouter → Gemini → Claude → OpenAI 及其他已启用槽位。',
        'OpenManus 本地提供已核实的 Hugging Face / Ollama 轻量兼容模型清单。',
        '点击右下角“应用专家”即可通过本地模型或内置离线知识引擎获取操作与创作建议。',
      ],
    },
    {
      title: '6. 隐私保护、备份与合规规范',
      summary: '数据完全留在你的设备上，并符合 Google 与第三方版权政策。',
      points: [
        '历史记录、设置、API 密钥与备份快照均仅保存在本地 IndexedDB。',
        '建议定期创建还原点并导出 JSON 备份文件。',
        '合规要求：请使用原创或已授权脚本，未经许可不得冒充真人声音，并按平台要求披露合成音频。',
      ],
    },
  ],
};

const AppManualPanel: React.FC<AppManualPanelProps> = ({ lang, t, onHaptic }) => {
  const [pageIdx, setPageIdx] = useState(0);
  const pages = MANUAL_PAGES[lang] || MANUAL_PAGES.es;
  const total = pages.length;
  const safeIdx = Math.min(pageIdx, total - 1);
  const activePage = pages[safeIdx];

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl studio-accent-soft studio-accent-text shrink-0">
            <BookOpen size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black">{t.manualTitle}</h3>
            <p className="text-xs studio-muted mt-0.5">{t.manualSubtitle}</p>
          </div>
        </div>
        <span className="text-xs font-bold studio-muted tabular-nums">
          {lang === 'zh'
            ? `${t.manualPageLabel} ${safeIdx + 1} / ${total}`
            : `${t.manualPageLabel} ${safeIdx + 1} / ${total}`}
        </span>
      </div>

      {/* Active manual page */}
      <article className="studio-soft rounded-2xl p-6 space-y-4 min-h-[240px]">
        <h4 className="text-base sm:text-lg font-black studio-accent-text">
          {activePage.title}
        </h4>
        <p className="text-sm leading-relaxed">{activePage.summary}</p>
        <ul className="space-y-2.5 text-xs sm:text-sm studio-muted list-disc list-inside leading-relaxed">
          {activePage.points.map((pt, idx) => (
            <li key={idx}>{pt}</li>
          ))}
        </ul>
      </article>

      {/* Pagination controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={safeIdx === 0}
          onClick={() => {
            onHaptic();
            setPageIdx((p) => Math.max(0, p - 1));
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl studio-soft text-xs font-bold disabled:opacity-40 transition-opacity"
        >
          <ChevronLeft size={15} />
          <span>{t.manualPrev}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {pages.map((pg, idx) => (
            <button
              key={pg.title}
              type="button"
              onClick={() => {
                onHaptic();
                setPageIdx(idx);
              }}
              className={`w-8 h-8 rounded-xl text-xs font-bold tabular-nums transition-colors ${
                idx === safeIdx ? 'studio-accent-bg' : 'studio-soft studio-muted hover:opacity-100'
              }`}
              aria-label={`${t.manualPageLabel} ${idx + 1}`}
              aria-current={idx === safeIdx ? 'page' : undefined}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={safeIdx === total - 1}
          onClick={() => {
            onHaptic();
            setPageIdx((p) => Math.min(total - 1, p + 1));
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl studio-accent-bg text-xs font-bold disabled:opacity-40 transition-opacity"
        >
          <span>{t.manualNext}</span>
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

export default AppManualPanel;

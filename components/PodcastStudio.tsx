import React, { useMemo, useState } from 'react';
import { BookOpen, Copy, Download, ListOrdered, Mic2, Radio } from 'lucide-react';
import { GroundingSource, Language, PodcastFormatId } from '../types';
import { Translations } from '../services/i18n';

interface PodcastStudioProps {
  topic: string;
  onChangeTopic: (v: string) => void;
  duration: number;
  onChangeDuration: (v: number) => void;
  format: PodcastFormatId;
  onChangeFormat: (v: PodcastFormatId) => void;
  audience: string;
  onChangeAudience: (v: string) => void;
  lang: Language;
  script: string;
  sources: GroundingSource[];
  isProcessing: boolean;
  onGenerate: () => void;
  onSendToVox?: (script: string) => void;
  t: Translations;
  onNotify: (type: 'info' | 'success' | 'warning' | 'error', text: string) => void;
  onHaptic: () => void;
}

const STARTERS: Record<Language, string[]> = {
  es: [
    'Cómo diseñar hábitos creativos sostenibles sin agotamiento',
    'Acústica cotidiana: por qué el sonido transforma la concentración',
    'Guía práctica para lanzar tu primer podcast independiente',
    'Historia de la tipografía y el diseño limpio en productos digitales',
    'Productividad local-first: privacidad real en herramientas diarias',
    'Principios de narrativa oral para captar atención en 30 segundos',
    'Modelos de lenguaje ligeros en casa: ventajas y límites reales',
    'Cómo preparar un guión bilingüe para audiencias globales',
  ],
  en: [
    'Designing sustainable creative habits without burnout',
    'Everyday acoustics: how ambient sound shapes deep focus',
    'Practical roadmap for launching your first indie podcast',
    'Clean typography and minimalist craft in modern digital tools',
    'Local-first workflows: protecting privacy in everyday apps',
    'Oral storytelling principles for hooking listeners in 30 seconds',
    'Running lightweight language models at home: real pros and limits',
    'Writing bilingual scripts for global audio audiences',
  ],
  zh: [
    '如何建立可持续的创作习惯而避免倦怠',
    '日常声学：环境音如何提升深度专注力',
    '独立创作者启动第一档播客的实用路线图',
    '现代数字产品中的极简排版与设计美学',
    '本地优先工作流：保护日常工具中的隐私安全',
    '30 秒抓住听众注意力的口语叙事原则',
    '在本地电脑运行轻量语言模型的优势与边界',
    '面向全球听众编写双语音频脚本的方法',
  ],
};

const PodcastStudio: React.FC<PodcastStudioProps> = ({
  topic,
  onChangeTopic,
  duration,
  onChangeDuration,
  format,
  onChangeFormat,
  audience,
  onChangeAudience,
  lang,
  script,
  sources,
  isProcessing,
  onGenerate,
  onSendToVox,
  t,
  onNotify,
  onHaptic,
}) => {
  const [copied, setCopied] = useState(false);
  const [showNotes, setShowNotes] = useState('');

  const formats: Array<{ id: PodcastFormatId; label: string }> = [
    { id: 'solo', label: t.podFormatSolo },
    { id: 'interview', label: t.podFormatInterview },
    { id: 'brief', label: t.podFormatBrief },
    { id: 'deepDive', label: t.podFormatDeepDive },
    { id: 'story', label: t.podFormatStory },
  ];

  const starters = STARTERS[lang] || STARTERS.es;

  const scriptStats = useMemo(() => {
    const trimmed = script.trim();
    if (!trimmed) return null;
    const words = trimmed.split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 150));
    return { words, mins };
  }, [script]);

  const handleCopyScript = async () => {
    onHaptic();
    if (!script) return;
    try {
      await navigator.clipboard.writeText(script);
      setCopied(true);
      onNotify('success', t.copied);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('error', t.pasteError);
    }
  };

  const handleDownload = (ext: 'txt' | 'md') => {
    onHaptic();
    if (!script) return;
    const content =
      ext === 'md'
        ? `# ${topic || 'DuviPod Episode'}\n\n- Format: ${format}\n- Duration: ${duration} min\n${audience ? `- Audience: ${audience}\n` : ''}\n---\n\n${script}`
        : script;
    const mime = ext === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `duvipod-script-${new Date().toISOString().slice(0, 10)}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleBuildShowNotes = async () => {
    onHaptic();
    if (!script.trim()) return;
    const step1 = 0;
    const step2 = Math.max(1, Math.round(duration * 0.15));
    const step3 = Math.max(step2 + 1, Math.round(duration * 0.5));
    const step4 = Math.max(step3 + 1, Math.round(duration * 0.85));
    const fmt = (m: number) => `${m.toString().padStart(2, '0')}:00`;
    const notes = [
      `${topic || 'DUVI VOXPOD Episode'}`,
      audience ? `Audience: ${audience}` : '',
      `Format: ${format} · ~${duration} min`,
      '',
      'Chapters:',
      `${fmt(step1)} - Intro & Hook`,
      `${fmt(step2)} - Core Context`,
      `${fmt(step3)} - Deep Dive & Examples`,
      `${fmt(step4)} - Takeaways & Outro`,
      '',
      lang === 'zh'
        ? '声明：本集脚本由 DUVI VOXPOD 辅助创作，音频发布时请按平台政策披露合成内容。'
        : lang === 'en'
          ? 'Disclosure: Drafted with DUVI VOXPOD (JAMKAI STUDIO). Disclose synthetic audio where required by platform policy.'
          : 'Aviso: Guión asistido con DUVI VOXPOD (JAMKAI STUDIO). Declara el uso de audio sintético según las políticas de la plataforma.',
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');
    setShowNotes(notes);
    try {
      await navigator.clipboard.writeText(notes);
      onNotify('success', t.podShowNotesCopied);
    } catch {
      // Displayed visually even if clipboard unavailable
    }
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 pb-8">
      <div className="lg:col-span-1 space-y-6">
        <div className="glass-panel p-6 sm:p-8 rounded-[2.5rem] space-y-5">
          <h2 className="text-2xl font-black">
            DUVIPOD <span className="studio-accent-text font-black">AI</span>
          </h2>
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest studio-muted block">
              {t.podTopicLabel}
            </label>
            <input
              value={topic}
              onChange={(e) => onChangeTopic(e.target.value)}
              placeholder={t.podTopicPlaceholder}
              className="w-full studio-input rounded-2xl px-4 py-3.5 text-sm font-semibold"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest studio-muted block">
              {t.podFormatLabel}
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {formats.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    onHaptic();
                    onChangeFormat(f.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold text-left border transition-all ${
                    format === f.id ? 'studio-accent-soft' : 'studio-soft studio-muted'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest studio-muted block">
              {t.podAudienceLabel}
            </label>
            <input
              value={audience}
              onChange={(e) => onChangeAudience(e.target.value)}
              placeholder={t.podAudiencePlaceholder}
              className="w-full studio-input rounded-2xl px-4 py-2.5 text-xs font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest studio-muted block tabular-nums">
              {t.podDurationLabel} ({duration} {t.statsMinutes})
            </label>
            <input
              type="range"
              min="5"
              max="90"
              step="5"
              value={duration}
              onChange={(e) => onChangeDuration(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500"
            />
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => {
              onHaptic();
              onGenerate();
            }}
            className="w-full py-4 studio-accent-bg rounded-2xl font-black text-xs sm:text-sm glow-button disabled:opacity-50"
          >
            {isProcessing ? t.podResearching : t.podGenerate}
          </button>
        </div>

        {/* Original Episode Starters */}
        <div className="glass-panel p-5 rounded-3xl space-y-2.5">
          <h3 className="text-xs font-black uppercase tracking-widest studio-muted">
            {t.podStartersTitle}
          </h3>
          <div className="space-y-1.5">
            {starters.map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => {
                  onHaptic();
                  onChangeTopic(idea);
                }}
                className="w-full text-left px-3 py-2 rounded-xl studio-soft text-xs font-medium studio-muted hover:opacity-100 transition-opacity leading-snug"
              >
                {idea}
              </button>
            ))}
          </div>
        </div>

        {sources.length > 0 && (
          <div className="glass-panel p-6 rounded-3xl space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest studio-muted flex items-center gap-2">
              <BookOpen size={14} />
              <span>{t.podSources}</span>
            </h3>
            <div className="space-y-2">
              {sources.map((s, i) => (
                <a
                  key={i}
                  href={s.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs studio-accent-text hover:underline truncate"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-2 glass-panel rounded-[2.5rem] p-6 sm:p-8 min-h-[360px] flex flex-col">
        {script ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
              {scriptStats ? (
                <span className="text-xs studio-muted font-bold tabular-nums">
                  {t.voxWords}: {scriptStats.words} · {t.podReadStats}: ~{scriptStats.mins}{' '}
                  {t.statsMinutes}
                </span>
              ) : (
                <span />
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleBuildShowNotes}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl studio-soft text-xs font-bold"
                >
                  <ListOrdered size={13} />
                  <span>{t.podShowNotesBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('txt')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl studio-soft text-xs font-bold"
                >
                  <Download size={13} />
                  <span>{t.podExportTxt}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('md')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl studio-soft text-xs font-bold"
                >
                  <Download size={13} />
                  <span>{t.podExportMd}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyScript}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl studio-soft text-xs font-bold"
                >
                  <Copy size={13} />
                  <span>{copied ? t.copied : t.copyScript}</span>
                </button>
                {onSendToVox && (
                  <button
                    type="button"
                    onClick={() => {
                      onHaptic();
                      if (!script.trim()) return;
                      onSendToVox(script);
                      onNotify('success', t.podSentToVoxMsg);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl studio-accent-bg text-xs font-bold glow-button"
                  >
                    <Mic2 size={13} />
                    <span>{t.podSendToVox}</span>
                  </button>
                )}
              </div>
            </div>
            {showNotes && (
              <div className="mb-4 studio-soft rounded-2xl p-4 space-y-2">
                <p className="text-xs font-black uppercase tracking-wider studio-accent-text">
                  {t.podShowNotesTitle}
                </p>
                <pre className="whitespace-pre-wrap font-sans text-xs studio-muted leading-relaxed">
                  {showNotes}
                </pre>
              </div>
            )}
            <pre className="whitespace-pre-wrap font-sans leading-loose text-sm sm:text-base flex-1 overflow-y-auto custom-scrollbar">
              {script}
            </pre>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center studio-muted text-center py-12">
            <Radio size={64} className="mb-4 opacity-40" />
            <p className="font-bold text-xs tracking-wide">{t.podEmpty}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PodcastStudio;

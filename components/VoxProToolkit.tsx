import React, { useMemo, useState } from 'react';
import { AlertCircle, Download, Replace, ShieldCheck, Trash2, Wand2 } from 'lucide-react';
import { Language } from '../types';
import { Translations } from '../services/i18n';

interface VoxProToolkitProps {
  text: string;
  onChangeText: (next: string) => void;
  lang: Language;
  t: Translations;
  onNotify: (type: 'info' | 'success' | 'warning' | 'error', msg: string) => void;
  onHaptic: () => void;
}

interface TemplateItem {
  id: string;
  label: string;
  body: string;
}

const TEMPLATES: Record<Language, TemplateItem[]> = {
  es: [
    {
      id: 'intro',
      label: 'Intro Podcast',
      body: '[Respiro] Bienvenidos a un nuevo episodio. [Pausa] Hoy exploramos una idea práctica que puede transformar tu rutina creativa sin complicaciones. [Énfasis] Quédate hasta el final para llevarte tres pasos accionables.',
    },
    {
      id: 'doc',
      label: 'Documental',
      body: '[Lento] En las primeras horas del amanecer, el silencio revela lo que el ruido cotidiano oculta. [Pausa] Durante décadas, investigadores y artesanos han observado cómo la paciencia moldea los resultados duraderos. [Cierre]',
    },
    {
      id: 'elearn',
      label: 'Micro-Lección',
      body: 'Objetivo de hoy: estructurar un mensaje claro en tres bloques. [Pausa] Primero, presenta el contexto. Segundo, explica el concepto con un ejemplo breve. Tercero, resume la acción principal para tu audiencia.',
    },
    {
      id: 'spot',
      label: 'Anuncio 30s',
      body: '[Énfasis] Convierte tus ideas en audio profesional en cuestión de minutos. [Pausa] Escribe tu guión, elige el tono ideal y exporta en calidad WAV lista para publicar. Empieza hoy mismo con tu propio proyecto.',
    },
    {
      id: 'calm',
      label: 'Relajación',
      body: '[Lento] Inhala suavemente por la nariz... [Pausa] mantén el aire un instante... y suelta toda la tensión al exhalar. [Respiro] Permite que tu mente descanse en este momento de calma.',
    },
    {
      id: 'demo',
      label: 'Demo Producto',
      body: 'Así funciona nuestro flujo de trabajo en tres pasos: redacta tu contenido, ajusta el ritmo y la emoción, y descarga tu pista maestra sin perder tiempo en configuraciones complejas. [Cierre]',
    },
  ],
  en: [
    {
      id: 'intro',
      label: 'Podcast Intro',
      body: '[Breath] Welcome back to the show. [Pause] Today we unpack one practical idea that simplifies your creative workflow. [Emphasis] Stay until the end for three actionable takeaways you can apply right away.',
    },
    {
      id: 'doc',
      label: 'Documentary',
      body: '[Slow] In the quiet hours before sunrise, subtle details emerge that the rush of daytime hides. [Pause] Across generations, builders and researchers have learned that steady patience shapes lasting work. [Outro]',
    },
    {
      id: 'elearn',
      label: 'Micro-Lesson',
      body: 'Today’s goal is to structure a clear message in three beats. [Pause] First, frame the context. Second, illustrate the idea with one crisp example. Third, close with a single memorable action.',
    },
    {
      id: 'spot',
      label: '30s Ad Spot',
      body: '[Emphasis] Turn written drafts into polished studio audio in minutes. [Pause] Shape your script, select the right vocal tone, and export clean WAV audio ready to publish. Start creating today.',
    },
    {
      id: 'calm',
      label: 'Mindfulness',
      body: '[Slow] Breathe in gently through your nose... [Pause] hold for one calm second... and release every bit of tension as you exhale. [Breath] Let your focus settle into this quiet space.',
    },
    {
      id: 'demo',
      label: 'Product Demo',
      body: 'Here is how the workflow comes together in three steps: draft your copy, dial in pacing and tone, and export a clean master file without wrestling with complex setups. [Outro]',
    },
  ],
  zh: [
    {
      id: 'intro',
      label: '播客开场',
      body: '[换气] 欢迎收听本期节目。[停顿] 今天我们将聊一个简单却高效的方法，帮助你的创作流程更加顺畅。[重音] 听到最后，你会收获三个立即可用的行动建议。',
    },
    {
      id: 'doc',
      label: '纪录片旁白',
      body: '[放慢] 清晨的第一缕光线落下时，喧嚣背后隐藏的细节渐渐显现。[停顿] 多年来，无数研究者与匠人证明，耐心往往决定了作品能走多远。[收尾]',
    },
    {
      id: 'elearn',
      label: '微课程',
      body: '本节目标：用三段式结构讲清一个核心观点。[停顿] 第一步交代背景，第二步给出简洁案例，第三步用一句话总结行动要点。',
    },
    {
      id: 'spot',
      label: '30秒宣传',
      body: '[重音] 让文字在几分钟内化作清晰动人的专业音频。[停顿] 编写文稿、选择情绪风格并导出无损 WAV，立即开启你的原创声音项目。',
    },
    {
      id: 'calm',
      label: '放松引导',
      body: '[放慢] 轻轻吸气……[停顿] 停留片刻……在缓慢呼气中释放肩颈的紧绷。[换气] 让思绪回到当下的宁静里。',
    },
    {
      id: 'demo',
      label: '产品演示',
      body: '整个流程只需三步：输入文稿、调整语速与语气、导出母带级 WAV 音频，无需繁琐参数即可完成制作。[收尾]',
    },
  ],
};

const VoxProToolkit: React.FC<VoxProToolkitProps> = ({
  text,
  onChangeText,
  lang,
  t,
  onNotify,
  onHaptic,
}) => {
  const [wpm, setWpm] = useState<130 | 155 | 180>(155);
  const [findTerm, setFindTerm] = useState('');
  const [replaceTerm, setReplaceTerm] = useState('');

  const { words, chars, durationLabel, sentenceCount, avgWords, hasLongSentence } = useMemo(() => {
    const trimmed = text.trim();
    const cjkMatches = trimmed.match(/[\u4e00-\u9fff]/g) || [];
    const latinWords = trimmed
      .replace(/[\u4e00-\u9fff]/g, ' ')
      .split(/\s+/)
      .filter(Boolean).length;
    const totalWords = latinWords + cjkMatches.length;
    const secs = Math.round((totalWords / wpm) * 60);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    const sentences = trimmed
      .split(/[.!?。！？]+/)
      .map((part) => part.trim())
      .filter(Boolean);
    const sc = sentences.length;
    const avg = sc > 0 ? Math.round(totalWords / sc) : 0;
    const longFound = sentences.some((part) => {
      const partWords = part.split(/\s+/).filter(Boolean).length;
      return partWords > 32;
    });
    return {
      words: totalWords,
      chars: text.length,
      durationLabel: `${m}:${s.toString().padStart(2, '0')}`,
      sentenceCount: sc,
      avgWords: avg,
      hasLongSentence: longFound,
    };
  }, [text, wpm]);

  const handleCleanScript = () => {
    onHaptic();
    if (!text.trim()) return;
    const cleaned = text
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/\u2014|\u2013/g, ', ')
      .replace(/^[•\-*]\s+/gm, '')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    onChangeText(cleaned);
    onNotify('success', t.voxCleanedMsg);
  };

  const templates = TEMPLATES[lang] || TEMPLATES.es;
  const extraTags = [t.tagEmphasis, t.tagBreath, t.tagSlow, t.tagOutro];

  const handleApplyReplace = () => {
    onHaptic();
    if (!findTerm) return;
    const escaped = findTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'gi');
    const updated = text.replace(regex, replaceTerm);
    if (updated !== text) {
      onChangeText(updated);
      onNotify('success', t.voxReplaceDone);
    }
    setFindTerm('');
    setReplaceTerm('');
  };

  const handleExportTxt = () => {
    onHaptic();
    if (!text.trim()) {
      onNotify('warning', t.needText);
      return;
    }
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `duvivox-script-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-black uppercase tracking-wider">{t.voxToolkitTitle}</h3>
        <div className="flex flex-wrap items-center gap-3 text-xs studio-muted tabular-nums">
          <span>
            {t.voxWords}: <strong className="studio-accent-text">{words}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {t.voxChars}: <strong>{chars}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {t.voxSentences}: <strong>{sentenceCount}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {t.voxAvgWords}: <strong>{avgWords}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {t.voxEstDuration}: <strong className="studio-accent-text">{durationLabel}</strong>
          </span>
        </div>
      </div>

      {hasLongSentence && (
        <div className="flex items-center gap-2 text-[11px] text-amber-300 studio-soft rounded-xl px-3 py-2">
          <AlertCircle size={13} className="shrink-0" />
          <span>{t.voxLongSentenceTip}</span>
        </div>
      )}

      {/* WPM Pace Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { val: 130, label: t.voxPaceSlow },
              { val: 155, label: t.voxPaceNormal },
              { val: 180, label: t.voxPaceFast },
            ] as const
          ).map((pace) => (
            <button
              key={pace.val}
              type="button"
              onClick={() => {
                onHaptic();
                setWpm(pace.val);
              }}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                wpm === pace.val ? 'studio-accent-bg border-transparent' : 'studio-soft studio-muted'
              }`}
            >
              {pace.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCleanScript}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-soft text-[11px] font-bold"
          >
            <Wand2 size={13} />
            <span>{t.voxCleanScript}</span>
          </button>
          <button
            type="button"
            onClick={handleExportTxt}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-soft text-[11px] font-bold"
          >
            <Download size={13} />
            <span>{t.voxExportTxt}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onHaptic();
              onChangeText('');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-soft text-[11px] font-bold text-rose-400"
          >
            <Trash2 size={13} />
            <span>{t.voxClearDraft}</span>
          </button>
        </div>
      </div>

      {/* Extra Vocal Direction Tags */}
      <div className="space-y-2">
        <p className="text-[11px] font-bold studio-muted">{t.voxMoreTagsTitle}</p>
        <div className="flex flex-wrap gap-2">
          {extraTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                onHaptic();
                onChangeText(`${text}${text ? ' ' : ''}${tag}`);
              }}
              className="px-3 py-1.5 rounded-xl studio-soft text-[11px] font-bold studio-accent-text hover:opacity-90"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Original Copyright-Free Script Templates */}
      <div className="space-y-2">
        <p className="text-[11px] font-bold studio-muted">{t.voxTemplatesTitle}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => {
                onHaptic();
                onChangeText(tpl.body);
              }}
              className="px-3 py-2 rounded-xl studio-soft text-xs font-bold text-left hover:opacity-95 transition-opacity truncate"
            >
              {tpl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pronunciation Find & Replace */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2">
        <input
          type="text"
          value={findTerm}
          onChange={(e) => setFindTerm(e.target.value)}
          placeholder={t.voxReplaceFind}
          className="studio-input rounded-xl px-3 py-2 text-xs"
        />
        <input
          type="text"
          value={replaceTerm}
          onChange={(e) => setReplaceTerm(e.target.value)}
          placeholder={t.voxReplaceWith}
          className="studio-input rounded-xl px-3 py-2 text-xs"
        />
        <button
          type="button"
          onClick={handleApplyReplace}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl studio-accent-bg text-xs font-bold whitespace-nowrap"
        >
          <Replace size={13} />
          <span>{t.voxReplaceApply}</span>
        </button>
      </div>

      {/* Google Policy & Copyright Compliance Strip */}
      <div className="flex items-start gap-2 text-[11px] studio-muted pt-3 border-t border-white/10 leading-relaxed">
        <ShieldCheck size={14} className="text-emerald-400 shrink-0 mt-0.5" />
        <p>{t.voxPolicyNote}</p>
      </div>
    </section>
  );
};

export default VoxProToolkit;

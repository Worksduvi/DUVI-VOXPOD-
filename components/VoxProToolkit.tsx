import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ClipboardCheck,
  Download,
  FlipHorizontal2,
  Minus,
  MonitorPlay,
  Pause,
  Play,
  Plus,
  Replace,
  RotateCcw,
  ShieldCheck,
  Subtitles,
  Trash2,
  Wand2,
  X,
} from 'lucide-react';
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

type TemplatePack = 'classic' | 'new';
type PackFilter = 'all' | TemplatePack;

interface TemplateItem {
  id: string;
  label: string;
  body: string;
  pack: TemplatePack;
}

const TEMPLATES: Record<Language, TemplateItem[]> = {
  es: [
    {
      id: 'intro',
      label: 'Intro Podcast',
      pack: 'classic',
      body: '[Respiro] Bienvenidos a un nuevo episodio. [Pausa] Hoy exploramos una idea práctica que puede transformar tu rutina creativa sin complicaciones. [Énfasis] Quédate hasta el final para llevarte tres pasos accionables.',
    },
    {
      id: 'doc',
      label: 'Documental',
      pack: 'classic',
      body: '[Lento] En las primeras horas del amanecer, el silencio revela lo que el ruido cotidiano oculta. [Pausa] Durante décadas, investigadores y artesanos han observado cómo la paciencia moldea los resultados duraderos. [Cierre]',
    },
    {
      id: 'elearn',
      label: 'Micro-Lección',
      pack: 'classic',
      body: 'Objetivo de hoy: estructurar un mensaje claro en tres bloques. [Pausa] Primero, presenta el contexto. Segundo, explica el concepto con un ejemplo breve. Tercero, resume la acción principal para tu audiencia.',
    },
    {
      id: 'spot',
      label: 'Anuncio 30s',
      pack: 'classic',
      body: '[Énfasis] Convierte tus ideas en audio profesional en cuestión de minutos. [Pausa] Escribe tu guión, elige el tono ideal y exporta en calidad WAV lista para publicar. Empieza hoy mismo con tu propio proyecto.',
    },
    {
      id: 'calm',
      label: 'Relajación',
      pack: 'classic',
      body: '[Lento] Inhala suavemente por la nariz... [Pausa] mantén el aire un instante... y suelta toda la tensión al exhalar. [Respiro] Permite que tu mente descanse en este momento de calma.',
    },
    {
      id: 'demo',
      label: 'Demo Producto',
      pack: 'classic',
      body: 'Así funciona nuestro flujo de trabajo en tres pasos: redacta tu contenido, ajusta el ritmo y la emoción, y descarga tu pista maestra sin perder tiempo en configuraciones complejas. [Cierre]',
    },
    {
      id: 'reel',
      label: 'Gancho Reel 15s',
      pack: 'new',
      body: '[Énfasis] ¿Sabías que los primeros tres segundos deciden si tu video se ve completo? [Pausa] Empieza con una pregunta directa, corta todo relleno y cierra con una sola idea memorable. [Cierre]',
    },
    {
      id: 'story',
      label: 'Storytelling Corto',
      pack: 'new',
      body: '[Respiro] Cuando empecé este proyecto, solo tenía un cuaderno y una grabadora sencilla. [Pausa] Cada error me enseñó a simplificar el proceso hasta lograr un sonido limpio y propio. [Énfasis] Lo constante siempre supera a lo perfecto.',
    },
    {
      id: 'news',
      label: 'Boletín Rápido',
      pack: 'new',
      body: 'Resumen del día en sesenta segundos. [Pausa] Primero, revisamos las novedades clave en herramientas creativas digitales. Segundo, compartimos una recomendación práctica para ahorrar tiempo en edición. [Cierre]',
    },
    {
      id: 'tutorial',
      label: 'Tutorial Paso a Paso',
      pack: 'new',
      body: 'Guía rápida para mejorar tus grabaciones desde casa. [Pausa] Paso uno: elige un espacio con cortinas o alfombra. Paso dos: mantén distancia estable del micrófono. Paso tres: revisa el volumen antes de exportar.',
    },
    {
      id: 'motivation',
      label: 'Nota Motivacional',
      pack: 'new',
      body: '[Lento] No necesitas tener todo resuelto para publicar tu primer episodio. [Pausa] Basta con dar un paso honesto hoy, escuchar lo que puedes mejorar y volver mañana con la misma energía. [Respiro]',
    },
    {
      id: 'qa',
      label: 'Respuesta Q&A',
      pack: 'new',
      body: '[Respiro] Gracias por tu pregunta. [Pausa] La clave para mantener una audiencia fiel no es grabar más horas, sino entregar claridad y valor real en cada minuto que te escuchan. [Cierre]',
    },
  ],
  en: [
    {
      id: 'intro',
      label: 'Podcast Intro',
      pack: 'classic',
      body: '[Breath] Welcome back to the show. [Pause] Today we unpack one practical idea that simplifies your creative workflow. [Emphasis] Stay until the end for three actionable takeaways you can apply right away.',
    },
    {
      id: 'doc',
      label: 'Documentary',
      pack: 'classic',
      body: '[Slow] In the quiet hours before sunrise, subtle details emerge that the rush of daytime hides. [Pause] Across generations, builders and researchers have learned that steady patience shapes lasting work. [Outro]',
    },
    {
      id: 'elearn',
      label: 'Micro-Lesson',
      pack: 'classic',
      body: 'Today’s goal is to structure a clear message in three beats. [Pause] First, frame the context. Second, illustrate the idea with one crisp example. Third, close with a single memorable action.',
    },
    {
      id: 'spot',
      label: '30s Ad Spot',
      pack: 'classic',
      body: '[Emphasis] Turn written drafts into polished studio audio in minutes. [Pause] Shape your script, select the right vocal tone, and export clean WAV audio ready to publish. Start creating today.',
    },
    {
      id: 'calm',
      label: 'Mindfulness',
      pack: 'classic',
      body: '[Slow] Breathe in gently through your nose... [Pause] hold for one calm second... and release every bit of tension as you exhale. [Breath] Let your focus settle into this quiet space.',
    },
    {
      id: 'demo',
      label: 'Product Demo',
      pack: 'classic',
      body: 'Here is how the workflow comes together in three steps: draft your copy, dial in pacing and tone, and export a clean master file without wrestling with complex setups. [Outro]',
    },
    {
      id: 'reel',
      label: '15s Reel Hook',
      pack: 'new',
      body: '[Emphasis] The first three seconds decide whether listeners stay or scroll past. [Pause] Open with a sharp question, cut unnecessary filler, and land on one clear takeaway. [Outro]',
    },
    {
      id: 'story',
      label: 'Short Storytelling',
      pack: 'new',
      body: '[Breath] When I started creating audio, all I had was a notebook and a quiet room. [Pause] Every rough draft taught me to strip away clutter until the message stood on its own. [Emphasis] Consistency always beats perfection.',
    },
    {
      id: 'news',
      label: 'Quick Briefing',
      pack: 'new',
      body: 'Here is your sixty-second creative briefing. [Pause] First, a look at fresh workflows for independent producers. Second, one practical habit that cuts editing time in half. [Outro]',
    },
    {
      id: 'tutorial',
      label: 'Step-by-Step Guide',
      pack: 'new',
      body: 'A quick checklist for cleaner voice recording at home. [Pause] Step one: pick a room with soft furnishings. Step two: keep steady mic distance. Step three: preview levels before exporting your master.',
    },
    {
      id: 'motivation',
      label: 'Daily Boost',
      pack: 'new',
      body: '[Slow] You do not need the ideal setup to share your next idea. [Pause] Start with what is on your desk today, notice what resonates, and come back tomorrow a little sharper. [Breath]',
    },
    {
      id: 'qa',
      label: 'Q&A Answer',
      pack: 'new',
      body: '[Breath] Great question from a listener. [Pause] Growing a loyal audience is rarely about longer episodes; it comes from delivering genuine clarity in every single minute. [Outro]',
    },
  ],
  zh: [
    {
      id: 'intro',
      label: '播客开场',
      pack: 'classic',
      body: '[换气] 欢迎收听本期节目。[停顿] 今天我们将聊一个简单却高效的方法，帮助你的创作流程更加顺畅。[重音] 听到最后，你会收获三个立即可用的行动建议。',
    },
    {
      id: 'doc',
      label: '纪录片旁白',
      pack: 'classic',
      body: '[放慢] 清晨的第一缕光线落下时，喧嚣背后隐藏的细节渐渐显现。[停顿] 多年来，无数研究者与匠人证明，耐心往往决定了作品能走多远。[收尾]',
    },
    {
      id: 'elearn',
      label: '微课程',
      pack: 'classic',
      body: '本节目标：用三段式结构讲清一个核心观点。[停顿] 第一步交代背景，第二步给出简洁案例，第三步用一句话总结行动要点。',
    },
    {
      id: 'spot',
      label: '30秒宣传',
      pack: 'classic',
      body: '[重音] 让文字在几分钟内化作清晰动人的专业音频。[停顿] 编写文稿、选择情绪风格并导出无损 WAV，立即开启你的原创声音项目。',
    },
    {
      id: 'calm',
      label: '放松引导',
      pack: 'classic',
      body: '[放慢] 轻轻吸气……[停顿] 停留片刻……在缓慢呼气中释放肩颈的紧绷。[换气] 让思绪回到当下的宁静里。',
    },
    {
      id: 'demo',
      label: '产品演示',
      pack: 'classic',
      body: '整个流程只需三步：输入文稿、调整语速与语气、导出母带级 WAV 音频，无需繁琐参数即可完成制作。[收尾]',
    },
    {
      id: 'reel',
      label: '15秒短视频开场',
      pack: 'new',
      body: '[重音] 前三秒决定了听众是继续听还是直接划走。[停顿] 用一个直击痛点的问题开场，删掉多余铺垫，最后只留下一个清晰结论。[收尾]',
    },
    {
      id: 'story',
      label: '微故事叙述',
      pack: 'new',
      body: '[换气] 刚开始录播客时，我只有一个笔记本和一间安静的小屋。[停顿] 每一次重录都教会我删繁就简，直到表达变得自然流畅。[重音] 持续行动永远比追求完美更重要。',
    },
    {
      id: 'news',
      label: '每日速递',
      pack: 'new',
      body: '欢迎收听六十秒创作速递。[停顿] 首先分享独立创作者最实用的声音工作流动态，其次介绍一个能显著减少后期剪辑时间的小技巧。[收尾]',
    },
    {
      id: 'tutorial',
      label: '步骤教学',
      pack: 'new',
      body: '居家录音提升清晰度只需三步。[停顿] 第一步选择有窗帘或地毯的安静空间，第二步保持稳定的麦距，第三步在导出前试听整体音量。',
    },
    {
      id: 'motivation',
      label: '灵感寄语',
      pack: 'new',
      body: '[放慢] 你不需要等一切完美才开始第一期作品。[停顿] 先把手头的一个好想法录下来，听听自己的声音，明天再稳稳前进一小步。[换气]',
    },
    {
      id: 'qa',
      label: '听众问答',
      pack: 'new',
      body: '[换气] 感谢这位听众的提问。[停顿] 留住长期听众的关键并不在于节目时长，而在于每一分钟是否都能提供清晰、真诚且有价值的内容。[收尾]',
    },
  ],
};

function stripVocalTags(raw: string): string {
  return raw
    .replace(/\[[^\]]+\]\s*/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function formatSrtTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = Math.floor(safe % 60);
  const ms = Math.round((safe - Math.floor(safe)) * 1000);
  const adjSecs = ms >= 1000 ? secs + 1 : secs;
  const adjMs = ms >= 1000 ? 0 : ms;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${(adjSecs % 60)
    .toString()
    .padStart(2, '0')},${adjMs.toString().padStart(3, '0')}`;
}

function buildSrtContent(raw: string, wpm: number, lang: Language): string {
  const clean = stripVocalTags(raw);
  if (!clean) return '';
  const chunks: string[] = [];

  if (lang === 'zh') {
    const sentences = clean
      .split(/(?<=[。！？；\n])/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const sentence of sentences) {
      if (sentence.length <= 20) {
        chunks.push(sentence);
      } else {
        for (let i = 0; i < sentence.length; i += 18) {
          chunks.push(sentence.slice(i, i + 18));
        }
      }
    }
  } else {
    const words = clean.split(/\s+/).filter(Boolean);
    const maxWords = 11;
    for (let i = 0; i < words.length; i += maxWords) {
      chunks.push(words.slice(i, i + maxWords).join(' '));
    }
  }

  let cursor = 0;
  return chunks
    .map((chunk, idx) => {
      const unitCount =
        lang === 'zh'
          ? (chunk.match(/[\u4e00-\u9fff]/g) || []).length || Math.max(1, Math.round(chunk.length / 2))
          : chunk.split(/\s+/).filter(Boolean).length;
      const duration = Math.max(1.4, (unitCount / wpm) * 60);
      const start = formatSrtTime(cursor);
      const end = formatSrtTime(cursor + duration);
      cursor += duration + 0.12;
      return `${idx + 1}\n${start} --> ${end}\n${chunk}`;
    })
    .join('\n\n');
}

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
  const [packFilter, setPackFilter] = useState<PackFilter>('all');

  // Teleprompter state
  const [teleprompterOpen, setTeleprompterOpen] = useState(false);
  const [tpPlaying, setTpPlaying] = useState(false);
  const [tpSpeed, setTpSpeed] = useState(1.0);
  const [tpFontSize, setTpFontSize] = useState(34);
  const [tpMirror, setTpMirror] = useState(false);
  const tpScrollRef = useRef<HTMLDivElement | null>(null);
  const tpScrollPosRef = useRef(0);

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

  useEffect(() => {
    if (!teleprompterOpen) {
      setTpPlaying(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTeleprompterOpen(false);
      } else if (e.code === 'Space') {
        const target = e.target as HTMLElement | null;
        const isInteractive =
          target?.tagName === 'INPUT' ||
          target?.tagName === 'TEXTAREA' ||
          target?.tagName === 'BUTTON';
        if (!isInteractive) {
          e.preventDefault();
          setTpPlaying((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [teleprompterOpen]);

  useEffect(() => {
    if (!teleprompterOpen || !tpPlaying) return;
    const el = tpScrollRef.current;
    if (!el) return;
    tpScrollPosRef.current = el.scrollTop;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.08, (now - lastTime) / 1000);
      lastTime = now;
      const pxPerSec = (wpm / 155) * tpSpeed * 44;
      tpScrollPosRef.current += pxPerSec * dt;
      el.scrollTop = tpScrollPosRef.current;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
        setTpPlaying(false);
        return;
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [teleprompterOpen, tpPlaying, tpSpeed, wpm]);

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

  const handleCopyClean = async () => {
    onHaptic();
    if (!text.trim()) {
      onNotify('warning', t.needText);
      return;
    }
    const clean = stripVocalTags(text);
    try {
      await navigator.clipboard.writeText(clean);
      onNotify('success', t.voxCopiedClean);
    } catch {
      onNotify('warning', t.needText);
    }
  };

  const handleExportSrt = () => {
    onHaptic();
    if (!text.trim()) {
      onNotify('warning', t.needText);
      return;
    }
    const srt = buildSrtContent(text, wpm, lang);
    if (!srt) {
      onNotify('warning', t.needText);
      return;
    }
    const blob = new Blob([srt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `duvivox-captions-${new Date().toISOString().slice(0, 10)}.srt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify('success', t.voxSrtExported);
  };

  const handleOpenTeleprompter = () => {
    onHaptic();
    if (!text.trim()) {
      onNotify('warning', t.needText);
      return;
    }
    tpScrollPosRef.current = 0;
    setTpPlaying(false);
    setTeleprompterOpen(true);
  };

  const handleResetTeleprompter = () => {
    onHaptic();
    setTpPlaying(false);
    tpScrollPosRef.current = 0;
    if (tpScrollRef.current) {
      tpScrollRef.current.scrollTop = 0;
    }
  };

  const allTemplates = TEMPLATES[lang] || TEMPLATES.es;
  const templates = useMemo(
    () =>
      packFilter === 'all'
        ? allTemplates
        : allTemplates.filter((item) => item.pack === packFilter),
    [allTemplates, packFilter]
  );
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

      {/* WPM Pace Selector & Action Tools */}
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
            onClick={handleOpenTeleprompter}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-accent-bg text-[11px] font-bold"
          >
            <MonitorPlay size={13} />
            <span>{t.voxTeleprompterBtn}</span>
          </button>
          <button
            type="button"
            onClick={handleCopyClean}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-soft text-[11px] font-bold"
          >
            <ClipboardCheck size={13} />
            <span>{t.voxCopyClean}</span>
          </button>
          <button
            type="button"
            onClick={handleExportSrt}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-soft text-[11px] font-bold"
          >
            <Subtitles size={13} />
            <span>{t.voxExportSrt}</span>
          </button>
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

      {/* Original Copyright-Free Script Templates & New Content Pack */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold studio-muted">{t.voxTemplatesTitle}</p>
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'all', label: t.voxPackAll },
                { id: 'classic', label: t.voxPackClassic },
                { id: 'new', label: t.voxPackNew },
              ] as const
            ).map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  onHaptic();
                  setPackFilter(filter.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                  packFilter === filter.id
                    ? 'studio-accent-bg'
                    : 'studio-soft studio-muted hover:opacity-90'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => {
                onHaptic();
                onChangeText(tpl.body);
              }}
              className="px-3 py-2 rounded-xl studio-soft text-xs font-bold text-left hover:opacity-95 transition-opacity flex items-center justify-between gap-2"
            >
              <span className="truncate">{tpl.label}</span>
              {tpl.pack === 'new' && (
                <span className="shrink-0 px-1.5 py-0.5 rounded-md studio-accent-bg text-[9px] font-black uppercase tracking-wider">
                  {t.voxPackNewBadge}
                </span>
              )}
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

      {/* Live Teleprompter Portal Modal */}
      {teleprompterOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.voxTeleprompterTitle}
            className="fixed inset-0 z-[96] bg-black/90 backdrop-blur-md flex flex-col text-white"
          >
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 border-b border-white/10 bg-black/60">
              <div className="flex items-center gap-2">
                <MonitorPlay size={18} className="studio-accent-text" />
                <span className="text-xs sm:text-sm font-black uppercase tracking-wider">
                  {t.voxTeleprompterTitle}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onHaptic();
                    setTpPlaying((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl studio-accent-bg text-xs font-bold"
                >
                  {tpPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span>{tpPlaying ? t.pause : t.start}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetTeleprompter}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
                  title={t.reset}
                >
                  <RotateCcw size={14} />
                  <span className="hidden sm:inline">{t.reset}</span>
                </button>

                <label className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-white/10 text-[11px] font-bold">
                  <span className="text-white/75">{t.voxTeleprompterSpeed}</span>
                  <input
                    type="range"
                    min={0.5}
                    max={2}
                    step={0.1}
                    value={tpSpeed}
                    onChange={(e) => setTpSpeed(Number(e.target.value))}
                    className="w-20 accent-violet-400"
                  />
                  <span className="tabular-nums w-8 text-right">{tpSpeed.toFixed(1)}x</span>
                </label>

                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-white/10 text-[11px] font-bold">
                  <span className="text-white/75 hidden sm:inline mr-1">
                    {t.voxTeleprompterSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTpFontSize((s) => Math.max(20, s - 4))}
                    className="p-1 rounded-lg hover:bg-white/15"
                    aria-label="-"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="tabular-nums w-7 text-center">{tpFontSize}</span>
                  <button
                    type="button"
                    onClick={() => setTpFontSize((s) => Math.min(64, s + 4))}
                    className="p-1 rounded-lg hover:bg-white/15"
                    aria-label="+"
                  >
                    <Plus size={13} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onHaptic();
                    setTpMirror((m) => !m);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    tpMirror ? 'studio-accent-bg' : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <FlipHorizontal2 size={14} />
                  <span className="hidden sm:inline">{t.voxTeleprompterMirror}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onHaptic();
                    setTeleprompterOpen(false);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500/20 text-rose-200 hover:bg-rose-500/30 text-xs font-bold"
                  aria-label={t.close}
                >
                  <X size={15} />
                  <span className="hidden sm:inline">{t.close}</span>
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[30%] h-0.5 bg-violet-400/50 z-10"
              />
              <div
                ref={tpScrollRef}
                onScroll={(e) => {
                  tpScrollPosRef.current = e.currentTarget.scrollTop;
                }}
                className="h-full overflow-y-auto px-6 sm:px-14 md:px-24 custom-scrollbar"
              >
                <div
                  className={`max-w-4xl mx-auto py-[28vh] font-bold leading-relaxed whitespace-pre-wrap transition-transform duration-200 ${
                    tpMirror ? '-scale-x-100' : ''
                  }`}
                  style={{ fontSize: `${tpFontSize}px` }}
                >
                  {text}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default VoxProToolkit;

import React, { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, MessageCircle, Send, Trash2, X } from 'lucide-react';
import { Language, LocalModelInfo, SpecialistChatMessage } from '../types';
import { callLocalModel } from '../services/aiEngine';
import {
  answerOfflineSpecialist,
  buildSpecialistSystemPrompt,
} from '../services/specialistKnowledge';
import { kvGet, kvSet, KV_KEYS } from '../services/db';
import { Translations } from '../services/i18n';

interface StudioSpecialistChatProps {
  lang: Language;
  localModels: LocalModelInfo[];
  activeLocalModelId: string;
  t: Translations;
  onHaptic: () => void;
}

const StudioSpecialistChat: React.FC<StudioSpecialistChatProps> = ({
  lang,
  localModels,
  activeLocalModelId,
  t,
  onHaptic,
}) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<SpecialistChatMessage[]>([]);
  const [loaded, setLoaded] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  const activeLocal =
    localModels.find((m) => m.id === activeLocalModelId) || localModels[0] || null;

  useEffect(() => {
    kvGet<SpecialistChatMessage[]>(KV_KEYS.SPECIALIST_CHAT, [])
      .then((saved) => {
        if (Array.isArray(saved)) setMessages(saved);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [open, messages.length, isSending]);

  const persistMessages = (next: SpecialistChatMessage[]) => {
    setMessages(next);
    kvSet(KV_KEYS.SPECIALIST_CHAT, next.slice(-40)).catch(() => {});
  };

  const sendMessage = async (rawText: string) => {
    const content = rawText.trim();
    if (!content || isSending) return;
    onHaptic();
    setDraft('');

    const userMsg: SpecialistChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
      engine: activeLocal ? 'local' : 'offline-guide',
      modelName: activeLocal ? activeLocal.name : 'Offline Guide',
    };
    const nextHistory = [...messages, userMsg];
    persistMessages(nextHistory);
    setIsSending(true);

    try {
      let replyText = '';
      let engine: 'local' | 'offline-guide' = 'offline-guide';
      let modelName = t.chatEngineOffline;

      if (activeLocal) {
        try {
          const contextSnippet = nextHistory
            .slice(-6)
            .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
            .join('\n');
          const res = await callLocalModel(
            activeLocal,
            contextSnippet,
            buildSpecialistSystemPrompt(lang)
          );
          if (res.text.trim()) {
            replyText = res.text.trim();
            engine = 'local';
            modelName = activeLocal.name;
          }
        } catch {
          // Graceful fallback to offline specialist knowledge engine
        }
      }

      if (!replyText) {
        replyText = answerOfflineSpecialist(content, lang);
        engine = 'offline-guide';
        modelName = t.chatEngineOffline;
      }

      const botMsg: SpecialistChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: Date.now(),
        engine,
        modelName,
      };
      persistMessages([...nextHistory, botMsg]);
    } finally {
      setIsSending(false);
    }
  };

  const quickPrompts = [
    t.chatQuickPrompt1,
    t.chatQuickPrompt2,
    t.chatQuickPrompt3,
    t.chatQuickPrompt4,
  ];

  return (
    <>
      {/* Floating launcher above mobile bottom nav */}
      <button
        type="button"
        onClick={() => {
          onHaptic();
          setOpen((prev) => !prev);
        }}
        className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-[65] inline-flex items-center gap-2 px-4 py-3 rounded-2xl studio-accent-bg shadow-xl glow-button text-xs font-black whitespace-nowrap"
        aria-label={t.chatTitle}
      >
        {open ? <X size={17} /> : <MessageCircle size={17} />}
        <span>{t.chatOpenBtn}</span>
      </button>

      {open && (
        <aside
          role="dialog"
          aria-label={t.chatTitle}
          className="fixed bottom-36 lg:bottom-20 right-3 lg:right-6 z-[70] w-[calc(100vw-1.5rem)] max-w-md h-[62vh] max-h-[540px] glass-panel rounded-3xl flex flex-col overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-2xl studio-accent-soft studio-accent-text flex items-center justify-center shrink-0">
                <Bot size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-black truncate">{t.chatTitle}</h3>
                <p className="text-[11px] studio-muted truncate">
                  {activeLocal ? `${t.chatEngineLocal}: ${activeLocal.name}` : t.chatEngineOffline}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onHaptic();
                    persistMessages([]);
                  }}
                  className="p-2 rounded-xl studio-soft studio-muted hover:text-rose-400"
                  aria-label={t.chatClear}
                  title={t.chatClear}
                >
                  <Trash2 size={14} />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onHaptic();
                  setOpen(false);
                }}
                className="p-2 rounded-xl studio-soft studio-muted hover:opacity-100"
                aria-label={t.close}
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
            <div className="studio-soft rounded-2xl p-3.5 text-xs leading-relaxed">
              {t.chatWelcome}
            </div>

            {loaded && messages.length === 0 && (
              <div className="grid grid-cols-1 gap-2 pt-1">
                {quickPrompts.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => sendMessage(qp)}
                    className="text-left px-3.5 py-2 rounded-xl studio-soft text-xs font-semibold studio-accent-text hover:opacity-90 transition-opacity"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap break-words ${
                    msg.role === 'user' ? 'studio-accent-bg' : 'studio-soft'
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === 'assistant' && (
                  <span className="text-[10px] studio-muted mt-1 px-1">
                    {msg.modelName}
                  </span>
                )}
              </div>
            ))}

            {isSending && (
              <div className="flex items-center gap-2 text-xs studio-muted px-2">
                <Loader2 size={14} className="animate-spin" />
                <span>{t.chatThinking}</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(draft);
            }}
            className="p-3 border-t border-white/10 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t.chatPlaceholder}
              className="flex-1 studio-input rounded-xl px-3.5 py-2.5 text-xs min-w-0"
            />
            <button
              type="submit"
              disabled={isSending || !draft.trim()}
              className="p-2.5 rounded-xl studio-accent-bg disabled:opacity-40 shrink-0"
              aria-label={t.chatSend}
              title={t.chatSend}
            >
              <Send size={15} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};

export default StudioSpecialistChat;

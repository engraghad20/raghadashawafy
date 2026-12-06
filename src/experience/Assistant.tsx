import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Bot, Sparkles, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';
import { canAskQuestion, readQuestionCount, recordQuestion, SESSION_QUESTION_LIMIT } from './assistantUsage';

type Message = { role: 'user' | 'assistant'; content: string };

const Assistant = () => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => { setCount(readQuestionCount()); }, []);
  useEffect(() => { if (open) window.setTimeout(() => inputRef.current?.focus(), 180); }, [open]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end', behavior: reduced ? 'auto' : 'smooth' }); }, [messages, loading, reduced]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = async (raw: string) => {
    const question = raw.trim().slice(0, 600);
    if (!question || loading) return;
    if (!canAskQuestion(count)) return;
    const nextCount = recordQuestion();
    setCount(nextCount);
    const history = messages.slice(-6);
    setMessages((prev) => [...prev, { role: 'user', content: question }]);
    setInput('');
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('portfolio-assistant', {
        body: { message: question, language, history },
      });
      if (error) throw error;
      if (!data || typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Empty assistant response');
      setMessages((prev) => [...prev, { role: 'assistant', content: data.answer }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: c.error }]);
    } finally { setLoading(false); }
  };

  const submit = (e: FormEvent) => { e.preventDefault(); void ask(input); };
  const limitReached = !canAskQuestion(count);

  return (
    <>
      <motion.button type="button" onClick={() => setOpen(true)} className={`assistant-launcher ${open ? 'pointer-events-none opacity-0' : ''}`} whileHover={reduced ? undefined : { y: -3 }} aria-label={c.assistantOpen} aria-expanded={open}>
        <span className="assistant-launcher-icon"><Sparkles className="h-4 w-4" /></span><span>{c.assistantOpen}</span>
      </motion.button>
      <AnimatePresence>
        {open && <motion.aside
          className="assistant-panel" role="dialog" aria-modal="false" aria-label={c.assistantRole}
          initial={reduced ? false : { opacity: 0, y: 22, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale铁板1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="assistant-header"><div className="flex items-center gap-3"><span className="assistant-avatar"><Bot className="h-4 w-4" /></span><div><h2 className="text-sm font-semibold tracking-[0.08em] text-foreground">{c.assistantName}<span className="text-accent">.</span></h2><p className="mt-0.5 text-[11px] text-muted-foreground">{c.assistantRole}</p></div></div><button type="button" className="icon-button h-9 w-9 min-h-9" onClick={() => setOpen(false)} aria-label={c.assistantClose}><X className="h-4 w-4" /></button></header>
          <div className="assistant-messages" aria-live="polite">
            <div className="assistant-message assistant-message-ai"><p>{c.assistantIntro}</p></div>
            {messages.length === 0 && <div className="mt-5 grid gap-2">{c.suggestions.map((suggestion) => <button key={suggestion} type="button" className="suggestion-button" onClick={() => void ask(suggestion)} disabled={limitReached}>{suggestion}<span className="text-accent">↗</span></button>)}</div>}
            {messages.map((message, i) => <motion.div key={`${message.role}-${i}`} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`assistant-message ${message.role === 'user' ? 'assistant-message-user' : 'assistant-message-ai'}`}><p>{message.content}</p></motion.div>)}
            {loading && <div className="assistant-loading"><span /><span /><span /><p>{c.thinking}</p></div>}
            <div ref={endRef} />
          </div>
          <div className="border-t border-border p-4">
            <form onSubmit={submit} className="assistant-form"><label htmlFor="nova-question" className="sr-only">{c.assistantPlaceholder}</label><input id="nova-question" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={600} disabled={loading || limitReached} placeholder={limitReached ? (language === 'ar' ? 'اكتمل حد هذه الجلسة' : 'Session limit reached') : c.assistantPlaceholder} /><button type="submit" disabled={!input.trim() || loading || limitReached} aria-label={c.send}><ArrowUp className="h-4 w-4" /></button></form>
            <div className="mt-3 flex items-start justify-between gap-3 text-[9px] leading-4 text-muted-foreground"><p>{c.grounded}</p><span className="shrink-0 font-mono">{count}/{SESSION_QUESTION_LIMIT}</span></div>
          </div>
        </motion.aside>}
      </AnimatePresence>
    </>
  );
};

export default Assistant;

import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

type Line = { type: 'in' | 'out' | 'link'; text: string; href?: string };

const COMMANDS = ['help', 'linkedin', 'github', 'resume', 'email', 'hire', 'collaborate', 'clear'] as const;

const TerminalView = () => {
  const { t, isRTL } = useLanguage();
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLines([
      { type: 'out', text: isRTL ? 'مرحباً بك في طرفية التواصل.' : 'Welcome to the contact terminal.' },
      { type: 'out', text: isRTL ? "اكتب 'help' لعرض الأوامر المتاحة." : "Type 'help' to see available commands." },
    ]);
  }, [isRTL]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: Line[] = [{ type: 'in', text: raw }];

    switch (cmd) {
      case '':
        break;
      case 'help':
        out.push({ type: 'out', text: COMMANDS.join('   ') });
        break;
      case 'linkedin':
        out.push({ type: 'link', text: profile.linkedin, href: profile.linkedin });
        break;
      case 'github':
        out.push({ type: 'link', text: profile.github, href: profile.github });
        break;
      case 'resume':
        out.push({ type: 'link', text: profile.cvPdf, href: profile.cvPdf });
        window.open(profile.cvPdf, '_blank', 'noopener');
        break;
      case 'email':
        out.push({ type: 'link', text: profile.email, href: `mailto:${profile.email}` });
        break;
      case 'hire':
        out.push({ type: 'out', text: `${profile.email} · ${profile.phone}` });
        out.push({ type: 'link', text: profile.linkedin, href: profile.linkedin });
        break;
      case 'collaborate':
        out.push({
          type: 'out',
          text: isRTL
            ? 'مفتوحة للتعاون في مشاريع الذكاء الاصطناعي وتحليل البيانات.'
            : 'Open to collaboration on AI and data analytics work.',
        });
        out.push({ type: 'link', text: profile.github, href: profile.github });
        break;
      case 'clear':
        setLines([]);
        setValue('');
        return;
      default:
        out.push({
          type: 'out',
          text: `${cmd}: ${isRTL ? 'أمر غير معروف' : 'command not found'} — help`,
        });
    }

    setLines((prev) => [...prev, ...out]);
    setValue('');
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12 md:px-12 md:py-16">
      <p className="mb-3 font-mono text-xs text-muted-foreground">Contact.sh</p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {t('contact.title')}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">{t('contact.subtitle')}</p>

      <div
        className="mt-8 overflow-hidden rounded-xl border border-border/70 bg-card/60"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center gap-2 border-b border-border/70 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-border" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-border" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-border" aria-hidden />
          <span className="ms-2 font-mono text-[11px] text-muted-foreground">bash — contact</span>
        </div>

        <div
          dir="ltr"
          className="max-h-[52vh] min-h-[280px] overflow-y-auto p-4 font-mono text-[12.5px] leading-relaxed"
          aria-live="polite"
        >
          {lines.map((l, i) => (
            <p key={i} className={l.type === 'in' ? 'text-foreground' : 'text-muted-foreground'}>
              {l.type === 'in' && <span className="text-accent">$ </span>}
              {l.type === 'link' ? (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {l.text}
                </a>
              ) : (
                l.text
              )}
            </p>
          ))}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(value);
            }}
            className="flex items-center gap-2"
          >
            <span className="text-accent" aria-hidden>
              $
            </span>
            <label className="sr-only" htmlFor="terminal-input">
              {t('ws.terminalInput')}
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-transparent text-foreground caret-accent outline-none placeholder:text-muted-foreground/50"
              placeholder="help"
            />
          </form>
          <div ref={endRef} />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {COMMANDS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => run(c)}
            className="rounded-md border border-border/70 bg-secondary/30 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        {t('contact.location')}: {t('contact.locationValue')}
      </p>
    </div>
  );
};

export default TerminalView;

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { profile, projects, pick, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWorkspace } from '../WorkspaceContext';
import { aboutTab, projectTab, terminalTab } from '../tabs';
import { Chip, SectionLabel, Surface } from './primitives';
import { downloadCV } from '@/lib/downloadCV';

const useTyped = (text: string) => {
  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
  const [count, setCount] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) window.clearInterval(id);
    }, 38);
    return () => window.clearInterval(id);
  }, [text, reduced]);
  return text.slice(0, count);
};

const ReadmeView = () => {
  const { t, language } = useLanguage();
  const lang = language as Lang;
  const { openTab } = useWorkspace();
  const role = pick(profile.role, lang);
  const typed = useTyped(role);

  const stats = [
    { value: '10+', label: t('ws.projects') },
    { value: '5+', label: t('ws.certificates') },
    { value: '7+', label: t('ws.skills') },
  ];


  return (
    <Surface>
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        {lang === 'ar' ? 'متاحة للفرص الجديدة' : 'Open to opportunities'}
      </div>

      <h1 className="text-[2rem] font-bold leading-[1.15] tracking-tight md:text-[3rem]">
        <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
          {pick(profile.name, lang)}
        </span>
      </h1>

      <p className="mt-3 min-h-[1.6em] font-mono text-sm text-accent md:text-base">
        {typed}
        <motion.span
          aria-hidden
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, repeatType: 'reverse' }}
          className="ms-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] bg-accent"
        />
      </p>

      <p className="mt-8 max-w-2xl text-[17px] leading-[1.85] text-muted-foreground">
        {pick(profile.tagline, lang)}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => openTab(aboutTab)}
          className="group inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-transform duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t('ws.readAbout')}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => openTab(terminalTab)}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t('ws.contact')}
        </button>
        <button
          type="button"
          onClick={downloadCV}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Download className="h-4 w-4" aria-hidden />
          {t('nav.downloadCV')}
        </button>
      </div>

      <hr className="my-12 border-border/60" />

      <dl className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="glass-panel relative overflow-hidden rounded-xl px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
            <dd className="text-gradient text-[28px] font-bold leading-none tabular-nums tracking-tight">
              {s.value}
            </dd>
            <dt className="mt-2 truncate font-mono text-[9.5px] uppercase tracking-[0.08em] sm:text-[10.5px] sm:tracking-[0.16em] text-muted-foreground">
              {s.label}
            </dt>
          </div>
        ))}
      </dl>


      <hr className="my-12 border-border/60" />

      <SectionLabel>{t('ws.featured')}</SectionLabel>
      <ul className="space-y-1">
        {projects.slice(0, 4).map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => openTab(projectTab(p.id))}
              className="group flex w-full items-start gap-3 rounded-lg px-3 py-3 text-start transition-colors duration-200 hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-foreground">
                  {pick(p.title, lang)}
                </span>
                <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">
                  {p.stack.slice(0, 3).join(' · ')}
                </span>
              </span>
              <ArrowRight
                className="ms-auto mt-1 h-4 w-4 shrink-0 text-muted-foreground/0 transition-all duration-200 group-hover:text-muted-foreground rtl:rotate-180"
                aria-hidden
              />
            </button>
          </li>
        ))}
      </ul>

      <hr className="my-12 border-border/60" />

      <SectionLabel>{t('ws.links')}</SectionLabel>
      <div className="flex flex-wrap items-center gap-4">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Github className="h-4 w-4" aria-hidden /> GitHub
        </a>
        <Chip>{pick(profile.location, lang)}</Chip>
      </div>
    </Surface>
  );
};

export default ReadmeView;

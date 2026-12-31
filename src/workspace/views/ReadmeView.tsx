import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { profile, projects, pick, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWorkspace } from '../WorkspaceContext';
import { aboutTab, projectTab, terminalTab } from '../tabs';
import { Chip, SectionLabel, Surface } from './primitives';
import { downloadCV, downloadCVPage } from '@/lib/downloadCV';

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
  const [showCVPages, setShowCVPages] = useState(false);
  const [downloadError, setDownloadError] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const saveCV = async (page?: number) => {
    setDownloadError(false);
    setDownloading(true);
    try { await (page ? downloadCVPage(page) : downloadCV()); }
    catch { setDownloadError(true); }
    finally { setDownloading(false); }
  };

  const techs = useMemo(() => Array.from(new Set(projects.flatMap((p) => p.stack))).slice(0, 16), []);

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

      <h1 className="text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground md:text-[4rem]">
        {pick(profile.name, lang)}
        <span className="text-accent">.</span>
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
          onClick={() => saveCV()}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Download className="h-4 w-4" aria-hidden />
          {lang === 'ar' ? 'تحميل PDF' : 'Download PDF'}
        </button>
        <button
          type="button"
          onClick={() => setShowCVPages(!showCVPages)}
          aria-expanded={showCVPages}
          aria-controls="cv-png-pages"
          className="inline-flex min-h-12 items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Download className="h-4 w-4" aria-hidden />
          {lang === 'ar' ? 'تحميل PNG' : 'Download PNG'}
        </button>
      </div>
      {showCVPages && (
        <div id="cv-png-pages" className="mt-4 rounded-xl border border-border/60 p-4">
          <p className="text-sm text-muted-foreground">{lang === 'ar' ? 'كل صفحة صورة مستقلة عالية الدقة. الروابط تعمل في PDF فقط.' : 'Each page is a separate high-resolution image. Clickable links are preserved in the PDF only.'}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.cvImages.map((_, i) => <button key={i} type="button" disabled={downloading} onClick={() => saveCV(i + 1)} className="min-h-12 rounded-lg border border-border px-4 text-sm text-foreground transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">{lang === 'ar' ? `PNG · الصفحة ${i + 1}` : `PNG · Page ${i + 1}`}</button>)}
          </div>
        </div>
      )}
      {downloadError && <p role="alert" className="mt-3 text-sm text-destructive">{lang === 'ar' ? 'تعذر التحميل. حاولي مرة أخرى.' : 'Download failed. Please try again.'}</p>}

      <div className="marquee-mask -mx-6 mt-10 overflow-hidden md:-mx-12" aria-hidden>
        <div className="flex w-max animate-marquee gap-3">
          {[...techs, ...techs].map((tch, i) => (
            <span key={i} className="rounded-full border border-border/70 bg-secondary/40 px-4 py-1.5 font-mono text-xs text-muted-foreground">
              {tch}
            </span>
          ))}
        </div>
      </div>

      <hr className="my-12 border-border/60" />

      <dl className="grid grid-cols-3 divide-x divide-border/60 border-y border-border/60 rtl:divide-x-reverse">
        {stats.map((s) => (
          <div key={s.label} className="px-3 py-6 first:ps-0 sm:px-6">
            <dd className="text-[2.25rem] font-semibold leading-none tabular-nums tracking-[-0.04em] text-foreground md:text-[3rem]">
              {s.value}
            </dd>
            <dt className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:text-[11px]">
              {s.label}
            </dt>
          </div>
        ))}
      </dl>


      <hr className="my-12 border-border/60" />

      <SectionLabel>{t('ws.featured')}</SectionLabel>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.slice(0, 4).map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => openTab(projectTab(p.id))}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel group relative overflow-hidden rounded-2xl text-start transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <img src={p.image} alt="" loading="lazy" className={`h-full w-full ${p.imageFit === 'contain' ? 'object-contain bg-card' : 'object-cover'} transition-transform duration-700 group-hover:scale-105`} />
              {p.imageFit !== 'contain' && <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />}
              <span className="absolute start-3 top-3 rounded-full border border-accent/40 bg-background/70 px-2.5 py-0.5 font-mono text-[11px] text-accent backdrop-blur">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-start gap-3 p-4">
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-snug text-foreground">{pick(p.title, lang)}</span>
                <span className="mt-1 block truncate font-mono text-[11px] text-muted-foreground">{p.stack.slice(0, 3).join(' · ')}</span>
              </span>
              <span className="ms-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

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

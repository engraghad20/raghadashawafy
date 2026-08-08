import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Github, Linkedin } from 'lucide-react';
import { leadership, pick, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { Surface, SectionLabel } from './primitives';
import logo from '@/assets/ventures/bittobest-logo.png';

const ease = [0.22, 1, 0.36, 1] as const;

const LeadershipView = () => {
  const { t, language } = useLanguage();
  const lang = language as Lang;

  return (
    <Surface>
      <p className="mb-3 font-mono text-xs text-muted-foreground">{leadership.file}</p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {pick(leadership.role, lang)}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">{leadership.org}</p>
      <span className="mt-4 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] tracking-wide text-accent">
        {pick(leadership.badge, lang)}
      </span>

      <div className="mt-10 space-y-5">
        {leadership.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 + i * 0.08, ease }}
            className="text-[15.5px] leading-relaxed text-muted-foreground"
          >
            {pick(p, lang)}
          </motion.p>
        ))}
      </div>

      {/* Platform card — glassmorphism */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease }}
        whileHover={{ y: -4 }}
        className="group relative mt-12 overflow-hidden rounded-2xl border border-border/70 bg-card/50 p-6 shadow-lg shadow-background/40 backdrop-blur-xl transition-shadow duration-300 hover:border-accent/40 hover:shadow-2xl md:p-8"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent"
        />
        {/* glass reflection sweep */}
        <motion.span
          aria-hidden
          initial={{ x: '-130%' }}
          animate={{ x: '130%' }}
          transition={{ duration: 1.5, delay: 0.5, ease }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-foreground/[0.08] to-transparent transition-all duration-700 group-hover:left-[110%]"
        />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-background/60 p-2.5">
            <img
              src={logo}
              alt="BitToBest logo"
              loading="lazy"
              width={64}
              height={64}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-semibold tracking-tight text-foreground">{leadership.org}</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {pick(leadership.tagline, lang)}
            </p>
          </div>
          <div className="sm:ms-auto">
            <a
              href={leadership.website}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {lang === 'ar' ? 'زيارة المنصة' : 'Visit platform'}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </motion.div>

      <div className="mt-14">
        <SectionLabel>{lang === 'ar' ? 'أبرز المسؤوليات' : 'Key highlights'}</SectionLabel>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {leadership.highlights.map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 + i * 0.04, ease }}
              className="flex items-start gap-2.5 rounded-lg border border-transparent px-2 py-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:border-border/70 hover:bg-secondary/40 hover:text-foreground"
            >
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
              <span>{pick(h, lang)}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <p className="mt-10 font-mono text-[11px] text-muted-foreground/70">
        {t('ws.experience')} · {leadership.org}
        <span className="mx-2">·</span>
        <span className="inline-flex items-center gap-2 align-middle text-muted-foreground/50">
          <Linkedin className="h-3.5 w-3.5" aria-hidden />
          <Github className="h-3.5 w-3.5" aria-hidden />
        </span>
      </p>
    </Surface>
  );
};

export default LeadershipView;

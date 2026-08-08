import { motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, Github, Linkedin } from 'lucide-react';
import { leadership, pick, profile, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { Surface, SectionLabel } from './primitives';
import logo from '@/assets/ventures/bittobest-logo.png';

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const LeadershipView = () => {
  const { t, language } = useLanguage();
  const lang = language as Lang;

  return (
    <Surface>
      <motion.div variants={container} initial="hidden" animate="show">
        {/* Header */}
        <motion.div variants={item}>
          <p className="mb-3 font-mono text-xs text-muted-foreground">{leadership.file}</p>
        </motion.div>

        <motion.div variants={item}>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {pick(leadership.role, lang)}
          </h1>
        </motion.div>

        <motion.div variants={item}>
          <p className="mt-2 text-lg font-medium text-foreground/80">{leadership.org}</p>
        </motion.div>

        <motion.div variants={item}>
          <span className="mt-5 inline-flex items-center rounded-full border border-accent/25 bg-accent/8 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-accent backdrop-blur-sm">
            {pick(leadership.badge, lang)}
          </span>
        </motion.div>

        {/* Professional description */}
        <div className="mt-10 space-y-5">
          {leadership.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              variants={item}
              className="text-[15.5px] leading-[1.7] text-muted-foreground"
            >
              {pick(p, lang)}
            </motion.p>
          ))}
        </div>

        {/* Platform card — premium Apple-inspired glassmorphism */}
        <motion.div
          variants={item}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.35, ease }}
          className="group relative mt-12 overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-7 shadow-[0_20px_60px_-24px_hsl(var(--foreground)/0.12)] backdrop-blur-2xl transition-all duration-500 hover:border-accent/30 hover:shadow-[0_28px_80px_-28px_hsl(var(--accent)/0.22)] md:p-9"
        >
          {/* Soft ambient gradient */}
          <span
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-[80px] transition-opacity duration-500 group-hover:opacity-80"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-primary/8 blur-[70px] transition-opacity duration-500 group-hover:opacity-70"
          />

          {/* Glass reflection sweep */}
          <motion.span
            aria-hidden
            initial={{ x: '-140%' }}
            animate={{ x: '140%' }}
            transition={{ duration: 1.8, delay: 0.6, ease }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-foreground/[0.07] to-transparent"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-foreground/[0.05] to-transparent transition-all duration-700 group-hover:left-[110%]"
          />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-background/60 p-3 shadow-inner">
              <img
                src={logo}
                alt="BitToBest logo"
                loading="lazy"
                width={72}
                height={72}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xl font-semibold tracking-tight text-foreground">{leadership.org}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {pick(leadership.tagline, lang)}
              </p>
            </div>
            <div className="sm:ms-auto">
              <a
                href={leadership.website}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/8 px-5 py-2.5 text-sm font-medium text-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/15 hover:shadow-[0_8px_24px_-12px_hsl(var(--accent)/0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {lang === 'ar' ? 'زيارة المنصة' : 'Visit platform'}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Key highlights */}
        <motion.div variants={item} className="mt-14">
          <SectionLabel>{lang === 'ar' ? 'أبرز المسؤوليات' : 'Key highlights'}</SectionLabel>
          <ul className="grid gap-3 sm:grid-cols-2">
            {leadership.highlights.map((h, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.35 + i * 0.04, ease }}
                whileHover={{ x: 2, transition: { duration: 0.2 } }}
                className="flex items-start gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm text-muted-foreground transition-colors duration-300 hover:border-border/60 hover:bg-secondary/30 hover:text-foreground"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <Check className="h-3 w-3 text-accent" aria-hidden />
                </span>
                <span>{pick(h, lang)}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Footer context */}
        <motion.div
          variants={item}
          className="mt-12 flex flex-col gap-4 border-t border-border/50 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-[11px] text-muted-foreground/70">
            {t('ws.experience')} · {leadership.org}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-secondary/40 text-muted-foreground transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-secondary/40 text-muted-foreground transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a
              href={leadership.website}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={lang === 'ar' ? 'زيارة المنصة' : 'Visit platform'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-secondary/40 text-muted-foreground transition-all duration-200 hover:border-accent/40 hover:text-accent"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </Surface>
  );
};

export default LeadershipView;

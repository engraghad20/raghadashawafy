import { motion } from 'framer-motion';
import { ArrowUpRight, Globe } from 'lucide-react';
import { leadership } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { Surface } from './primitives';

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.03 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

const Group = ({ label, index, items }: { label: string; index: string; items: string[] }) => (
  <motion.section variants={item} className="min-w-0">
    <header className="flex items-baseline gap-2 border-b border-border/60 pb-2.5">
      <span className="font-mono text-[10px] text-muted-foreground/60">{index}</span>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/80">{label}</h3>
    </header>
    <ul className="mt-4 space-y-3.5">
      {items.map((line, i) => (
        <li key={i} className="flex gap-3 text-[14.5px] leading-[1.65] text-muted-foreground">
          <span aria-hidden className="mt-[9px] h-[3px] w-[3px] shrink-0 rounded-full bg-accent/70" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  </motion.section>
);

const LeadershipView = () => {
  const { t, language } = useLanguage();
  const lang = language as 'en' | 'ar';

  return (
    <Surface>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={lang === 'ar' ? 'text-right' : 'text-left'}
      >
        <motion.p variants={item} className="mb-4 font-mono text-xs text-muted-foreground">
          {leadership.file}
        </motion.p>

        <motion.h1
          variants={item}
          className="text-[30px] font-semibold leading-tight tracking-tight text-foreground md:text-[40px]"
        >
          {leadership.role[lang]}
        </motion.h1>

        <motion.div variants={item} className="mt-3">
          <a
            href={leadership.website}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-baseline gap-1.5 rounded-sm text-lg font-medium text-foreground/90 underline-offset-[6px] transition-colors duration-200 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {leadership.org}
            <ArrowUpRight
              className="h-3.5 w-3.5 translate-y-[1px] text-muted-foreground transition-all duration-200 group-hover:-translate-y-0 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden
            />
            <span className="sr-only">{t('ws.leadership')}</span>
          </a>
          <p className="mt-1.5 font-mono text-xs text-muted-foreground">
            {leadership.tagline[lang]} · {leadership.period[lang]}
          </p>
          <a
            href={leadership.website}
            target="_blank"
            rel="noreferrer noopener"
            dir="ltr"
            className="group mt-4 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-3.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-all duration-200 hover:border-accent/50 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Globe className="h-3 w-3 shrink-0" aria-hidden />
            <span className="uppercase tracking-[0.12em]">{t('ws.visitWebsite')}</span>
            <span aria-hidden className="text-muted-foreground/40">/</span>
            <span className="text-foreground/80 transition-colors duration-200 group-hover:text-accent">
              www.bittobest.com
            </span>
            <ArrowUpRight
              className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </motion.div>

        <motion.section variants={item} className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            {leadership.org.toUpperCase()}
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15.5px] leading-[1.75] text-muted-foreground">
            {leadership.description[lang]}
          </p>
        </motion.section>

        <div className="mt-12 grid gap-10 border-t border-border/50 pt-10 md:grid-cols-2 md:gap-12">
          {leadership.sections.map((section) => (
            <Group
              key={section.index}
              label={section.label[lang]}
              index={section.index}
              items={section.items[lang]}
            />
          ))}
        </div>
      </motion.div>
    </Surface>
  );
};

export default LeadershipView;

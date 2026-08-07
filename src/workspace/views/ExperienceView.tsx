import { motion } from 'framer-motion';
import { pick, timeline, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { Surface } from './primitives';

const ExperienceView = () => {
  const { t, language } = useLanguage();
  const lang = language as Lang;

  return (
    <Surface>
      <p className="mb-3 font-mono text-xs text-muted-foreground">Experience.log</p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {t('ws.experience')}
      </h1>
      <p className="mt-2 font-mono text-xs text-muted-foreground">git log --oneline --graph</p>

      <ol className="mt-12 space-y-0">
        {timeline.map((entry, i) => (
          <motion.li
            key={entry.hash + i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative ps-8"
          >
            <span
              aria-hidden
              className="absolute inset-y-0 start-[5px] w-px bg-border/70"
              style={i === timeline.length - 1 ? { height: '22px' } : undefined}
            />
            <span
              aria-hidden
              className={`absolute start-0 top-[18px] h-[11px] w-[11px] rounded-full border-2 ${
                i === 0 ? 'border-accent bg-accent/30' : 'border-border bg-card'
              }`}
            />
            <div className="pb-10 pt-3">
              <div className="flex flex-wrap items-center gap-3">
                <code className="font-mono text-[11px] text-accent">{entry.hash}</code>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {entry.date}
                </span>
                {entry.refs?.map((r) => (
                  <span
                    key={r}
                    className="rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] text-accent"
                  >
                    {r}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[15.5px] leading-relaxed text-foreground">
                {pick(entry.title, lang)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{pick(entry.meta, lang)}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </Surface>
  );
};

export default ExperienceView;

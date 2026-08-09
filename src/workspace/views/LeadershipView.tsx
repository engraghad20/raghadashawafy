import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { leadership } from '@/data/portfolio';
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
      {items.map((line) => (
        <li key={line} className="flex gap-3 text-[14.5px] leading-[1.65] text-muted-foreground">
          <span aria-hidden className="mt-[9px] h-[3px] w-[3px] shrink-0 rounded-full bg-accent/70" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  </motion.section>
);

const LeadershipView = () => (
  <Surface>
    <motion.div variants={container} initial="hidden" animate="show" dir="ltr" className="text-left">
      <motion.p variants={item} className="mb-4 font-mono text-xs text-muted-foreground">
        {leadership.file}
      </motion.p>

      <motion.h1
        variants={item}
        className="text-[30px] font-semibold leading-tight tracking-tight text-foreground md:text-[40px]"
      >
        {leadership.role}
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
          <span className="sr-only">(opens BitToBest website in a new tab)</span>
        </a>
        <p className="mt-1.5 font-mono text-xs text-muted-foreground">
          {leadership.tagline} · {leadership.period}
        </p>
      </motion.div>

      <motion.section variants={item} className="mt-10">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {leadership.org.toUpperCase()}
        </h2>
        <p className="mt-3 max-w-[62ch] text-[15.5px] leading-[1.75] text-muted-foreground">
          {leadership.description}
        </p>
      </motion.section>

      <div className="mt-12 grid gap-10 border-t border-border/50 pt-10 md:grid-cols-2 md:gap-12">
        <Group label="Founding & Product" index="01" items={leadership.founding} />
        <Group label="AI Engineering" index="02" items={leadership.aiEngineering} />
      </div>
    </motion.div>
  </Surface>
);

export default LeadershipView;

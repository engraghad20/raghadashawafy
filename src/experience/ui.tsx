import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const Reveal = ({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const SectionHeading = ({ index, title, body, align = 'start' }: { index: string; title: string; body?: string; align?: 'start' | 'center' }) => (
  <Reveal className={align === 'center' ? 'text-center' : ''}>
    <p className="eyebrow">{index}</p>
    <h2 className="section-heading mt-5">{title}</h2>
    {body && <p className={`section-copy mt-6 ${align === 'center' ? 'mx-auto' : ''}`}>{body}</p>}
  </Reveal>
);

export const Arrow = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`${className} rtl:-scale-x-100`}>
    <path d="M3 10h13M11 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MonoLabel = ({ children }: { children: ReactNode }) => <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{children}</span>;

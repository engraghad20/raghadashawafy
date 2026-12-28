import { motion } from 'framer-motion';

export const fadeIn = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
};

export const Surface = ({ children, wide }: { children: React.ReactNode; wide?: boolean }) => (
  <motion.div {...fadeIn} className={`mx-auto w-full ${wide ? 'max-w-5xl' : 'max-w-3xl'} px-6 py-12 md:px-12 md:py-16`}>
    {children}
  </motion.div>
);

export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
    {children}
  </h2>
);

export const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-md border border-border/70 bg-secondary/40 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:text-foreground">
    {children}
  </span>
);

export const PortraitArtwork = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative h-full w-full overflow-hidden bg-secondary/30">
    <img src={src} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
    <div className="absolute inset-0 bg-background/20" aria-hidden />
    <img src={src} alt={alt} loading="lazy" decoding="async" className="relative h-full w-full object-contain p-2 sm:p-3" />
  </div>
);

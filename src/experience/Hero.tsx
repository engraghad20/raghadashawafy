import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, Github, Linkedin, MapPin } from 'lucide-react';
import { pick, profile } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { downloadCV } from '@/lib/downloadCV';
import { experienceCopy } from './copy';
import { Arrow } from './ui';

const DigitalCore = lazy(() => import('./DigitalCore'));
const ease = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  const reduced = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease },
    });

  return (
    <section id="home" className="hero-section">
      <div className="page-shell grid min-h-[100svh] items-center gap-10 pb-20 pt-32 lg:grid-cols-12 lg:pb-16 lg:pt-28">
        <div className="relative z-10 lg:col-span-7">
          <motion.div {...enter(0.05)} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="availability"><span />{c.available}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{c.portfolio}</span>
          </motion.div>

          <motion.h1 {...enter(0.14)} className="hero-title mt-8">
            {pick(profile.name, language)}<span className="text-accent">.</span>
          </motion.h1>
          <motion.div {...enter(0.23)} className="mt-7 flex items-center gap-4">
            <span className="h-px w-12 bg-accent" />
            <p className="text-base font-medium tracking-[-0.015em] text-foreground md:text-lg">{pick(profile.role, language)}</p>
          </motion.div>
          <motion.p {...enter(0.3)} className="section-copy mt-7 max-w-[600px]">{pick(profile.tagline, language)}</motion.p>

          <motion.div {...enter(0.38)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="button-primary">{c.explore}<Arrow /></a>
            <button type="button" onClick={downloadCV} className="button-secondary"><Download className="h-4 w-4" />{c.download}</button>
          </motion.div>

          <motion.div {...enter(0.46)} className="mt-10 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <a className="social-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" />LinkedIn</a>
            <a className="social-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Github className="h-4 w-4" />GitHub</a>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" />{pick(profile.location, language)}</span>
          </motion.div>
        </div>

        <motion.div {...enter(0.2)} className="relative min-h-[360px] lg:col-span-5 lg:min-h-[620px]">
          <div className="scene-frame">
            <div className="scene-meta"><span>{c.scene}</span><span>NO. 001</span></div>
            <Suspense fallback={<div className="scene-fallback"><span /><span /><span /></div>}><DigitalCore /></Suspense>
            <div className="scene-caption"><span className="h-px w-8 bg-accent" />{c.sceneHint}</div>
          </div>
          <p className="mt-5 max-w-sm text-xs leading-6 text-muted-foreground lg:absolute lg:-bottom-1 lg:end-0 lg:text-end">{c.heroNote}</p>
        </motion.div>
      </div>

      <div className="page-shell relative z-10 -mt-10 pb-10">
        <div className="stats-row">
          {['10+', '5+', '7+'].map((value, i) => <div key={value} className="stat-item"><strong>{value}</strong><span>{c.stats[i]}</span></div>)}
          <a href="#about" className="scroll-cue"><span>{c.scroll}</span><span className="scroll-line" /></a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { experienceCopy } from './copy';

const sectionIds = ['home', 'about', 'experience', 'projects', 'skills', 'certificates', 'contact'];

const Navigation = () => {
  const { language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const c = experienceCopy[language];
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-20% 0px -68% 0px', threshold: 0 },
    );
    sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">{c.skip}</a>
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <div className="page-shell flex h-[76px] items-center justify-between gap-4">
          <button type="button" onClick={() => go('home')} className="group flex min-h-12 items-center gap-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={c.nav[0]}>
            <span className="brand-mark">RA<span>.</span></span>
            <span className="hidden border-s border-border ps-3 font-mono text-[9px] uppercase leading-[1.5] tracking-[0.18em] text-muted-foreground sm:block">AI Engineer<br />Data Analytics</span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {sectionIds.slice(1).map((id, i) => (
              <button key={id} type="button" onClick={() => go(id)} className={`nav-item ${active === id ? 'nav-item-active' : ''}`} aria-current={active === id ? 'page' : undefined}>
                {c.nav[i]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button type="button" className="icon-button" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} aria-label={c.language}>{c.language}</button>
            <button type="button" className="icon-button" onClick={toggleTheme} aria-label={c.theme}>{isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
            <button type="button" className="icon-button lg:hidden" onClick={() => setOpen(true)} aria-label={c.menu} aria-expanded={open}><Menu className="h-5 w-5" /></button>
          </div>
        </div>
        <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] bg-background lg:hidden" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="page-shell flex h-[76px] items-center justify-between">
              <span className="brand-mark">RA<span>.</span></span>
              <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label={c.close}><X className="h-5 w-5" /></button>
            </div>
            <nav className="page-shell flex h-[calc(100dvh-76px)] flex-col justify-center pb-20" aria-label="Mobile navigation">
              {sectionIds.map((id, i) => (
                <motion.button
                  key={id} type="button" onClick={() => go(id)}
                  initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.045 }}
                  className="group flex min-h-[62px] items-center gap-5 border-b border-border text-start text-[clamp(1.35rem,6vw,2.1rem)] font-medium tracking-[-0.035em] text-foreground"
                >
                  <span className="font-mono text-[10px] tracking-normal text-accent">0{i + 1}</span>
                  <span>{i === 0 ? (language === 'ar' ? 'الرئيسية' : 'Home') : c.nav[i - 1]}</span>
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;

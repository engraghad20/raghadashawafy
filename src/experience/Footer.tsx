import { ArrowUp } from 'lucide-react';
import { pick, profile } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';

const Footer = () => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  return (
    <footer className="border-t border-border bg-secondary/35">
      <div className="page-shell flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div><span className="brand-mark">RA<span>.</span></span><p className="mt-4 text-sm font-medium text-foreground">{pick(profile.name, language)}</p><p className="mt-2 text-xs leading-6 text-muted-foreground">{c.footerLine}</p></div>
        <div className="flex items-center gap-6"><p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">© {new Date().getFullYear()} · {c.rights}</p><a href="#home" className="icon-button border-border" aria-label={c.backTop}><ArrowUp className="h-4 w-4" /></a></div>
      </div>
    </footer>
  );
};

export default Footer;

import { memo, useEffect, useState } from 'react';
import { Command, Files, Globe, Moon, Sun, Wifi } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useWorkspace } from './WorkspaceContext';
import Explorer from './Explorer';

const iconBtn =
  'inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 hover:bg-secondary/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-7 sm:w-7';

const useClock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
};

const MenuBar = memo(({ context }: { context: string }) => {
  const { t, language, setLanguage } = useLanguage();
  const { toggleTheme, isDark } = useTheme();
  const { setPaletteOpen, mobileNavOpen, setMobileNavOpen } = useWorkspace();
  const now = useClock();

  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' }).format(now);

  return (
    <header className="relative z-30 flex h-12 shrink-0 items-center gap-2 border-b border-border/50 bg-card/45 px-2.5 backdrop-blur-xl sm:h-9 sm:px-4">
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetTrigger className={`${iconBtn} lg:hidden`} aria-label={t('ws.explorer')}>
          <Files className="h-4 w-4" aria-hidden />
        </SheetTrigger>
        <SheetContent side="left" className="w-72 border-border/60 bg-card/95 p-0 backdrop-blur-2xl">
          <Explorer />
        </SheetContent>
      </Sheet>

      <span className="flex min-w-0 items-center gap-2">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-accent/80 shadow-[0_0_10px_hsl(var(--accent)/0.6)]" />
        <span className="truncate text-[12.5px] font-semibold tracking-tight text-foreground">Raghad</span>
      </span>

      <span aria-hidden className="hidden h-3.5 w-px bg-border/70 sm:block" />

      <span className="hidden truncate font-mono text-[11px] text-muted-foreground sm:block">
        {context}
      </span>

      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        className="ms-auto hidden items-center gap-2 rounded-md border border-border/60 bg-secondary/40 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:inline-flex"
      >
        <Command className="h-3 w-3" aria-hidden />
        {t('ws.search')}
        <kbd className="rounded border border-border/70 px-1 py-px text-[10px]">⌘K</kbd>
      </button>

      <div className="ms-auto flex items-center gap-1 md:ms-3">
        <button
          type="button"
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          className={iconBtn}
          aria-label={language === 'en' ? 'العربية' : 'English'}
        >
          <Globe className="h-3.5 w-3.5" aria-hidden />
        </button>
        <button type="button" onClick={toggleTheme} className={iconBtn} aria-label={t('ws.toggleTheme')}>
          {isDark ? <Sun className="h-3.5 w-3.5" aria-hidden /> : <Moon className="h-3.5 w-3.5" aria-hidden />}
        </button>
        <Wifi className="hidden h-3.5 w-3.5 text-muted-foreground/70 sm:block" aria-hidden />
        <span className="ms-1 font-mono text-[11px] tabular-nums text-muted-foreground">{time}</span>
      </div>
    </header>
  );
});
MenuBar.displayName = 'MenuBar';

export default MenuBar;

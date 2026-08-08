import { Suspense, lazy, memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Files, Globe, Moon, Sun } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useWorkspace } from './WorkspaceContext';
import Explorer from './Explorer';
import TabBar from './TabBar';
import CommandPalette from './CommandPalette';
import ReadmeView from './views/ReadmeView';

const AboutView = lazy(() => import('./views/AboutView'));
const ProjectView = lazy(() => import('./views/ProjectView'));
const SkillView = lazy(() => import('./views/SkillView'));
const CertificateView = lazy(() => import('./views/CertificateView'));
const LeadershipView = lazy(() => import('./views/LeadershipView'));
const ExperienceView = lazy(() => import('./views/ExperienceView'));
const TerminalView = lazy(() => import('./views/TerminalView'));

const iconBtn =
  'inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-secondary/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const ViewFallback = () => (
  <div className="mx-auto w-full max-w-3xl px-6 py-16">
    <div className="h-5 w-40 animate-pulse rounded bg-secondary/60" />
    <div className="mt-6 h-9 w-3/4 animate-pulse rounded bg-secondary/50" />
    <div className="mt-8 space-y-3">
      <div className="h-4 w-full animate-pulse rounded bg-secondary/40" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-secondary/40" />
    </div>
  </div>
);

const WorkspaceLayout = memo(() => {
  const { tabs, activeId, setPaletteOpen, mobileNavOpen, setMobileNavOpen } = useWorkspace();
  const { t, language, setLanguage } = useLanguage();
  const { toggleTheme, isDark } = useTheme();
  const active = tabs.find((tb) => tb.id === activeId) ?? tabs[0];

  const renderView = () => {
    switch (active.kind) {
      case 'about':
        return <AboutView />;
      case 'project':
        return <ProjectView id={active.refId!} />;
      case 'skill':
        return <SkillView id={active.refId!} />;
      case 'certificate':
        return <CertificateView id={active.refId!} />;
      case 'leadership':
        return <LeadershipView />;
      case 'experience':
        return <ExperienceView />;
      case 'terminal':
        return <TerminalView />;
      default:
        return <ReadmeView />;
    }
  };

  return (
    <div className="flex h-dvh flex-col bg-background text-foreground">
      {/* Top bar */}
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border/70 bg-card/40 px-3">
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetTrigger className={`${iconBtn} lg:hidden`} aria-label={t('ws.explorer')}>
            <Files className="h-4 w-4" aria-hidden />
          </SheetTrigger>
          <SheetContent side="left" className="w-72 border-border/70 bg-card p-0">
            <Explorer />
          </SheetContent>
        </Sheet>

        <span className="truncate font-mono text-xs text-muted-foreground">
          <span className="text-foreground">raghad</span>/workspace
        </span>

        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="ms-auto hidden items-center gap-2 rounded-lg border border-border/70 bg-secondary/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
        >
          <Command className="h-3.5 w-3.5" aria-hidden />
          {t('ws.search')}
          <kbd className="rounded border border-border/80 px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
        </button>

        <div className="ms-auto flex items-center gap-1 sm:ms-0">
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className={iconBtn}
            aria-label={language === 'en' ? 'العربية' : 'English'}
          >
            <Globe className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" onClick={toggleTheme} className={iconBtn} aria-label={t('ws.toggleTheme')}>
            {isDark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Explorer */}
        <aside className="hidden w-64 shrink-0 border-e border-border/70 bg-card/30 lg:block">
          <Explorer />
        </aside>

        {/* Editor */}
        <div className="flex min-w-0 flex-1 flex-col">
          <TabBar />
          <main className="min-h-0 flex-1 overflow-y-auto">
            <Suspense fallback={<ViewFallback />}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {renderView()}
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </main>
          <footer className="flex h-8 shrink-0 items-center gap-4 border-t border-border/70 bg-card/40 px-4 font-mono text-[10px] text-muted-foreground">
            <span className="truncate">{active.label}</span>
            <span className="ms-auto hidden sm:inline">UTF-8</span>
            <span className="hidden sm:inline">{language.toUpperCase()}</span>
          </footer>
        </div>
      </div>

      <CommandPalette />
    </div>
  );
});
WorkspaceLayout.displayName = 'WorkspaceLayout';

export default WorkspaceLayout;

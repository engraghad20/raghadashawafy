import { Suspense, lazy, memo, useEffect, useRef } from 'react';
import SectionPager from './SectionPager';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWorkspace } from './WorkspaceContext';
import Explorer from './Explorer';
import TabBar from './TabBar';
import MenuBar from './MenuBar';
import Dock from './Dock';
import CommandPalette from './CommandPalette';
import ReadmeView from './views/ReadmeView';

const AboutView = lazy(() => import('./views/AboutView'));
const ProjectView = lazy(() => import('./views/ProjectView'));
const SkillView = lazy(() => import('./views/SkillView'));
const CertificateView = lazy(() => import('./views/CertificateView'));
const LeadershipView = lazy(() => import('./views/LeadershipView'));
const ExperienceView = lazy(() => import('./views/ExperienceView'));
const TerminalView = lazy(() => import('./views/TerminalView'));
const ProjectsView = lazy(() => import('./views/CollectionViews').then((m) => ({ default: m.ProjectsView })));
const SkillsView = lazy(() => import('./views/CollectionViews').then((m) => ({ default: m.SkillsView })));
const CertificatesView = lazy(() => import('./views/CollectionViews').then((m) => ({ default: m.CertificatesView })));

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

const TrafficLights = () => (
  <div className="flex items-center gap-[6px]" aria-hidden>
    <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]/85" />
    <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]/85" />
    <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]/85" />
  </div>
);

const Shell = () => {

  const { tabs, activeId } = useWorkspace();
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const active = tabs.find((tb) => tb.id === activeId) ?? tabs[0];
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [active.id]);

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
      case 'projects':
        return <ProjectsView />;
      case 'skills':
        return <SkillsView />;
      case 'certificates':
        return <CertificatesView />;
      default:
        return <ReadmeView />;
    }
  };

  return (
    <div className="desktop-bg relative flex h-dvh flex-col overflow-hidden text-foreground">
      <MenuBar context={`workspace / ${active.label}`} />

      {/* Desktop stage */}
      <div className="relative flex min-h-0 flex-1 flex-col px-0 pb-[calc(4.25rem+env(safe-area-inset-bottom))] pt-0 sm:px-4 sm:pb-20 sm:pt-4 lg:px-8 lg:pt-6">
        <motion.section
          initial={reduced ? false : { opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 210, damping: 26 }}
          className="os-window relative flex min-h-0 flex-1 overflow-hidden rounded-none sm:rounded-2xl"
          aria-label={language === 'ar' ? 'نافذة مساحة العمل' : 'Workspace window'}
        >
          {/* Sidebar */}
          <aside className="hidden w-[248px] shrink-0 flex-col border-e border-border/60 bg-background/30 lg:flex">
            <div className="flex h-10 shrink-0 items-center px-4">
              <TrafficLights />
            </div>
            <div className="min-h-0 flex-1">
              <Explorer />
            </div>
          </aside>

          {/* Editor pane */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-10 shrink-0 items-center gap-3 border-b border-border/50 px-3 lg:px-4">
              <span className="lg:hidden">
                <TrafficLights />
              </span>
              <p className="truncate font-mono text-[11px] text-muted-foreground">{active.label}</p>
            </div>

            <div className="hidden sm:block"><TabBar /></div>

            <main ref={mainRef} id="content" className="relative min-h-0 flex-1 overflow-y-auto">
              <Suspense fallback={<ViewFallback />}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {renderView()}
                    <SectionPager tab={active} />
                  </motion.div>
                </AnimatePresence>
              </Suspense>
            </main>

            <footer className="flex h-8 shrink-0 items-center gap-4 border-t border-border/50 bg-background/25 px-4 font-mono text-[10px] text-muted-foreground">
              <span className="truncate">{active.label}</span>
              <span className="ms-auto hidden sm:inline">UTF-8</span>
              <span className="hidden sm:inline">{language.toUpperCase()}</span>
            </footer>
          </div>
        </motion.section>
      </div>

      <Dock />
      <CommandPalette />
    </div>
  );
};

const WorkspaceLayout = memo(Shell);
WorkspaceLayout.displayName = 'WorkspaceLayout';

export default WorkspaceLayout;


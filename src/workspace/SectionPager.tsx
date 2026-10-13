import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWorkspace, type Tab } from './WorkspaceContext';
import { projectsTab, skillsTab, certificatesTab, sectionOf, sections } from './tabs';

/** Previous / next section links + "back to list" for detail pages. */
const SectionPager = ({ tab }: { tab: Tab }) => {
  const { openTab } = useWorkspace();
  const { language } = useLanguage();
  const ar = language === 'ar';
  const idx = sections.findIndex((s) => s.key === sectionOf(tab));
  const prev = sections[idx - 1];
  const next = sections[idx + 1];
  const backTo =
    tab.kind === 'project' ? projectsTab : tab.kind === 'skill' ? skillsTab : tab.kind === 'certificate' ? certificatesTab : null;
  const lbl = (s: (typeof sections)[number]) => s.label[ar ? 'ar' : 'en'];
  const btn =
    'flex flex-1 flex-col gap-1 rounded-xl border border-border/60 bg-card/30 px-4 py-3 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <nav aria-label={ar ? 'التنقل بين الأقسام' : 'Section navigation'} className="mx-auto w-full max-w-5xl px-6 pb-14 md:px-12">
      {backTo && (
        <button type="button" onClick={() => openTab(backTo)} className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-accent">
          <ArrowLeft className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />
          {ar ? `العودة إلى كل ${lbl(sections[idx])}` : `Back to all ${lbl(sections[idx]).toLowerCase()}`}
        </button>
      )}
      <div className="flex gap-3 border-t border-border/50 pt-6">
        {prev ? (
          <button type="button" onClick={() => openTab(prev.tab)} className={`${btn} items-start text-start`}>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <ArrowLeft className="h-3 w-3 rtl:-scale-x-100" aria-hidden />{ar ? 'السابق' : 'Previous'}
            </span>
            <span className="text-sm text-foreground">{lbl(prev)}</span>
          </button>
        ) : <span className="flex-1" />}
        {next ? (
          <button type="button" onClick={() => openTab(next.tab)} className={`${btn} items-end text-end`}>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {ar ? 'التالي' : 'Next'}<ArrowRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden />
            </span>
            <span className="text-sm text-foreground">{lbl(next)}</span>
          </button>
        ) : <span className="flex-1" />}
      </div>
    </nav>
  );
};

export default SectionPager;

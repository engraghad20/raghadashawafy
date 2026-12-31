import { memo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  FileText,
  FolderCode,
  Rocket,
  Sparkles,
  Terminal,
  UserRound,
} from 'lucide-react';
import { useWorkspace } from './WorkspaceContext';
import { sectionOf, sections, type SectionKey } from './tabs';
import { useLanguage } from '@/contexts/LanguageContext';

const icons: Record<SectionKey, typeof FileText> = {
  home: FileText, about: UserRound, experience: Rocket, projects: FolderCode,
  skills: Sparkles, certificates: Award, contact: Terminal,
};
const items = sections.map((s) => ({ key: s.key, label: s.label, icon: icons[s.key], tab: s.tab }));

const Dock = memo(() => {
  const { openTab, activeId, tabs } = useWorkspace();
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const activeSection = sectionOf(activeTab);
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  // Proximity magnification: neighbours of the hovered icon lift slightly less.
  const scaleFor = (index: number) => {
    if (reduced || hovered === null) return 1;
    const hi = items.findIndex((i) => i.key === hovered);
    const d = Math.abs(hi - index);
    if (d === 0) return 1.22;
    if (d === 1) return 1.1;
    if (d === 2) return 1.03;
    return 1;
  };

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-0 sm:pb-4">
      <motion.nav
        aria-label={language === 'ar' ? 'شريط التنقل' : 'Dock navigation'}
        initial={reduced ? false : { y: 34, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.15 }}
        onMouseLeave={() => setHovered(null)}
        className="dock-surface pointer-events-auto flex max-w-full items-end gap-1 overflow-x-auto px-2 pb-5 pt-2 sm:max-w-[95vw] sm:py-2 [scrollbar-width:none] sm:gap-1.5 sm:px-2.5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => {
          const active = item.key === activeSection;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.key}
              type="button"
              onClick={() => openTab(item.tab)}
              onMouseEnter={() => setHovered(item.key)}
              onFocus={() => setHovered(item.key)}
              onBlur={() => setHovered(null)}
              aria-current={active ? 'page' : undefined}
              aria-label={item.label[language === 'ar' ? 'ar' : 'en']}
              animate={{ scale: scaleFor(i) }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              style={{ originY: 1 }}
              className="group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-border/50 bg-secondary/40 text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-secondary/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-transparent aria-[current=page]:border-accent/50 aria-[current=page]:text-accent sm:h-11 sm:w-11"
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden />
              <span className="absolute -bottom-3.5 whitespace-nowrap text-[9px] leading-none sm:hidden">{item.label[language === 'ar' ? 'ar' : 'en']}</span>
              <span className="sr-only sm:not-sr-only sm:hidden">{item.label[language === 'ar' ? 'ar' : 'en']}</span>

              {/* Tooltip */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-9 hidden sm:block whitespace-nowrap rounded-md border border-border/60 bg-popover/90 px-2 py-1 font-mono text-[10px] text-foreground opacity-0 shadow-md backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {item.label[language === 'ar' ? 'ar' : 'en']}
              </span>

              {/* Active indicator */}
              <span
                aria-hidden
                className={`absolute -bottom-1 hidden h-1 w-1 sm:block rounded-full bg-accent transition-opacity duration-200 ${
                  active ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </motion.button>
          );
        })}
      </motion.nav>
    </div>
  );
});
Dock.displayName = 'Dock';

export default Dock;

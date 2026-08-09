import { memo, useRef, useState } from 'react';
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
import { useWorkspace, type Tab } from './WorkspaceContext';
import {
  aboutTab,
  certTab,
  leadershipTab,
  projectTab,
  readmeTab,
  skillTab,
  terminalTab,
} from './tabs';
import { certificates, projects, skillFiles } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

type DockItem = {
  key: string;
  label: { en: string; ar: string };
  icon: typeof FileText;
  tab: Tab;
  match: (activeId: string) => boolean;
};

const items: DockItem[] = [
  {
    key: 'readme',
    label: { en: 'Home', ar: 'الرئيسية' },
    icon: FileText,
    tab: readmeTab,
    match: (id) => id === 'readme',
  },
  {
    key: 'about',
    label: { en: 'About', ar: 'نبذة' },
    icon: UserRound,
    tab: aboutTab,
    match: (id) => id === 'about',
  },
  {
    key: 'projects',
    label: { en: 'Projects', ar: 'المشاريع' },
    icon: FolderCode,
    tab: projectTab(projects[0].id),
    match: (id) => id.startsWith('project:'),
  },
  {
    key: 'experience',
    label: { en: 'Experience', ar: 'الخبرات' },
    icon: Rocket,
    tab: leadershipTab,
    match: (id) => id === 'leadership' || id === 'experience',
  },
  {
    key: 'certificates',
    label: { en: 'Certificates', ar: 'الشهادات' },
    icon: Award,
    tab: certTab(certificates[0].id),
    match: (id) => id.startsWith('cert:'),
  },
  {
    key: 'skills',
    label: { en: 'Skills', ar: 'المهارات' },
    icon: Sparkles,
    tab: skillTab(skillFiles[0].id),
    match: (id) => id.startsWith('skill:'),
  },
  {
    key: 'contact',
    label: { en: 'Contact', ar: 'التواصل' },
    icon: Terminal,
    tab: terminalTab,
    match: (id) => id === 'terminal',
  },
];

const Dock = memo(() => {
  const { openTab, activeId } = useWorkspace();
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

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
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center pb-3 sm:pb-4">
      <motion.nav
        ref={ref}
        aria-label={language === 'ar' ? 'شريط التنقل' : 'Dock navigation'}
        initial={reduced ? false : { y: 34, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.15 }}
        onMouseLeave={() => setHovered(null)}
        className="dock-surface pointer-events-auto flex max-w-[95vw] items-end gap-1 overflow-x-auto px-2 py-2 [scrollbar-width:none] sm:gap-1.5 sm:px-2.5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => {
          const active = item.match(activeId);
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
              animate={{ scale: scaleFor(i) }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              style={{ originY: 1 }}
              className="group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-border/50 bg-secondary/40 text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-secondary/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-transparent aria-[current=page]:border-accent/50 aria-[current=page]:text-accent"
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden />
              <span className="sr-only">{item.label[language === 'ar' ? 'ar' : 'en']}</span>

              {/* Tooltip */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-border/60 bg-popover/90 px-2 py-1 font-mono text-[10px] text-foreground opacity-0 shadow-md backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {item.label[language === 'ar' ? 'ar' : 'en']}
              </span>

              {/* Active indicator */}
              <span
                aria-hidden
                className={`absolute -bottom-1 h-1 w-1 rounded-full bg-accent transition-opacity duration-200 ${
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

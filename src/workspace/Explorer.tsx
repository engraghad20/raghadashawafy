import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, FileText, FileCode2, FileBadge, Terminal, GitBranch, Search, Rocket } from 'lucide-react';
import { useWorkspace } from './WorkspaceContext';
import { aboutTab, leadershipTab, certTab, experienceTab, projectTab, readmeTab, skillTab, terminalTab } from './tabs';
import { certificates, projects, skillFiles, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

const rowBase =
  'group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const Row = ({
  active,
  onClick,
  icon,
  label,
  depth = 0,
  hint,
}: {
  active?: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  depth?: number;
  hint?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={active ? 'true' : undefined}
    className={`${rowBase} ${
      active
        ? 'bg-accent/10 text-foreground'
        : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
    }`}
    style={{ paddingInlineStart: `${0.5 + depth * 0.85}rem` }}
  >
    <span className={active ? 'text-accent' : 'text-muted-foreground/70'}>{icon}</span>
    <span className="truncate font-mono text-[13px]">{label}</span>
    {hint && <span className="ms-auto shrink-0 text-[10px] text-muted-foreground/60">{hint}</span>}
    {active && (
      <motion.span
        layoutId="explorer-marker"
        className="ms-auto h-4 w-[2px] shrink-0 rounded-full bg-accent"
        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
      />
    )}
  </button>
);

const Folder = ({
  label,
  count,
  children,
  defaultOpen = false,
}: {
  label: string;
  count: number;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`${rowBase} text-muted-foreground hover:text-foreground`}
      >
        <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.18 }} className="text-muted-foreground/70">
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        </motion.span>
        <span className="font-mono text-[13px]">{label}</span>
        <span className="ms-auto text-[10px] text-muted-foreground/60">{count}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-0.5 pt-0.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Explorer = memo(() => {
  const { openTab, activeId, setPaletteOpen } = useWorkspace();
  const { t, language } = useLanguage();
  const lang = language as Lang;

  return (
    <nav aria-label={t('ws.explorer')} className="flex h-full flex-col">
      <div className="flex items-center justify-between px-3 pb-2.5 pt-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/80">
          {t('ws.explorer')}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        className="mx-2 mb-3 flex items-center gap-2 rounded-lg border border-border/60 bg-secondary/35 px-2.5 py-1.5 text-xs text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Search className="h-3.5 w-3.5" aria-hidden />
        <span>{t('ws.search')}</span>
        <kbd className="ms-auto rounded border border-border/70 px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
      </button>


      <div className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-6">
        <Row
          active={activeId === 'readme'}
          onClick={() => openTab(readmeTab)}
          icon={<FileText className="h-3.5 w-3.5" aria-hidden />}
          label="README.md"
        />
        <Row
          active={activeId === 'about'}
          onClick={() => openTab(aboutTab)}
          icon={<FileCode2 className="h-3.5 w-3.5" aria-hidden />}
          label="about_me.ts"
        />

        <Folder label="Projects/" count={projects.length} defaultOpen>
          {projects.map((p) => (
            <Row
              key={p.id}
              depth={1}
              active={activeId === `project:${p.id}`}
              onClick={() => openTab(projectTab(p.id))}
              icon={<FileCode2 className="h-3.5 w-3.5" aria-hidden />}
              label={p.file}
            />
          ))}
        </Folder>

        <Folder label="Skills/" count={skillFiles.length}>
          {skillFiles.map((s) => (
            <Row
              key={s.id}
              depth={1}
              active={activeId === `skill:${s.id}`}
              onClick={() => openTab(skillTab(s.id))}
              icon={<FileCode2 className="h-3.5 w-3.5" aria-hidden />}
              label={s.file}
            />
          ))}
        </Folder>

        <Folder label="Certificates/" count={certificates.length}>
          {certificates.map((c) => (
            <Row
              key={c.id}
              depth={1}
              active={activeId === `cert:${c.id}`}
              onClick={() => openTab(certTab(c.id))}
              icon={<FileBadge className="h-3.5 w-3.5" aria-hidden />}
              label={c.file}
              hint={c.date}
            />
          ))}
        </Folder>

        <Row
          active={activeId === 'leadership'}
          onClick={() => openTab(leadershipTab)}
          icon={<Rocket className="h-3.5 w-3.5" aria-hidden />}
          label="Leadership.md"
        />
        <Row
          active={activeId === 'experience'}
          onClick={() => openTab(experienceTab)}
          icon={<GitBranch className="h-3.5 w-3.5" aria-hidden />}
          label="Experience.log"
        />
        <Row
          active={activeId === 'terminal'}
          onClick={() => openTab(terminalTab)}
          icon={<Terminal className="h-3.5 w-3.5" aria-hidden />}
          label="Contact.sh"
        />
      </div>

      <div className="border-t border-border/60 px-4 py-3">
        <p className="font-mono text-[10px] leading-relaxed text-muted-foreground/70">
          {lang === 'ar' ? 'مساحة عمل' : 'workspace'} · {projects.length}{' '}
          {lang === 'ar' ? 'مشروع' : 'projects'}
        </p>
      </div>
    </nav>
  );
});
Explorer.displayName = 'Explorer';

export default Explorer;

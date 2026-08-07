import { ArrowRight } from 'lucide-react';
import { pick, projects, skillFiles, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWorkspace } from '../WorkspaceContext';
import { projectTab } from '../tabs';
import { Chip, SectionLabel, Surface } from './primitives';

const SkillView = ({ id }: { id: string }) => {
  const { t, language } = useLanguage();
  const lang = language as Lang;
  const { openTab } = useWorkspace();
  const skill = skillFiles.find((s) => s.id === id);
  if (!skill) return null;

  const related = skill.relatedProjects
    .map((pid) => projects.find((p) => p.id === pid))
    .filter(Boolean);

  return (
    <Surface>
      <p className="mb-3 font-mono text-xs text-muted-foreground">Skills/{skill.file}</p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {skill.label}
      </h1>

      <hr className="my-10 border-border/60" />

      <SectionLabel>{t('ws.ecosystem')}</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {skill.items.map((i) => (
          <Chip key={i}>{i}</Chip>
        ))}
      </div>

      {related.length > 0 && (
        <>
          <hr className="my-10 border-border/60" />
          <SectionLabel>{t('ws.appliedIn')}</SectionLabel>
          <ul className="space-y-1">
            {related.map((p) => (
              <li key={p!.id}>
                <button
                  type="button"
                  onClick={() => openTab(projectTab(p!.id))}
                  className="group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start transition-colors duration-200 hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="truncate text-sm text-foreground">{pick(p!.title, lang)}</span>
                  <ArrowRight
                    className="ms-auto h-4 w-4 shrink-0 text-muted-foreground/40 transition-colors group-hover:text-muted-foreground rtl:rotate-180"
                    aria-hidden
                  />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Surface>
  );
};

export default SkillView;

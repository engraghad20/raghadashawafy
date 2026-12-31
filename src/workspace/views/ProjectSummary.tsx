import { ExternalLink, Github } from 'lucide-react';
import { pick, type Lang, type Project } from '@/data/portfolio';
import { Chip } from './primitives';

export const ProjectSummary = ({ project, lang }: { project: Project; lang: Lang }) => (
  <>
    <p className="mt-3 text-sm leading-[1.85] text-muted-foreground">{pick(project.description, lang)}</p>
    <p className="mb-2 mt-5 text-xs font-medium text-foreground">{lang === 'ar' ? 'المهارات والتقنيات' : 'Skills & technologies'}</p>
    <div className="flex flex-wrap gap-1.5">
      {project.stack.map((skill) => <Chip key={skill}>{skill}</Chip>)}
    </div>
    <div className="mt-auto flex flex-wrap gap-2 border-t border-border/50 pt-4" style={{ marginTop: '1.25rem' }}>
      {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border/70 px-3 text-xs font-medium text-foreground transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Github className="h-4 w-4" aria-hidden />{lang === 'ar' ? 'مستودع GitHub' : 'GitHub repository'}</a>}
      {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 text-xs font-medium text-accent transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ExternalLink className="h-4 w-4" aria-hidden />{lang === 'ar' ? 'عرض المشروع' : 'Live project'}</a>}
    </div>
  </>
);
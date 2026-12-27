import { ExternalLink, Github } from 'lucide-react';
import { pick, projects, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { Chip, SectionLabel, Surface } from './primitives';

const ProjectView = ({ id }: { id: string }) => {
  const { t, language } = useLanguage();
  const lang = language as Lang;
  const project = projects.find((p) => p.id === id);

  if (!project) return null;

  return (
    <Surface>
      <p className="mb-3 font-mono text-xs text-muted-foreground">Projects/{project.file}</p>
      <h1 className="text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-[1.9rem]">
        {pick(project.title, lang)}
      </h1>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm text-foreground transition-colors duration-200 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Github className="h-4 w-4" aria-hidden />
            {t('projects.viewCode')}
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-accent-foreground transition-transform duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            {t('projects.viewLive')}
          </a>
        )}
      </div>

      <hr className="my-10 border-border/60" />

      <SectionLabel>{t('ws.overview')}</SectionLabel>
      <p className="text-[16.5px] leading-[1.9] text-muted-foreground">
        {pick(project.description, lang)}
      </p>

      <hr className="my-10 border-border/60" />

      <SectionLabel>{t('ws.techStack')}</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      <hr className="my-10 border-border/60" />

      <SectionLabel>{t('ws.gallery')}</SectionLabel>
      <figure className={`overflow-hidden rounded-xl border border-border/70 bg-card/40 ${project.portrait ? 'px-6 py-8' : ''}`}>
        {project.portrait ? (
          <img
            src={project.image}
            alt={pick(project.title, lang)}
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-full max-w-[460px] rounded-lg"
          />
        ) : (
          <div className="aspect-video">
            <img
              src={project.image}
              alt={pick(project.title, lang)}
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </figure>

      {(project.github || project.live) && (
        <>
          <hr className="my-10 border-border/60" />
          <SectionLabel>{t('ws.deployment')}</SectionLabel>
          <ul className="space-y-2 font-mono text-[12.5px]">
            {project.live && (
              <li className="text-muted-foreground">
                live →{' '}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {project.live}
                </a>
              </li>
            )}
            {project.github && (
              <li className="break-all text-muted-foreground">
                repo →{' '}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {project.github}
                </a>
              </li>
            )}
          </ul>
        </>
      )}
    </Surface>
  );
};

export default ProjectView;

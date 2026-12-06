import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { pick, projects, type Project } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';
import { Reveal, SectionHeading } from './ui';

const ProjectsSection = ({ onSelect }: { onSelect: (project: Project) => void }) => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  const reduced = useReducedMotion();
  return (
    <section id="projects" className="editorial-section">
      <div className="page-shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><SectionHeading index={c.projectsIndex} title={c.projectsTitle} body={c.projectsBody} /></div>
          <Reveal className="lg:col-span-3 lg:col-start-10 lg:text-end"><p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{c.allWork}<br /><span className="mt-2 inline-block text-3xl tracking-[-0.04em] text-foreground">13 / 13</span></p></Reveal>
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={reduced ? false : { opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`project-editorial-card ${i % 2 ? 'md:mt-24' : ''}`}
            >
              <button type="button" onClick={() => onSelect(project)} className="group block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background">
                <div className="project-image-wrap">
                  <img src={project.image} alt={pick(project.title, language)} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" className="project-image" />
                  <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
                  <span className="project-open"><ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" /></span>
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <h3 className="max-w-xl text-xl font-semibold leading-[1.35] tracking-[-0.025em] text-foreground md:text-2xl">{pick(project.title, language)}</h3>
                  <span className="mt-1 font-mono text-[10px] text-muted-foreground">{String(i + 1).padStart(2, '0')} / 13</span>
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted-foreground">{pick(project.description, language)}</p>
                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2" aria-label={c.stack}>
                  {project.stack.map((tech) => <li key={tech} className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{tech}</li>)}
                </ul>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

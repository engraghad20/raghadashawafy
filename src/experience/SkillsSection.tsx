import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { pick, projects, skillFiles, softSkills, type Project } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';
import { Reveal, SectionHeading } from './ui';

const SkillsSection = ({ onSelectProject }: { onSelectProject: (project: Project) => void }) => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  const [active, setActive] = useState(skillFiles[0].id);
  const reduced = useReducedMotion();
  return (
    <section id="skills" className="editorial-section bg-secondary/45">
      <div className="page-shell">
        <SectionHeading index={c.skillsIndex} title={c.skillsTitle} body={c.skillsBody} />
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {skillFiles.map((skill, i) => {
              const selected = active === skill.id;
              return (
                <Reveal key={skill.id} delay={i * 0.035}>
                  <button type="button" onClick={() => setActive(skill.id)} className={`skill-row ${selected ? 'skill-row-active' : ''}`} aria-expanded={selected} aria-controls="skill-detail">
                    <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                    <span className="text-lg font-medium tracking-[-0.02em]">{skill.label}</span>
                    <Plus className={`ms-auto h-4 w-4 transition-transform duration-300 ${selected ? 'rotate-45 text-accent' : ''}`} />
                  </button>
                </Reveal>
              );
            })}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <AnimatePresence mode="wait">
              {skillFiles.filter((skill) => skill.id === active).map((skill) => {
                const related = skill.relatedProjects.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => Boolean(p));
                return (
                  <motion.div id="skill-detail" key={skill.id} initial={reduced ? false : { opacity: 0, x: language === 'ar' ? -18 : 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="skill-detail">
                    <div className="flex items-center justify-between gap-4"><p className="eyebrow">{skill.file}</p><span className="font-mono text-[10px] text-muted-foreground">{skill.items.length} {language === 'ar' ? 'عناصر' : 'entries'}</span></div>
                    <h3 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-foreground">{skill.label}</h3>
                    <ul className="mt-8 flex flex-wrap gap-2">{skill.items.map((item) => <li key={item} className="tech-pill">{item}</li>)}</ul>
                    {related.length > 0 && <div className="mt-10 border-t border-border pt-7"><p className="eyebrow">{c.applied}</p><div className="mt-4 space-y-1">{related.map((project) => <button key={project.id} type="button" onClick={() => onSelectProject(project)} className="related-project"><span>{pick(project.title, language)}</span><span className="text-accent">↗</span></button>)}</div></div>}
                  </motion.div>
                );
              })}
            </AnimatePresence>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{c.noLevels}</p>
          </div>
        </div>
        <Reveal className="mt-20 border-t border-border pt-10"><p className="eyebrow">{c.soft}</p><div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">{softSkills.map((skill) => <span key={skill.en} className="soft-skill">{pick(skill, language)}</span>)}</div></Reveal>
      </div>
    </section>
  );
};

export default SkillsSection;

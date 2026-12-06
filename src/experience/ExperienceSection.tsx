import { ArrowUpRight } from 'lucide-react';
import { leadership, pick } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';
import { Reveal, SectionHeading } from './ui';

const ExperienceSection = () => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  return (
    <section id="experience" className="editorial-section bg-secondary/45">
      <div className="page-shell">
        <SectionHeading index={c.experienceIndex} title={c.experienceTitle} />
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="venture-card">
              <div className="venture-orbit" aria-hidden="true"><span /><span /><span /></div>
              <p className="eyebrow text-accent">{pick(leadership.period, language)}</p>
              <h3 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-card-foreground">{leadership.org}</h3>
              <p className="mt-2 text-sm text-accent">{pick(leadership.tagline, language)}</p>
              <p className="mt-8 text-xl font-medium leading-snug text-card-foreground">{pick(leadership.role, language)}</p>
              <a href={leadership.website} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex min-h-12 items-center gap-3 text-sm text-card-foreground underline decoration-accent/60 underline-offset-8 transition-colors hover:text-accent">
                {c.visit}<ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </a>
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal><p className="section-copy">{pick(leadership.description, language)}</p></Reveal>
            <div className="mt-12">
              {leadership.sections.map((section, i) => (
                <Reveal key={section.index} delay={i * 0.06} className="experience-group">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-accent">{section.index}</span>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">{pick(section.label, language)}</h3>
                  </div>
                  <ul className="mt-6 space-y-4">
                    {section.items[language].map((item) => <li key={item} className="experience-item">{item}</li>)}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

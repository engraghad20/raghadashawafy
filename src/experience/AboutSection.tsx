import { ArrowDownLeft, ArrowDownRight } from 'lucide-react';
import { aboutFocus, aboutParagraphs, pick, profile, softSkills } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';
import { Reveal, SectionHeading } from './ui';

const AboutSection = () => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  return (
    <section id="about" className="editorial-section">
      <div className="page-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><SectionHeading index={c.aboutIndex} title={c.aboutTitle} body={c.aboutBody} /></div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-20">
            {aboutParagraphs.map((p, i) => (
              <Reveal key={p.en} delay={i * 0.07}><p className={`about-paragraph ${i === 0 ? 'about-paragraph-lead' : ''}`}>{pick(p, language)}</p></Reveal>
            ))}
            <Reveal className="mt-10 flex items-center gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
              {language === 'ar' ? <ArrowDownLeft className="h-4 w-4 text-accent" /> : <ArrowDownRight className="h-4 w-4 text-accent" />}
              <span>{c.identity}: {pick(profile.location, language)}</span>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid border-y border-border md:grid-cols-2">
          {aboutFocus.map((focus, i) => (
            <Reveal key={focus.en} delay={i * 0.06} className="focus-cell">
              <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
              <p>{pick(focus, language)}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">{c.soft}</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-4 lg:col-span-9">
            {softSkills.map((skill) => <li key={skill.en} className="soft-skill">{pick(skill, language)}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutSection;

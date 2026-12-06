import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { pick, profile } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { experienceCopy } from './copy';
import { Reveal, SectionHeading } from './ui';

const ContactSection = () => {
  const { language } = useLanguage();
  const c = experienceCopy[language];
  return (
    <section id="contact" className="contact-section">
      <div className="page-shell py-24 md:py-36">
        <SectionHeading index={c.contactIndex} title={c.contactTitle} body={c.contactBody} />
        <Reveal className="mt-14">
          <a href={`mailto:${profile.email}`} className="contact-email group">{profile.email}<ArrowUpRight className="h-7 w-7 shrink-0 text-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 rtl:-scale-x-100 md:h-10 md:w-10" /></a>
        </Reveal>
        <div className="mt-16 grid border-y border-border md:grid-cols-3">
          <a href={`tel:${profile.phone}`} className="contact-cell"><Phone className="h-5 w-5 text-accent" /><span><small>{c.phone}</small><bdi dir="ltr">{profile.phone}</bdi></span></a>
          <div className="contact-cell"><MapPin className="h-5 w-5 text-accent" /><span><small>{c.location}</small>{pick(profile.location, language)}</span></div>
          <a href={`mailto:${profile.email}`} className="contact-cell"><Mail className="h-5 w-5 text-accent" /><span><small>{c.email}</small>{language === 'ar' ? 'راسليني مباشرة' : 'Write me directly'}</span></a>
        </div>
        <Reveal className="mt-12"><p className="eyebrow">{c.social}</p><div className="mt-5 flex flex-wrap gap-3">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button-secondary"><Linkedin className="h-4 w-4" />LinkedIn<ArrowUpRight className="h-3.5 w-3.5" /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="button-secondary"><Github className="h-4 w-4" />GitHub<ArrowUpRight className="h-3.5 w-3.5" /></a>
          <a href={profile.x} target="_blank" rel="noopener noreferrer" className="button-secondary"><span className="font-semibold">X</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
        </div></Reveal>
      </div>
    </section>
  );
};

export default ContactSection;

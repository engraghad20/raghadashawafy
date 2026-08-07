import { aboutFocus, aboutParagraphs, pick, profile, softSkills, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { Chip, SectionLabel, Surface } from './primitives';

const CodeLine = ({ children }: { children: React.ReactNode }) => (
  <span className="block whitespace-pre-wrap font-mono text-[12.5px] leading-relaxed">{children}</span>
);

const AboutView = () => {
  const { t, language } = useLanguage();
  const lang = language as Lang;

  return (
    <Surface>
      <p className="mb-3 font-mono text-xs text-muted-foreground">/about/about_me.ts</p>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {t('about.title')}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">{t('about.subtitle')}</p>

      {/* Source-code framing */}
      <div className="mt-10 overflow-hidden rounded-xl border border-border/70 bg-card/60">
        <div className="border-b border-border/70 px-4 py-2 font-mono text-[11px] text-muted-foreground">
          about_me.ts
        </div>
        <div className="px-4 py-4 text-muted-foreground">
          <CodeLine>
            <span className="text-muted-foreground/60">{'// '}{t('ws.identity')}</span>
          </CodeLine>
          <CodeLine>
            <span className="text-accent">const</span> engineer:{' '}
            <span className="text-accent/80">Profile</span> = {'{'}
          </CodeLine>
          <CodeLine>
            {'  '}name: <span className="text-foreground">&quot;{pick(profile.name, lang)}&quot;</span>,
          </CodeLine>
          <CodeLine>
            {'  '}role: <span className="text-foreground">&quot;{pick(profile.role, lang)}&quot;</span>,
          </CodeLine>
          <CodeLine>
            {'  '}location: <span className="text-foreground">&quot;{pick(profile.location, lang)}&quot;</span>,
          </CodeLine>
          <CodeLine>{'};'}</CodeLine>
        </div>
      </div>

      <div className="mt-12 space-y-6">
        {aboutParagraphs.map((p, i) => (
          <p key={i} className="text-[17px] leading-[1.9] text-muted-foreground">
            {pick(p, lang)}
          </p>
        ))}
      </div>

      <hr className="my-12 border-border/60" />

      <SectionLabel>{t('ws.focusAreas')}</SectionLabel>
      <ul className="grid gap-3 sm:grid-cols-2">
        {aboutFocus.map((f, i) => (
          <li
            key={i}
            className="rounded-lg border border-border/70 bg-card/40 px-4 py-3 text-sm text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:text-foreground"
          >
            {pick(f, lang)}
          </li>
        ))}
      </ul>

      <hr className="my-12 border-border/60" />

      <SectionLabel>{t('skills.soft')}</SectionLabel>
      <div className="flex flex-wrap gap-2">
        {softSkills.map((s, i) => (
          <Chip key={i}>{pick(s, lang)}</Chip>
        ))}
      </div>
    </Surface>
  );
};

export default AboutView;

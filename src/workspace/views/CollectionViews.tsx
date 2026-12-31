import { ArrowUpRight } from 'lucide-react';
import { certificates, pick, projects, skillFiles, softSkills, type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWorkspace } from '../WorkspaceContext';
import { certTab, projectTab, skillTab } from '../tabs';
import { Chip, SectionLabel, Surface } from './primitives';
import { ProjectSummary } from './ProjectSummary';

const Header = ({ path, title, sub }: { path: string; title: string; sub: string }) => (
  <>
    <p className="mb-3 font-mono text-xs text-muted-foreground">{path}</p>
    <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{title}</h1>
    <p className="mt-2 text-sm text-muted-foreground">{sub}</p>
  </>
);

const cardCls =
  'group flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card/40 text-start transition-colors duration-200 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export const ProjectsView = () => {
  const { language } = useLanguage();
  const lang = language as Lang;
  const { openTab } = useWorkspace();
  const ar = lang === 'ar';
  return (
    <Surface wide>
      <Header
        path="Projects/"
        title={ar ? 'المشاريع' : 'Projects'}
        sub={ar ? `${projects.length} مشروعًا — اضغط على أي مشروع لعرض تفاصيله.` : `${projects.length} projects — select one to see the details.`}
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} aria-label={pick(p.title, lang)} className={cardCls}>
            <button type="button" aria-label={pick(p.title, lang)} onClick={() => openTab(projectTab(p.id))} className="aspect-video overflow-hidden bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
              <img src={p.image} alt={pick(p.title, lang)} loading="lazy" className={`h-full w-full ${p.imageFit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-500 group-hover:scale-[1.03]`} />
            </button>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-[15px] font-medium leading-snug text-foreground">
                <button type="button" onClick={() => openTab(projectTab(p.id))} className="flex w-full items-start justify-between gap-2 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {pick(p.title, lang)}
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent rtl:-scale-x-100" aria-hidden />
                </button>
              </h3>
              <ProjectSummary project={p} lang={lang} />
            </div>
          </article>
        ))}
      </div>
    </Surface>
  );
};

export const SkillsView = () => {
  const { language } = useLanguage();
  const lang = language as Lang;
  const { openTab } = useWorkspace();
  const ar = lang === 'ar';
  return (
    <Surface wide>
      <Header path="Skills/" title={ar ? 'المهارات' : 'Skills'} sub={ar ? 'التقنيات التي أعمل بها، مصنّفة حسب المجال.' : 'Technologies I work with, grouped by area.'} />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {skillFiles.map((s) => (
          <button key={s.id} type="button" onClick={() => openTab(skillTab(s.id))} className={`${cardCls} p-5`}>
            <p className="font-mono text-[11px] text-muted-foreground">{s.file}</p>
            <h3 className="mt-1 text-[15px] font-medium text-foreground">{s.label}</h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.items.map((i) => <Chip key={i}>{i}</Chip>)}
            </div>
          </button>
        ))}
      </div>
      <div className="mt-12">
        <SectionLabel>{ar ? 'المهارات الشخصية' : 'Soft skills'}</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {softSkills.map((s) => <Chip key={s.en}>{pick(s, lang)}</Chip>)}
        </div>
      </div>
    </Surface>
  );
};

export const CertificatesView = () => {
  const { language } = useLanguage();
  const lang = language as Lang;
  const { openTab } = useWorkspace();
  const ar = lang === 'ar';
  return (
    <Surface wide>
      <Header path="Certificates/" title={ar ? 'الشهادات' : 'Certificates'} sub={ar ? 'مرتبة من الأحدث إلى الأقدم.' : 'Ordered from newest to oldest.'} />
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {certificates.map((c) => (
          <button key={c.id} type="button" onClick={() => openTab(certTab(c.id))} className={cardCls}>
            <div className="aspect-[4/3] overflow-hidden bg-secondary/30">
              <img src={c.image} alt={pick(c.title, lang)} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-[15px] font-medium leading-snug text-foreground">{pick(c.title, lang)}</h3>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">{c.issuer} · {c.date}</p>
            </div>
          </button>
        ))}
      </div>
    </Surface>
  );
};

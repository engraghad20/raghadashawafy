import type { Tab } from './WorkspaceContext';
import { certificates, projects, skillFiles, type Lang } from '@/data/portfolio';

export const readmeTab: Tab = { id: 'readme', kind: 'readme', label: 'README.md' };
export const aboutTab: Tab = { id: 'about', kind: 'about', label: 'about_me.ts' };
export const leadershipTab: Tab = { id: 'leadership', kind: 'leadership', label: 'Experience.md' };
export const experienceTab: Tab = { id: 'experience', kind: 'experience', label: 'Experience.log' };
export const terminalTab: Tab = { id: 'terminal', kind: 'terminal', label: 'Contact.sh' };

export const projectsTab: Tab = { id: 'projects', kind: 'projects', label: 'Projects/' };
export const skillsTab: Tab = { id: 'skills', kind: 'skills', label: 'Skills/' };
export const certificatesTab: Tab = { id: 'certificates', kind: 'certificates', label: 'Certificates/' };

/** Ordered visitor journey — single source of truth for Dock, Explorer and pager. */
export type SectionKey = 'home' | 'about' | 'experience' | 'projects' | 'skills' | 'certificates' | 'contact';
export const sections: { key: SectionKey; label: { en: string; ar: string }; tab: Tab }[] = [
  { key: 'home', label: { en: 'Home', ar: 'الرئيسية' }, tab: readmeTab },
  { key: 'about', label: { en: 'About', ar: 'نبذة' }, tab: aboutTab },
  { key: 'experience', label: { en: 'Experience', ar: 'الخبرة' }, tab: leadershipTab },
  { key: 'projects', label: { en: 'Projects', ar: 'المشاريع' }, tab: projectsTab },
  { key: 'skills', label: { en: 'Skills', ar: 'المهارات' }, tab: skillsTab },
  { key: 'certificates', label: { en: 'Certificates', ar: 'الشهادات' }, tab: certificatesTab },
  { key: 'contact', label: { en: 'Contact', ar: 'التواصل' }, tab: terminalTab },
];

export const sectionOf = (tab: Tab): SectionKey => {
  switch (tab.kind) {
    case 'about': return 'about';
    case 'leadership': case 'experience': return 'experience';
    case 'project': case 'projects': return 'projects';
    case 'skill': case 'skills': return 'skills';
    case 'certificate': case 'certificates': return 'certificates';
    case 'terminal': return 'contact';
    default: return 'home';
  }
};

export const projectTab = (id: string): Tab => {
  const p = projects.find((x) => x.id === id)!;
  return { id: `project:${id}`, kind: 'project', refId: id, label: p.file };
};

export const skillTab = (id: string): Tab => {
  const s = skillFiles.find((x) => x.id === id)!;
  return { id: `skill:${id}`, kind: 'skill', refId: id, label: s.file };
};

export const certTab = (id: string): Tab => {
  const c = certificates.find((x) => x.id === id)!;
  return { id: `cert:${id}`, kind: 'certificate', refId: id, label: c.file };
};

/** Lightweight fuzzy match: characters of `query` appear in order in `text`. */
export const fuzzyScore = (text: string, query: string): number => {
  if (!query) return 1;
  const t = text.toLowerCase();
  const q = query.toLowerCase().trim();
  if (t.includes(q)) return 100 - t.indexOf(q);
  let ti = 0;
  let score = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found === -1) return 0;
    score += found === ti ? 2 : 1;
    ti = found + 1;
  }
  return score;
};

export interface SearchEntry {
  tab: Tab;
  title: string;
  group: string;
  haystack: string;
}

export const buildSearchIndex = (lang: Lang, labels: Record<string, string>): SearchEntry[] => [
  { tab: readmeTab, title: labels.readme, group: labels.pages, haystack: 'readme home intro overview' },
  { tab: aboutTab, title: labels.about, group: labels.pages, haystack: 'about me story bio' },
  { tab: leadershipTab, title: labels.leadership, group: labels.pages, haystack: 'leadership cto co-founder bittobest startup edtech قيادة مؤسس' },
  { tab: projectsTab, title: labels.projects, group: labels.pages, haystack: 'projects all portfolio work مشاريع' },
  { tab: skillsTab, title: labels.skills, group: labels.pages, haystack: 'skills technologies مهارات' },
  { tab: certificatesTab, title: labels.certificates, group: labels.pages, haystack: 'certificates achievements شهادات' },
  { tab: terminalTab, title: labels.contact, group: labels.pages, haystack: 'contact terminal email hire collaborate' },
  ...projects.map((p) => ({
    tab: projectTab(p.id),
    title: p.title[lang],
    group: labels.projects,
    haystack: `${p.title.en} ${p.title.ar} ${p.stack.join(' ')} ${p.file}`,
  })),
  ...skillFiles.map((s) => ({
    tab: skillTab(s.id),
    title: `${s.label} · ${s.file}`,
    group: labels.skills,
    haystack: `${s.label} ${s.file} ${s.items.join(' ')}`,
  })),
  ...certificates.map((c) => ({
    tab: certTab(c.id),
    title: c.title[lang],
    group: labels.certificates,
    haystack: `${c.title.en} ${c.title.ar} ${c.issuer} ${c.date}`,
  })),
];

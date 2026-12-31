import { useEffect, useMemo, useState } from 'react';
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { useWorkspace } from './WorkspaceContext';
import { aboutTab, buildSearchIndex, leadershipTab, fuzzyScore, readmeTab, terminalTab } from './tabs';
import { type Lang } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { downloadCV } from '@/lib/downloadCV';

const CommandPalette = () => {
  const { paletteOpen, setPaletteOpen, openTab } = useWorkspace();
  const { t, language, setLanguage } = useLanguage();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const lang = language as Lang;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setPaletteOpen]);

  const index = useMemo(
    () =>
      buildSearchIndex(lang, {
        readme: 'README.md',
        about: t('nav.about'),
        experience: t('ws.experience'),
        leadership: t('ws.leadership'),
        contact: t('nav.contact'),
        pages: t('ws.pages'),
        projects: t('nav.projects'),
        skills: t('nav.skills'),
        certificates: t('nav.certificates'),
      }),
    [lang, t]
  );

  const results = useMemo(() => {
    const scored = index
      .map((e) => ({ e, score: fuzzyScore(`${e.title} ${e.haystack}`, query) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 24);
    const groups = new Map<string, typeof index>();
    scored.forEach(({ e }) => {
      groups.set(e.group, [...(groups.get(e.group) ?? []), e]);
    });
    return [...groups.entries()];
  }, [index, query]);

  const go = (fn: () => void) => {
    fn();
    setPaletteOpen(false);
    setQuery('');
  };

  return (
    <CommandDialog open={paletteOpen} onOpenChange={setPaletteOpen}>
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder={t('ws.searchPlaceholder')}
      />
      <CommandList className="max-h-[60vh]">
        <CommandEmpty>{t('ws.noResults')}</CommandEmpty>

        <CommandGroup heading={t('ws.commands')}>
          <CommandItem value="cmd-readme" onSelect={() => go(() => openTab(readmeTab))}>
            {t('ws.openReadme')}
          </CommandItem>
          <CommandItem value="cmd-about" onSelect={() => go(() => openTab(aboutTab))}>
            {t('nav.about')}
          </CommandItem>
          <CommandItem value="cmd-experience" onSelect={() => go(() => openTab(leadershipTab))}>
            {t('ws.experience')}
          </CommandItem>
          <CommandItem value="cmd-contact" onSelect={() => go(() => openTab(terminalTab))}>
            {t('nav.contact')}
          </CommandItem>
          <CommandItem
            value="cmd-resume"
            onSelect={() => go(() => { downloadCV().catch(() => window.alert(language === 'ar' ? 'تعذر التحميل. حاولي مرة أخرى.' : 'Download failed. Please try again.')); })}
          >
            Download CV
          </CommandItem>
          <CommandItem value="cmd-theme" onSelect={() => go(toggleTheme)}>
            {t('ws.toggleTheme')}
          </CommandItem>
          <CommandItem
            value="cmd-language"
            onSelect={() => go(() => setLanguage(language === 'en' ? 'ar' : 'en'))}
          >
            {language === 'en' ? 'العربية' : 'English'}
          </CommandItem>
        </CommandGroup>

        {results.map(([group, entries]) => (
          <CommandGroup key={group} heading={group}>
            {entries.map((e) => (
              <CommandItem key={e.tab.id} value={`${e.tab.id} ${e.title}`} onSelect={() => go(() => openTab(e.tab))}>
                <span className="truncate">{e.title}</span>
                <span className="ms-auto shrink-0 font-mono text-[10px] text-muted-foreground">
                  {e.tab.label}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;

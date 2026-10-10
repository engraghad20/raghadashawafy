import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type TabKind =
  | 'readme'
  | 'about'
  | 'project'
  | 'skill'
  | 'certificate'
  | 'leadership'
  | 'experience'
  | 'terminal'
  | 'projects'
  | 'skills'
  | 'certificates';

export interface Tab {
  id: string;
  kind: TabKind;
  refId?: string;
  label: string;
}

interface WorkspaceContextValue {
  tabs: Tab[];
  activeId: string;
  openTab: (tab: Tab) => void;
  closeTab: (id: string) => void;
  setActive: (id: string) => void;
  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (v: boolean) => void;
}

const README_TAB: Tab = { id: 'readme', kind: 'readme', label: 'README.md' };

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tabs, setTabs] = useState<Tab[]>([README_TAB]);
  const [activeId, setActiveId] = useState<string>(README_TAB.id);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const openTab = useCallback((tab: Tab) => {
    setTabs((prev) => (prev.some((t) => t.id === tab.id) ? prev : [...prev, tab]));
    setActiveId(tab.id);
    setMobileNavOpen(false);
  }, []);

  const closeTab = useCallback((id: string) => {
    setTabs((prev) => {
      const next = prev.filter((t) => t.id !== id);
      const safe = next.length ? next : [README_TAB];
      setActiveId((current) => {
        if (current !== id) return current;
        const idx = prev.findIndex((t) => t.id === id);
        return (safe[Math.min(idx, safe.length - 1)] ?? safe[0]).id;
      });
      return safe;
    });
  }, []);

  const value = useMemo(
    () => ({
      tabs,
      activeId,
      openTab,
      closeTab,
      setActive: setActiveId,
      paletteOpen,
      setPaletteOpen,
      mobileNavOpen,
      setMobileNavOpen,
    }),
    [tabs, activeId, openTab, closeTab, paletteOpen, mobileNavOpen]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
};

export const useWorkspace = () => {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
};

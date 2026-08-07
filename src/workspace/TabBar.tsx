import { memo } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useWorkspace } from './WorkspaceContext';

const TabBar = memo(() => {
  const { tabs, activeId, setActive, closeTab } = useWorkspace();

  return (
    <div
      role="tablist"
      aria-label="Open files"
      className="flex min-h-[42px] items-stretch gap-0.5 overflow-x-auto border-b border-border/70 bg-card/40 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <div key={tab.id} className="relative flex items-center">
            <button
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-2 whitespace-nowrap px-3 py-2.5 font-mono text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
            {tabs.length > 1 && (
              <button
                type="button"
                onClick={() => closeTab(tab.id)}
                aria-label={`Close ${tab.label}`}
                className="me-1 rounded p-1 text-muted-foreground/60 opacity-0 transition-opacity hover:bg-secondary hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover:opacity-100 [div:hover>&]:opacity-100"
              >
                <X className="h-3 w-3" aria-hidden />
              </button>
            )}
            {active && (
              <motion.span
                layoutId="tab-underline"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
});
TabBar.displayName = 'TabBar';

export default TabBar;

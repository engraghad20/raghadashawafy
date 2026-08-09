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
      className="flex min-h-[40px] items-center gap-1 overflow-x-auto border-b border-border/50 bg-background/25 px-2 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <div
            key={tab.id}
            className={`group relative flex shrink-0 items-center rounded-lg border transition-colors duration-200 ${
              active
                ? 'border-border/70 bg-card/80 text-foreground'
                : 'border-transparent text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
            }`}
          >
            {active && (
              <motion.span
                layoutId="tab-active-glow"
                className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-accent/25"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <button
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActive(tab.id)}
              className="relative flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[11.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                  active ? 'bg-accent' : 'bg-muted-foreground/40'
                }`}
              />
              {tab.label}
            </button>
            {tabs.length > 1 && (
              <button
                type="button"
                onClick={() => closeTab(tab.id)}
                aria-label={`Close ${tab.label}`}
                className="relative me-1.5 rounded p-0.5 text-muted-foreground/50 opacity-0 transition-opacity duration-150 hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover:opacity-100"
              >
                <X className="h-3 w-3" aria-hidden />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );

});
TabBar.displayName = 'TabBar';

export default TabBar;

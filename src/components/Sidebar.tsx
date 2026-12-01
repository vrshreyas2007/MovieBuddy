import { useMemo, type ComponentType } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Film,
  LayoutDashboard,
  Network,
  Share2,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { PageId } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { Select } from './ui/Select';
import { cn } from '../lib/cn';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

type NavIcon = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

const NAV_ITEMS: { id: PageId; label: string; icon: NavIcon }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'explore-movies', label: 'Explore Movies', icon: Film },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'recommendations', label: 'Recommendations', icon: Sparkles },
  { id: 'graph-visualization', label: 'Graph Visualization', icon: Share2 },
  { id: 'how-it-works', label: 'How It Works', icon: Code2 },
];

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const { users, activeUserId, setActiveUserId, activePage, setActivePage } = useMovieBuddy();

  const userOptions = useMemo(
    () => users.map((u) => ({ value: u.id, label: `${u.name} (${u.id})` })),
    [users]
  );

  const handleNavClick = (pageId: PageId) => {
    setActivePage(pageId);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        id="sidebar"
        aria-label="Sidebar navigation"
        className={cn(
          mobileOpen
            ? 'fixed inset-y-0 left-0 z-40 w-64 flex'
            : 'hidden lg:flex lg:w-64 lg:shrink-0',
          'flex-col justify-between min-h-screen bg-surface-container-low border-r border-outline-variant p-gutter-md'
        )}
      >
        <div className="flex flex-col gap-gutter-lg">
          {/* Brand */}
          <div className="flex items-center justify-between gap-gutter-sm px-2 py-1">
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded cursor-pointer"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-secondary/15 border border-secondary/35 text-secondary shrink-0">
                <Network className="w-4 h-4" aria-hidden={true} />
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface whitespace-nowrap">
                  MovieBuddy
                </span>
                <span className="font-mono text-mono-sm text-outline whitespace-nowrap">
                  CS Graph Project
                </span>
              </div>
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation"
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden={true} />
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer',
                    isActive
                      ? 'text-secondary'
                      : 'text-on-surface-variant hover:bg-surface-container/70 hover:text-on-surface'
                  )}
                >
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="sidebar-active-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-surface-container-high border border-outline-variant"
                        aria-hidden="true"
                      />
                      <motion.span
                        layoutId="sidebar-active-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-secondary"
                        aria-hidden="true"
                      />
                    </>
                  )}
                  <Icon
                    className={cn(
                      'relative z-10 w-4 h-4 shrink-0',
                      isActive ? 'text-secondary' : 'text-on-surface-variant'
                    )}
                    aria-hidden={true}
                  />
                  <span className="relative z-10 font-label text-label-lg truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Active Student & C Engine Status */}
        <div className="flex flex-col gap-gutter-sm pt-4 border-t border-outline-variant">
          <div className="flex flex-col gap-1.5 px-1">
            <span id="user-switcher-label" className="font-label text-label-sm text-outline">
              Active Sample User
            </span>
            <Select
              id="user-switcher"
              ariaLabelledBy="user-switcher-label"
              placement="top"
              value={activeUserId}
              options={userOptions}
              onChange={setActiveUserId}
            />
          </div>

          <div className="flex items-center justify-between px-2.5 py-2 rounded-md bg-surface-container border border-outline-variant">
            <div className="flex items-center gap-2 min-w-0">
              <span
                role="status"
                aria-label="C backend connected"
                className="inline-block h-2 w-2 rounded-full bg-secondary shrink-0"
              />
              <span className="font-mono text-mono-sm text-on-surface-variant truncate">
                graph_engine.c
              </span>
            </div>
            <span
              role="status"
              className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-secondary-container/80 border border-secondary/30 text-on-secondary-container shrink-0"
            >
              <span className="font-label text-label-sm">GCC</span>
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

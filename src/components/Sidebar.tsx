import { PageId } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'explore-movies', label: 'Explore Movies', icon: 'movie' },
  { id: 'community', label: 'Community', icon: 'group' },
  { id: 'recommendations', label: 'Recommendations', icon: 'recommend' },
  { id: 'graph-visualization', label: 'Graph Visualization', icon: 'share' },
  { id: 'how-it-works', label: 'How It Works', icon: 'code' },
];

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const { users, activeUserId, setActiveUserId, activePage, setActivePage } = useMovieBuddy();

  const handleNavClick = (pageId: PageId) => {
    setActivePage(pageId);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        id="sidebar"
        aria-label="Sidebar navigation"
        className={`${
          mobileOpen
            ? 'fixed inset-y-0 left-0 z-40 w-64 flex'
            : 'hidden lg:flex lg:w-60 lg:shrink-0'
        } flex-col justify-between min-h-screen bg-surface-container-low border-r border-outline-variant p-gutter-md`}
      >
        <div className="flex flex-col gap-gutter-lg">
          {/* Brand */}
          <div className="flex items-center justify-between gap-gutter-sm px-2 py-1">
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
            >
              <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                hub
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
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Main navigation" className="flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left flex items-center gap-gutter-sm px-3 py-2 rounded transition-colors duration-state-change whitespace-nowrap ${
                    isActive
                      ? 'bg-surface-container-high text-primary border border-outline-variant'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface border border-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-label text-label-lg truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Active Student & C Engine Status */}
        <div className="flex flex-col gap-gutter-sm pt-4 border-t border-outline-variant">
          <div className="flex flex-col gap-1 px-2">
            <label htmlFor="user-switcher" className="font-label text-label-sm text-outline">
              Active Sample User
            </label>
            <select
              id="user-switcher"
              value={activeUserId}
              onChange={(e) => setActiveUserId(e.target.value)}
              className="w-full rounded bg-surface-container border border-outline-variant text-on-surface text-body-sm font-body px-2.5 py-1.5 focus:border-primary focus:outline-none"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.id})
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between px-2 py-1.5 rounded bg-surface-container border border-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <span
                role="status"
                aria-label="C backend connected"
                className="inline-block w-2 h-2 rounded-full bg-secondary shrink-0"
              />
              <span className="font-mono text-mono-sm text-on-surface-variant whitespace-nowrap">
                graph_engine.c
              </span>
            </div>
            <span
              role="status"
              className="inline-flex items-center justify-center px-2 py-0.5 rounded-sm bg-secondary-container text-on-secondary-container shrink-0"
            >
              <span className="font-label text-label-sm">GCC</span>
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

import { useState } from 'react';
import { Menu, Network } from 'lucide-react';
import { MovieBuddyProvider, useMovieBuddy } from './context/MovieBuddyContext';
import { Sidebar } from './components/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { ExploreMoviesPage } from './pages/ExploreMoviesPage';
import { CommunityPage } from './pages/CommunityPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { GraphVisualizationPage } from './pages/GraphVisualizationPage';
import { HowItWorksPage } from './pages/HowItWorksPage';

function MovieBuddyWorkspace() {
  const { activePage } = useMovieBuddy();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'explore-movies':
        return <ExploreMoviesPage />;
      case 'community':
        return <CommunityPage />;
      case 'recommendations':
        return <RecommendationsPage />;
      case 'graph-visualization':
        return <GraphVisualizationPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface font-body antialiased">
      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-surface-container-low/95 backdrop-blur-md border-b border-outline-variant">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-secondary/15 border border-secondary/35 text-secondary">
            <Network className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-title text-title-md text-on-surface">MovieBuddy</span>
        </div>
        <button
          id="mobile-menu-btn"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container border border-outline-variant text-on-surface cursor-pointer"
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      {/* Persistent Left Sidebar */}
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">{renderPage()}</div>
    </div>
  );
}

export default function App() {
  return (
    <MovieBuddyProvider>
      <MovieBuddyWorkspace />
    </MovieBuddyProvider>
  );
}

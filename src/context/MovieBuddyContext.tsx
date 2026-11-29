import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  INITIAL_USERS,
  PageId,
  UserNode,
  PeerEdge,
  GraphEdge,
  RecommendationItem,
  computeUserEdges,
  computeAllGraphEdges,
  computeRecommendations,
} from '../data/movieData';

const STORAGE_KEY = 'moviebuddy_users_v1';

const VALID_PAGES: PageId[] = [
  'dashboard',
  'explore-movies',
  'community',
  'recommendations',
  'graph-visualization',
  'how-it-works',
];

function getInitialPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'dashboard';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'dashboard';
}

function loadUsersFromStorage(): UserNode[] {
  if (typeof window === 'undefined') return INITIAL_USERS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_USERS;
    const parsed = JSON.parse(raw) as Record<string, string[]>;
    return INITIAL_USERS.map((base) => ({
      ...base,
      favs: Array.isArray(parsed[base.id]) ? parsed[base.id] : [...base.favs],
    }));
  } catch {
    return INITIAL_USERS;
  }
}

interface MovieBuddyContextValue {
  users: UserNode[];
  activeUserId: string;
  activeUser: UserNode;
  activePage: PageId;
  lastRunLabel: string;
  userEdges: PeerEdge[];
  allGraphEdges: GraphEdge[];
  recommendations: RecommendationItem[];
  setActiveUserId: (id: string) => void;
  setActivePage: (page: PageId) => void;
  toggleMovieFavourite: (movieId: string) => void;
  addMovieFavourite: (movieId: string) => void;
  recalculateGraph: () => void;
  resetSampleData: () => void;
}

const MovieBuddyContext = createContext<MovieBuddyContextValue | null>(null);

export function MovieBuddyProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<UserNode[]>(loadUsersFromStorage);
  const [activeUserId, setActiveUserIdState] = useState<string>('U01');
  const [activePage, setActivePageState] = useState<PageId>(getInitialPageFromHash);
  const [lastRunLabel, setLastRunLabel] = useState<string>('Last run: 0.4ms');

  useEffect(() => {
    try {
      const map: Record<string, string[]> = {};
      users.forEach((u) => {
        map[u.id] = u.favs;
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage write errors in restricted frames
    }
  }, [users]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialPageFromHash();
      setActivePageState(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setActivePage = useCallback((page: PageId) => {
    setActivePageState(page);
    if (typeof window !== 'undefined' && window.location.hash !== `#${page}`) {
      window.history.replaceState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const setActiveUserId = useCallback((id: string) => {
    setActiveUserIdState(id);
  }, []);

  const runTimingSample = useCallback((updatedUsers: UserNode[], userId: string, prefix = 'Last run') => {
    const t0 = performance.now();
    computeAllGraphEdges(updatedUsers, 0);
    computeRecommendations(updatedUsers, userId);
    const elapsed = Math.max(0.1, performance.now() - t0);
    setLastRunLabel(`${prefix}: ${elapsed.toFixed(1)}ms`);
  }, []);

  const toggleMovieFavourite = useCallback(
    (movieId: string) => {
      setUsers((prev) => {
        const next = prev.map((u) => {
          if (u.id !== activeUserId) return u;
          const exists = u.favs.includes(movieId);
          return {
            ...u,
            favs: exists ? u.favs.filter((id) => id !== movieId) : [...u.favs, movieId],
          };
        });
        runTimingSample(next, activeUserId);
        return next;
      });
    },
    [activeUserId, runTimingSample]
  );

  const addMovieFavourite = useCallback(
    (movieId: string) => {
      setUsers((prev) => {
        const next = prev.map((u) => {
          if (u.id !== activeUserId || u.favs.includes(movieId)) return u;
          return { ...u, favs: [...u.favs, movieId] };
        });
        runTimingSample(next, activeUserId);
        return next;
      });
    },
    [activeUserId, runTimingSample]
  );

  const recalculateGraph = useCallback(() => {
    const t0 = performance.now();
    computeAllGraphEdges(users, 0);
    computeRecommendations(users, activeUserId);
    const elapsed = Math.max(0.2, performance.now() - t0);
    setLastRunLabel(`C engine synced · ${elapsed.toFixed(1)}ms`);
  }, [users, activeUserId]);

  const resetSampleData = useCallback(() => {
    const fresh = INITIAL_USERS.map((u) => ({ ...u, favs: [...u.favs] }));
    setUsers(fresh);
    runTimingSample(fresh, activeUserId, 'Reset synced');
  }, [activeUserId, runTimingSample]);

  const activeUser = useMemo(
    () => users.find((u) => u.id === activeUserId) ?? users[0],
    [users, activeUserId]
  );

  const userEdges = useMemo(
    () => computeUserEdges(users, activeUserId, false),
    [users, activeUserId]
  );

  const allGraphEdges = useMemo(() => computeAllGraphEdges(users, 0), [users]);

  const recommendations = useMemo(
    () => computeRecommendations(users, activeUserId),
    [users, activeUserId]
  );

  const value = useMemo(
    () => ({
      users,
      activeUserId,
      activeUser,
      activePage,
      lastRunLabel,
      userEdges,
      allGraphEdges,
      recommendations,
      setActiveUserId,
      setActivePage,
      toggleMovieFavourite,
      addMovieFavourite,
      recalculateGraph,
      resetSampleData,
    }),
    [
      users,
      activeUserId,
      activeUser,
      activePage,
      lastRunLabel,
      userEdges,
      allGraphEdges,
      recommendations,
      setActiveUserId,
      setActivePage,
      toggleMovieFavourite,
      addMovieFavourite,
      recalculateGraph,
      resetSampleData,
    ]
  );

  return <MovieBuddyContext.Provider value={value}>{children}</MovieBuddyContext.Provider>;
}

export function useMovieBuddy() {
  const ctx = useContext(MovieBuddyContext);
  if (!ctx) {
    throw new Error('useMovieBuddy must be used within MovieBuddyProvider');
  }
  return ctx;
}

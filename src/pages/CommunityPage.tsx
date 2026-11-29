import { useState, useMemo, useEffect } from 'react';
import { MOVIE_MAP, computeUserEdges } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';

export function CommunityPage() {
  const { users, activeUserId, activeUser } = useMovieBuddy();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectedPeerId, setInspectedPeerId] = useState<string>(() =>
    activeUserId === 'U01' ? 'U02' : 'U01'
  );

  useEffect(() => {
    if (inspectedPeerId === activeUserId) {
      setInspectedPeerId(activeUserId === 'U01' ? 'U02' : 'U01');
    }
  }, [activeUserId, inspectedPeerId]);

  const rankings = useMemo(
    () => computeUserEdges(users, activeUserId, true),
    [users, activeUserId]
  );

  const connectedPeers = useMemo(
    () => rankings.filter((r) => r.weight > 0),
    [rankings]
  );

  const filteredRankings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rankings.filter(
      (r) =>
        r.peer.name.toLowerCase().includes(q) || r.peer.id.toLowerCase().includes(q)
    );
  }, [rankings, searchQuery]);

  const topMatch = rankings[0];
  const inspectedEntry =
    rankings.find((r) => r.peer.id === inspectedPeerId) ?? rankings[0];

  return (
    <>
      <PageHeader
        title="Community"
        subtitle="User similarity rankings · Weighted undirected edges from C adjacency list"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Summary Row */}
        <section
          aria-label="Community summary"
          className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch"
        >
          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Active Sample User
              </h2>
              <span className="font-mono text-mono-sm text-primary">{activeUser.id}</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-md text-on-surface">
                {activeUser.name}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {activeUser.favs.length} favourite movies selected
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Connected Peers
              </h2>
              <span className="font-mono text-mono-sm text-secondary">w &gt; 0</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-md text-on-surface tabular-nums">
                {connectedPeers.length} of {rankings.length} Peers
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Non-zero undirected edges
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Top Match
              </h2>
              <span className="font-mono text-mono-sm text-secondary">Rank #1</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-md text-secondary tabular-nums">
                {topMatch && topMatch.weight > 0 ? topMatch.weight.toFixed(2) : '0.00'}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                {topMatch && topMatch.weight > 0
                  ? `${topMatch.peer.name} (${topMatch.peer.id})`
                  : 'No overlap found'}
              </p>
            </div>
          </article>
        </section>

        {/* Similarity Rankings Table */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <h2 className="font-headline text-headline-md text-on-surface">
                Similarity Rankings
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Jaccard similarity weight = shared movies / union of favourites. Click Inspect to view peer overlap.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <span
                className="material-symbols-outlined text-[18px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter peer by name or ID..."
                aria-label="Filter peer by name or ID"
                className="w-full pl-9 pr-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface placeholder-outline text-body-md font-body focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded-md">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant w-16">
                    <span className="font-label text-label-sm">Rank</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant">
                    <span className="font-label text-label-sm">Peer User</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant">
                    <span className="font-label text-label-sm">Shared Movies</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant w-44">
                    <span className="font-label text-label-sm">Similarity Weight</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant text-right w-28">
                    <span className="font-label text-label-sm">Action</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredRankings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-4 text-center text-on-surface-variant font-body text-body-md"
                    >
                      No peers match your search.
                    </td>
                  </tr>
                ) : (
                  filteredRankings.map((item, index) => {
                    const isInspected = inspectedEntry?.peer.id === item.peer.id;
                    const pct = Math.round(item.weight * 100);
                    return (
                      <tr
                        key={item.peer.id}
                        className={`${
                          isInspected ? 'bg-surface-container' : 'hover:bg-surface-container'
                        } transition-colors duration-state-change`}
                      >
                        <td className="px-4 py-3 text-on-surface-variant tabular-nums font-mono text-mono-md">
                          #{index + 1}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col">
                            <span className="font-body text-body-md text-on-surface">
                              {item.peer.name}
                            </span>
                            <span className="font-mono text-mono-sm text-outline">
                              {item.peer.id} · {item.peer.favs.length} likes
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-on-surface-variant font-body text-body-sm">
                          {item.sharedTitles.length > 0 ? item.sharedTitles.join(', ') : 'None'}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 rounded-sm bg-surface-container-highest overflow-hidden">
                              <div
                                className="h-full bg-secondary transition-all duration-state-change"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="font-mono text-mono-md text-secondary tabular-nums w-10 text-right">
                              {item.weight.toFixed(2)}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setInspectedPeerId(item.peer.id)}
                            className={`px-3 py-1.5 rounded border transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                              isInspected
                                ? 'bg-primary text-on-primary border-primary'
                                : 'bg-surface-container-high text-on-surface border-outline-variant hover:border-secondary'
                            }`}
                          >
                            <span className="font-label text-label-sm">
                              {isInspected ? 'Viewing' : 'Inspect'}
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Inspected Peer Overlap & Adjacency Detail */}
        {inspectedEntry && (
          <section
            aria-label="Inspected peer details"
            className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-3 border-b border-outline-variant">
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Peer Inspection: {inspectedEntry.peer.name} ({inspectedEntry.peer.id})
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {inspectedEntry.sharedIds.length} shared movies · Similarity weight{' '}
                  {inspectedEntry.weight.toFixed(2)}
                </p>
              </div>
              <span className="font-mono text-mono-sm px-2.5 py-1 rounded-sm bg-surface-container border border-outline-variant text-secondary">
                Edge: {activeUserId} ↔ {inspectedEntry.peer.id} ({inspectedEntry.weight.toFixed(2)})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
              {inspectedEntry.peer.favs.map((mId) => {
                const movie = MOVIE_MAP[mId];
                if (!movie) return null;
                const isShared = activeUser.favs.includes(mId);
                return (
                  <div
                    key={mId}
                    className={`bg-surface-container border ${
                      isShared ? 'border-secondary' : 'border-outline-variant'
                    } rounded p-2.5 flex items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MoviePoster
                        movie={movie}
                        compact
                        className="w-9 h-12 object-cover rounded-sm border border-outline-variant shrink-0"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-title text-title-md text-on-surface truncate">
                          {movie.title}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {movie.genre}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-label text-label-sm px-2 py-0.5 rounded-sm shrink-0 ${
                        isShared
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-surface-container-high text-primary'
                      }`}
                    >
                      {isShared ? 'Shared' : 'Unique'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

import { useState, useMemo, useEffect } from 'react';
import { Award, Search, UserCheck, Users } from 'lucide-react';
import { MOVIE_MAP, PeerEdge, computeUserEdges } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';
import { StatCard } from '../components/ui/StatCard';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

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
  const maxWeight = Math.max(...rankings.map((r) => r.weight), 1);
  const inspectedEntry =
    rankings.find((r) => r.peer.id === inspectedPeerId) ?? rankings[0];

  const rankingColumns = useMemo<DataTableColumn<PeerEdge>[]>(
    () => [
      {
        key: 'rank',
        header: 'Rank',
        headerClassName: 'w-16',
        cellClassName: 'text-on-surface-variant tabular-nums font-mono text-mono-md',
        render: (_, index) => `#${index + 1}`,
      },
      {
        key: 'peer',
        header: 'Peer User',
        render: (item) => (
          <div className="flex flex-col">
            <span className="font-body text-body-md text-on-surface font-medium">
              {item.peer.name}
            </span>
            <span className="font-mono text-mono-sm text-outline">
              {item.peer.id} · {item.peer.favs.length} likes
            </span>
          </div>
        ),
      },
      {
        key: 'shared',
        header: 'Shared Movies',
        cellClassName: 'text-on-surface-variant font-body text-body-sm',
        render: (item) =>
          item.sharedTitles.length > 0 ? item.sharedTitles.join(', ') : 'None',
      },
      {
        key: 'weight',
        header: 'Similarity Weight',
        headerClassName: 'w-48',
        render: (item) => {
          const pct = Math.round((item.weight / maxWeight) * 100);
          return (
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-150"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="font-mono text-mono-md text-secondary font-semibold tabular-nums w-8 text-right">
                {item.weight}
              </span>
            </div>
          );
        },
      },
      {
        key: 'action',
        header: 'Action',
        align: 'right',
        headerClassName: 'w-28',
        render: (item) => {
          const isInspected = inspectedEntry?.peer.id === item.peer.id;
          return (
            <Button
              type="button"
              size="sm"
              variant={isInspected ? 'default' : 'outline'}
              onClick={() => setInspectedPeerId(item.peer.id)}
              className={
                isInspected
                  ? 'bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap cursor-pointer'
                  : 'bg-white border-outline-variant text-on-surface hover:border-primary/50 hover:text-primary whitespace-nowrap cursor-pointer'
              }
            >
              <span className="font-label text-label-sm">
                {isInspected ? 'Viewing' : 'Inspect'}
              </span>
            </Button>
          );
        },
      },
    ],
    [inspectedEntry?.peer.id, maxWeight]
  );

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
          <StatCard
            label="Active Sample User"
            badge={activeUser.id}
            icon={<UserCheck className="w-3.5 h-3.5" />}
            accent="primary"
            value={activeUser.name}
            valueClassName="text-headline-md"
            subtitle={`${activeUser.favs.length} favourite movies selected`}
          />

          <StatCard
            label="Connected Peers"
            badge="w > 0"
            icon={<Users className="w-3.5 h-3.5" />}
            accent="secondary"
            value={`${connectedPeers.length} of ${rankings.length} Peers`}
            valueClassName="text-headline-md"
            subtitle="Non-zero undirected edges"
          />

          <StatCard
            label="Top Match"
            badge="Rank #1"
            icon={<Award className="w-3.5 h-3.5" />}
            accent="secondary"
            value={topMatch && topMatch.weight > 0 ? String(topMatch.weight) : '0'}
            valueClassName="text-headline-md text-secondary"
            subtitle={
              topMatch && topMatch.weight > 0
                ? `${topMatch.peer.name} (${topMatch.peer.id})`
                : 'No overlap found'
            }
          />
        </section>

        {/* Similarity Rankings Table */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-0.5">
              <h2 className="font-headline text-headline-md text-on-surface">
                Similarity Rankings
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Edge weight = number of shared favourite movies. Click Inspect to view peer overlap.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter peer by name or ID..."
                aria-label="Filter peer by name or ID"
                className="pl-9 bg-white border-outline-variant text-on-surface placeholder:text-outline"
              />
            </div>
          </div>

          <DataTable
            columns={rankingColumns}
            data={filteredRankings}
            getRowKey={(item) => item.peer.id}
            isRowHighlighted={(item) => inspectedEntry?.peer.id === item.peer.id}
            emptyMessage="No peers match your search."
            minWidthClassName="min-w-[640px]"
          />
        </section>

        {/* Inspected Peer Overlap & Adjacency Detail */}
        {inspectedEntry && (
          <Card
            aria-label="Inspected peer details"
            className="bg-card border-outline-variant rounded-xl p-gutter-md gap-gutter-md shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-3 border-b border-outline-variant">
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Peer Inspection: {inspectedEntry.peer.name} ({inspectedEntry.peer.id})
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {inspectedEntry.sharedIds.length} shared movies · Similarity weight{' '}
                  {inspectedEntry.weight}
                </p>
              </div>
              <Badge
                variant="outline"
                className="font-mono text-mono-sm px-2.5 py-1 rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container"
              >
                Edge: {activeUserId} ↔ {inspectedEntry.peer.id} ({inspectedEntry.weight})
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
              {inspectedEntry.peer.favs.map((mId) => {
                const movie = MOVIE_MAP[mId];
                if (!movie) return null;
                const isShared = activeUser.favs.includes(mId);
                return (
                  <div
                    key={mId}
                    className={`bg-surface-container/60 border ${
                      isShared ? 'border-secondary/45 bg-secondary-container/35' : 'border-outline-variant'
                    } rounded-lg p-2.5 flex items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MoviePoster
                        movie={movie}
                        compact
                        className="w-9 h-12 object-cover rounded border border-outline-variant shrink-0"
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
                    <Badge
                      variant="outline"
                      className={`font-label text-label-sm px-2 py-0.5 rounded-md shrink-0 ${
                        isShared
                          ? 'bg-secondary-container border-secondary/25 text-on-secondary-container'
                          : 'bg-white border-outline-variant text-on-surface-variant'
                      }`}
                    >
                      {isShared ? 'Shared' : 'Unique'}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </Card>
        )}
      </main>
    </>
  );
}

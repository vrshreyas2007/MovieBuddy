import { ArrowRight, Check, Film, GitFork, Heart, Network, Plus, TrendingUp } from 'lucide-react';
import { MOVIES, PeerEdge, formatAdjacencyList } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';
import { StatCard } from '../components/ui/StatCard';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

const PREVIEW_POSITIONS = [
  { x: 65, y: 50 },
  { x: 315, y: 50 },
  { x: 65, y: 180 },
  { x: 315, y: 180 },
  { x: 190, y: 25 },
];

const SIMILARITY_COLUMNS: DataTableColumn<PeerEdge>[] = [
  {
    key: 'peer',
    header: 'Peer User',
    cellClassName: 'text-on-surface font-body text-body-md whitespace-nowrap',
    render: (edge) => (
      <span className="font-medium">
        {edge.peer.name}{' '}
        <span className="font-mono text-mono-sm text-outline">({edge.peer.id})</span>
      </span>
    ),
  },
  {
    key: 'shared',
    header: 'Shared Movies',
    cellClassName: 'text-on-surface-variant font-body text-body-sm',
    render: (edge) => edge.sharedTitles.join(', '),
  },
  {
    key: 'weight',
    header: 'Weight',
    align: 'right',
    cellClassName: 'tabular-nums font-mono text-mono-md',
    render: (edge) => (
      <Badge
        variant="outline"
        className="rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container font-mono text-mono-md"
      >
        {edge.weight}
      </Badge>
    ),
  },
];

export function DashboardPage() {
  const {
    users,
    activeUserId,
    activeUser,
    userEdges,
    allGraphEdges,
    recommendations,
    setActiveUserId,
    setActivePage,
    toggleMovieFavourite,
    addMovieFavourite,
  } = useMovieBuddy();

  const dashboardMovies = MOVIES.slice(0, 6);
  const topEdge = userEdges[0];
  const adjListText = formatAdjacencyList(activeUserId, userEdges);
  const previewEdges = userEdges.slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Weighted undirected user-similarity graph · C adjacency list via PHP bridge"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Row 1: Summary Metrics */}
        <section
          aria-label="Graph summary metrics"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
        >
          <StatCard
            label="Selected Favourites"
            badge={activeUserId}
            icon={<Heart className="w-3.5 h-3.5" />}
            accent="primary"
            value={`${activeUser.favs.length} ${activeUser.favs.length === 1 ? 'Movie' : 'Movies'}`}
            subtitle={`Out of ${MOVIES.length} sample catalog titles`}
          />

          <StatCard
            label="Graph Vertices"
            badge={`V = ${users.length}`}
            icon={<Network className="w-3.5 h-3.5" />}
            accent="secondary"
            value={`${users.length} Users`}
            subtitle="Linked-list adjacency array"
          />

          <StatCard
            label="Weighted Edges"
            badge={`E = ${allGraphEdges.length}`}
            icon={<GitFork className="w-3.5 h-3.5" />}
            accent="primary"
            value={`${userEdges.length} ${userEdges.length === 1 ? 'Peer' : 'Peers'}`}
            subtitle="Connected to active user"
          />

          <StatCard
            label="Top Similarity Weight"
            badge="Overlap"
            icon={<TrendingUp className="w-3.5 h-3.5" />}
            accent="secondary"
            value={topEdge ? String(topEdge.weight) : '0'}
            valueClassName="text-secondary"
            subtitle={
              topEdge
                ? `${topEdge.peer.name} (${topEdge.peer.id}) · ${topEdge.sharedIds.length} shared`
                : 'No shared movies yet'
            }
          />
        </section>

        {/* Row 2: Two-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left Column (7 cols): Favourite Movies + Similarity Table */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Favourite Movies Selection */}
            <section className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-headline-md text-on-surface flex items-center gap-2">
                    <Film className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>Favourite Movies</span>
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Toggle movies to update your node preferences before running the C graph engine.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('explore-movies')}
                  className="inline-flex items-center gap-1 text-primary hover:underline shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-sm whitespace-nowrap">View all</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
                {dashboardMovies.map((movie) => {
                  const isFav = activeUser.favs.includes(movie.id);
                  return (
                    <Card
                      key={movie.id}
                      className={`gap-0 rounded-xl p-3 flex-row items-center justify-between shadow-xs transition-colors duration-150 ${
                        isFav
                          ? 'border-primary/50 bg-accent/45'
                          : 'border-outline-variant bg-card hover:border-primary/35'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <MoviePoster
                          movie={movie}
                          compact
                          className="w-12 h-16 object-cover rounded-md border border-outline-variant shrink-0"
                        />
                        <div className="flex flex-col min-w-0 gap-0.5">
                          <h3 className="font-title text-title-md text-on-surface truncate">
                            {movie.title}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {movie.genre} · {movie.year}
                          </p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant={isFav ? 'default' : 'outline'}
                        onClick={() => toggleMovieFavourite(movie.id)}
                        aria-pressed={isFav}
                        className={
                          isFav
                            ? 'bg-primary text-on-primary hover:bg-primary-container shrink-0 cursor-pointer'
                            : 'bg-white border-outline-variant text-on-surface-variant hover:border-primary/50 hover:text-primary shrink-0 cursor-pointer'
                        }
                      >
                        {isFav ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span className="font-label text-label-sm whitespace-nowrap">
                          {isFav ? 'Liked' : 'Add'}
                        </span>
                      </Button>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* User Similarity Weights Table */}
            <section className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    User Similarity Connections
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Weighted undirected edges sorted by shared movie overlap.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('community')}
                  className="inline-flex items-center gap-1 text-primary hover:underline shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-sm whitespace-nowrap">Community</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <DataTable
                columns={SIMILARITY_COLUMNS}
                data={userEdges}
                getRowKey={(edge) => edge.peer.id}
                emptyMessage="No shared movies with peers yet. Select favourite movies above."
              />
            </section>
          </div>

          {/* Right Column (5 cols): Graph Visualization Preview + Recommendations */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Weighted Graph Visualization Preview */}
            <Card className="bg-card border-outline-variant rounded-xl p-gutter-md gap-gutter-md shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Graph Preview
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Undirected weighted ego network
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setActivePage('graph-visualization')}
                  className="bg-white border-outline-variant text-on-surface hover:border-primary/50 hover:text-primary cursor-pointer shrink-0"
                >
                  <span className="font-label text-label-sm">Full Graph</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
              </div>

              {/* Clean Light SVG Graph Canvas */}
              <div className="bg-surface-container border border-outline-variant rounded-lg p-2">
                <svg
                  viewBox="0 0 380 230"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Weighted user similarity graph"
                >
                  {previewEdges.map((edge, i) => {
                    const pos = PREVIEW_POSITIONS[i];
                    const cx = 190;
                    const cy = 115;
                    const midX = Math.round((cx + pos.x) / 2);
                    const midY = Math.round((cy + pos.y) / 2);
                    return (
                      <g key={edge.peer.id}>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={pos.x}
                          y2={pos.y}
                          stroke="var(--color-secondary)"
                          strokeWidth={1.75}
                          strokeOpacity={0.75}
                        />
                        <rect
                          x={midX - 12}
                          y={midY - 9}
                          width={24}
                          height={18}
                          rx={4}
                          fill="#FFFFFF"
                          stroke="var(--color-outline-variant)"
                        />
                        <text
                          x={midX}
                          y={midY + 4}
                          textAnchor="middle"
                          fill="var(--color-secondary)"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize={10}
                          fontWeight={600}
                        >
                          {edge.weight}
                        </text>
                      </g>
                    );
                  })}

                  {previewEdges.map((edge, i) => {
                    const pos = PREVIEW_POSITIONS[i];
                    return (
                      <g
                        key={`node-${edge.peer.id}`}
                        className="cursor-pointer"
                        onClick={() => setActiveUserId(edge.peer.id)}
                      >
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={18}
                          fill="#FFFFFF"
                          stroke="var(--color-outline)"
                          strokeWidth={1.5}
                        />
                        <text
                          x={pos.x}
                          y={pos.y + 4}
                          textAnchor="middle"
                          fill="var(--color-on-surface)"
                          fontFamily="JetBrains Mono, monospace"
                          fontSize={11}
                          fontWeight={500}
                        >
                          {edge.peer.id}
                        </text>
                      </g>
                    );
                  })}

                  <g>
                    <circle
                      cx={190}
                      cy={115}
                      r={22}
                      fill="var(--color-primary)"
                      stroke="var(--color-tertiary)"
                      strokeWidth={3}
                    />
                    <text
                      x={190}
                      y={119}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize={12}
                      fontWeight={600}
                    >
                      {activeUserId}
                    </text>
                  </g>
                </svg>
              </div>

              {/* Adjacency List Readout */}
              <div className="bg-surface-container border border-outline-variant rounded-lg p-3 flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">
                  C Adjacency List (Linked List)
                </span>
                <code className="font-mono text-mono-sm text-secondary font-medium break-all">
                  {adjListText}
                </code>
              </div>
            </Card>

            {/* Recommended Movies */}
            <section className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Recommended For You
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Ranked by peer similarity weight
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('recommendations')}
                  className="inline-flex items-center gap-1 text-primary hover:underline shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-sm whitespace-nowrap">See all</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {recommendations.length === 0 ? (
                  <Card className="bg-card border-outline-variant rounded-xl p-4 shadow-xs">
                    <p className="font-body text-body-md text-on-surface-variant">
                      You have already favourited all movies in this sample set.
                    </p>
                  </Card>
                ) : (
                  recommendations.slice(0, 3).map((item) => {
                    const viaLabels = item.contributors
                      .slice(0, 2)
                      .map((c) => `${c.name.split(' ')[0]} (${c.weight})`)
                      .join(', ');
                    return (
                      <Card
                        key={item.movie.id}
                        className="bg-card border-outline-variant hover:border-primary/35 rounded-xl p-3 flex-row items-center justify-between gap-3 shadow-xs transition-colors duration-150"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <MoviePoster
                            movie={item.movie}
                            compact
                            className="w-10 h-14 object-cover rounded border border-outline-variant shrink-0"
                          />
                          <div className="flex flex-col min-w-0 gap-0.5">
                            <h3 className="font-title text-title-md text-on-surface truncate">
                              {item.movie.title}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-variant truncate">
                              Via {viaLabels}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge
                            variant="outline"
                            className="font-mono text-mono-sm tabular-nums rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container"
                          >
                            {item.totalScore}
                          </Badge>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => addMovieFavourite(item.movie.id)}
                            className="bg-white border-outline-variant text-on-surface hover:border-primary/50 hover:text-primary cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span className="font-label text-label-sm">Add</span>
                          </Button>
                        </div>
                      </Card>
                    );
                  })
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

import { MOVIES, formatAdjacencyList } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';

const PREVIEW_POSITIONS = [
  { x: 65, y: 50 },
  { x: 315, y: 50 },
  { x: 65, y: 180 },
  { x: 315, y: 180 },
  { x: 190, y: 25 },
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
          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Selected Favourites
              </h2>
              <span className="font-mono text-mono-sm text-primary">{activeUserId}</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-lg text-on-surface tabular-nums">
                {activeUser.favs.length} {activeUser.favs.length === 1 ? 'Movie' : 'Movies'}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Out of {MOVIES.length} sample catalog titles
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Graph Vertices
              </h2>
              <span className="font-mono text-mono-sm text-secondary">V = {users.length}</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-lg text-on-surface tabular-nums">
                {users.length} Users
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Linked-list adjacency array
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Weighted Edges
              </h2>
              <span className="font-mono text-mono-sm text-primary tabular-nums">
                E = {allGraphEdges.length}
              </span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-lg text-on-surface tabular-nums">
                {userEdges.length} {userEdges.length === 1 ? 'Peer' : 'Peers'}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Connected to active user
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Top Similarity Weight
              </h2>
              <span className="font-mono text-mono-sm text-secondary">Jaccard</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-lg text-secondary tabular-nums">
                {topEdge ? topEdge.weight.toFixed(2) : '0.00'}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant truncate">
                {topEdge
                  ? `${topEdge.peer.name} (${topEdge.peer.id}) · ${topEdge.sharedIds.length} shared`
                  : 'No shared movies yet'}
              </p>
            </div>
          </article>
        </section>

        {/* Row 2: Two-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left Column (7 cols): Favourite Movies + Similarity Table */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Favourite Movies Selection */}
            <section className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Favourite Movies
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Toggle movies to update your node preferences before running the C graph engine.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('explore-movies')}
                  className="text-primary hover:underline shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-sm whitespace-nowrap">View all</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
                {dashboardMovies.map((movie) => {
                  const isFav = activeUser.favs.includes(movie.id);
                  return (
                    <article
                      key={movie.id}
                      className={`bg-surface-container-low border ${
                        isFav ? 'border-primary' : 'border-outline-variant'
                      } rounded-md p-3 flex items-center justify-between gap-3 transition-colors duration-state-change`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <MoviePoster
                          movie={movie}
                          compact
                          className="w-12 h-16 object-cover rounded-sm border border-outline-variant shrink-0"
                        />
                        <div className="flex flex-col min-w-0">
                          <h3 className="font-title text-title-md text-on-surface truncate">
                            {movie.title}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {movie.genre} · {movie.year}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleMovieFavourite(movie.id)}
                        aria-pressed={isFav}
                        className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded border transition-colors duration-state-change cursor-pointer ${
                          isFav
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface-container-high text-on-surface-variant border-outline-variant hover:border-secondary hover:text-secondary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          {isFav ? 'check' : 'add'}
                        </span>
                        <span className="font-label text-label-sm whitespace-nowrap">
                          {isFav ? 'Liked' : 'Add'}
                        </span>
                      </button>
                    </article>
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
                  className="text-primary hover:underline shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-sm whitespace-nowrap">Community</span>
                </button>
              </div>

              <div className="w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded-md">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container border-b border-outline-variant">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-on-surface-variant">
                        <span className="font-label text-label-sm">Peer User</span>
                      </th>
                      <th scope="col" className="px-4 py-3 text-on-surface-variant">
                        <span className="font-label text-label-sm">Shared Movies</span>
                      </th>
                      <th scope="col" className="px-4 py-3 text-on-surface-variant text-right">
                        <span className="font-label text-label-sm">Weight</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {userEdges.length === 0 ? (
                      <tr>
                        <td
                          colSpan={3}
                          className="px-4 py-4 text-center text-on-surface-variant font-body text-body-md"
                        >
                          No shared movies with peers yet. Select favourite movies above.
                        </td>
                      </tr>
                    ) : (
                      userEdges.map((edge) => (
                        <tr
                          key={edge.peer.id}
                          className="hover:bg-surface-container transition-colors duration-state-change"
                        >
                          <td className="px-4 py-3 text-on-surface font-body text-body-md whitespace-nowrap">
                            {edge.peer.name} ({edge.peer.id})
                          </td>
                          <td className="px-4 py-3 text-on-surface-variant font-body text-body-sm">
                            {edge.sharedTitles.join(', ')}
                          </td>
                          <td className="px-4 py-3 text-right text-secondary tabular-nums font-mono text-mono-md">
                            {edge.weight.toFixed(2)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Column (5 cols): Graph Visualization Preview + Recommendations */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Weighted Graph Visualization Preview */}
            <section className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Graph Preview
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Undirected weighted ego network
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('graph-visualization')}
                  className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-sm">Full Graph</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>

              {/* Clean SVG Graph Canvas */}
              <div className="bg-surface-container-lowest border border-outline-variant rounded p-2">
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
                          stroke="#4FDBC8"
                          strokeWidth={1.5}
                          strokeOpacity={0.7}
                        />
                        <rect
                          x={midX - 18}
                          y={midY - 9}
                          width={36}
                          height={18}
                          rx={4}
                          fill="#131C33"
                          stroke="#2B3654"
                        />
                        <text
                          x={midX}
                          y={midY + 4}
                          textAnchor="middle"
                          fill="#4FDBC8"
                          fontFamily="Spline Sans Mono, monospace"
                          fontSize={10}
                        >
                          {edge.weight.toFixed(2)}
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
                          fill="#18223D"
                          stroke="#8C909F"
                          strokeWidth={1.5}
                        />
                        <text
                          x={pos.x}
                          y={pos.y + 4}
                          textAnchor="middle"
                          fill="#F8FAFC"
                          fontFamily="Spline Sans Mono, monospace"
                          fontSize={11}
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
                      fill="#3B82F6"
                      stroke="#ADC6FF"
                      strokeWidth={2}
                    />
                    <text
                      x={190}
                      y={119}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Spline Sans Mono, monospace"
                      fontSize={12}
                      fontWeight={600}
                    >
                      {activeUserId}
                    </text>
                  </g>
                </svg>
              </div>

              {/* Adjacency List Readout */}
              <div className="bg-surface-container border border-outline-variant rounded p-3 flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">
                  C Adjacency List (Linked List)
                </span>
                <code className="font-mono text-mono-sm text-secondary break-all">
                  {adjListText}
                </code>
              </div>
            </section>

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
                  className="text-primary hover:underline shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-sm whitespace-nowrap">See all</span>
                </button>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {recommendations.length === 0 ? (
                  <div className="bg-surface-container-low border border-outline-variant rounded-md p-4">
                    <p className="font-body text-body-md text-on-surface-variant">
                      You have already favourited all movies in this sample set.
                    </p>
                  </div>
                ) : (
                  recommendations.slice(0, 3).map((item) => {
                    const viaLabels = item.contributors
                      .slice(0, 2)
                      .map((c) => `${c.name.split(' ')[0]} (${c.weight.toFixed(2)})`)
                      .join(', ');
                    return (
                      <article
                        key={item.movie.id}
                        className="bg-surface-container-low border border-outline-variant rounded-md p-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <MoviePoster
                            movie={item.movie}
                            compact
                            className="w-10 h-14 object-cover rounded-sm border border-outline-variant shrink-0"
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
                          <span className="font-mono text-mono-sm text-secondary tabular-nums">
                            {item.totalScore.toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addMovieFavourite(item.movie.id)}
                            className="px-2.5 py-1.5 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary transition-colors duration-state-change cursor-pointer"
                          >
                            <span className="font-label text-label-sm">Add</span>
                          </button>
                        </div>
                      </article>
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

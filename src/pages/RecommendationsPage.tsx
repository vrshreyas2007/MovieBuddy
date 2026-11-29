import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';

export function RecommendationsPage() {
  const { activeUser, recommendations, addMovieFavourite } = useMovieBuddy();
  const topRec = recommendations[0];

  return (
    <>
      <PageHeader
        title="Recommendations"
        subtitle="Movies recommended by connected peers · Ranked by cumulative similarity weight"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Summary Row */}
        <section
          aria-label="Recommendation summary"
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
                {activeUser.favs.length} movies already favourited
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Candidate Movies
              </h2>
              <span className="font-mono text-mono-sm text-secondary">Unwatched</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-md text-on-surface tabular-nums">
                {recommendations.length} {recommendations.length === 1 ? 'Movie' : 'Movies'}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                From connected peers in graph
              </p>
            </div>
          </article>

          <article className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-sm text-on-surface-variant">
                Top Recommendation
              </h2>
              <span className="font-mono text-mono-sm text-secondary">Rank #1</span>
            </header>
            <div className="flex flex-col gap-1">
              <p className="font-headline text-headline-md text-secondary truncate">
                {topRec ? topRec.movie.title : 'All caught up'}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {topRec
                  ? `Weighted score: ${topRec.totalScore.toFixed(2)}`
                  : 'No unwatched peer movies'}
              </p>
            </div>
          </article>
        </section>

        {/* Recommended Movies Grid */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              Recommended Movies
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Movies liked by peers with non-zero similarity weights that are not yet in your favourites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {recommendations.length === 0 ? (
              <div className="col-span-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg">
                <p className="font-body text-body-md text-on-surface-variant">
                  You have already favourited all movies recommended by your connected peers.
                </p>
              </div>
            ) : (
              recommendations.map((item, idx) => {
                const peerLabels = item.contributors
                  .map((c) => `${c.name.split(' ')[0]} (${c.weight.toFixed(2)})`)
                  .join(', ');
                return (
                  <article
                    key={item.movie.id}
                    className="h-full bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex items-start gap-gutter-md">
                      <MoviePoster
                        movie={item.movie}
                        compact
                        className="w-20 h-28 object-cover rounded-sm border border-outline-variant shrink-0"
                      />
                      <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-mono-sm text-primary">
                            Rank #{idx + 1}
                          </span>
                          <span className="font-mono text-mono-md text-secondary tabular-nums">
                            Score: {item.totalScore.toFixed(2)}
                          </span>
                        </div>
                        <h3 className="font-title text-title-md text-on-surface truncate">
                          {item.movie.title}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {item.movie.genre} · {item.movie.year}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          Liked by: {peerLabels}
                        </p>
                      </div>
                    </div>

                    <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm text-outline">
                        {item.contributors.length} peer{' '}
                        {item.contributors.length === 1 ? 'connection' : 'connections'}
                      </span>
                      <button
                        type="button"
                        onClick={() => addMovieFavourite(item.movie.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          add
                        </span>
                        <span className="font-label text-label-sm">Add to Favourites</span>
                      </button>
                    </footer>
                  </article>
                );
              })
            )}
          </div>
        </section>

        {/* Scoring Breakdown Table */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-headline-md text-on-surface">
              Recommendation Score Breakdown
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Score = sum of similarity weights from every connected peer who favourited the movie.
            </p>
          </div>

          <div className="w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded-md">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant w-16">
                    <span className="font-label text-label-sm">Rank</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant">
                    <span className="font-label text-label-sm">Movie</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant">
                    <span className="font-label text-label-sm">Recommended By (Peer Weight)</span>
                  </th>
                  <th scope="col" className="px-4 py-3 text-on-surface-variant text-right w-32">
                    <span className="font-label text-label-sm">Total Score</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {recommendations.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-4 text-center text-on-surface-variant font-body text-body-md"
                    >
                      No candidate recommendations remaining.
                    </td>
                  </tr>
                ) : (
                  recommendations.map((item, idx) => {
                    const formula = item.contributors
                      .map((c) => `${c.id} (${c.weight.toFixed(2)})`)
                      .join(' + ');
                    return (
                      <tr
                        key={item.movie.id}
                        className="hover:bg-surface-container transition-colors duration-state-change"
                      >
                        <td className="px-4 py-3 text-on-surface-variant tabular-nums font-mono text-mono-md">
                          #{idx + 1}
                        </td>
                        <td className="px-4 py-3 text-on-surface font-body text-body-md">
                          {item.movie.title} ({item.movie.year})
                        </td>
                        <td className="px-4 py-3 text-on-surface-variant font-mono text-mono-sm">
                          {formula}
                        </td>
                        <td className="px-4 py-3 text-right text-secondary tabular-nums font-mono text-mono-md">
                          {item.totalScore.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}

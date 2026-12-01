import { Film, Plus, Sparkles, UserCheck } from 'lucide-react';
import { RecommendationItem } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';
import { StatCard } from '../components/ui/StatCard';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

const SCORE_COLUMNS: DataTableColumn<RecommendationItem>[] = [
  {
    key: 'rank',
    header: 'Rank',
    headerClassName: 'w-16',
    cellClassName: 'text-on-surface-variant tabular-nums font-mono text-mono-md',
    render: (_, idx) => `#${idx + 1}`,
  },
  {
    key: 'movie',
    header: 'Movie',
    cellClassName: 'text-on-surface font-body text-body-md font-medium',
    render: (item) => `${item.movie.title} (${item.movie.year})`,
  },
  {
    key: 'contributors',
    header: 'Recommended By (Peer Weight)',
    cellClassName: 'text-on-surface-variant font-mono text-mono-sm',
    render: (item) =>
      item.contributors.map((c) => `${c.id} (${c.weight})`).join(' + '),
  },
  {
    key: 'score',
    header: 'Total Score',
    align: 'right',
    headerClassName: 'w-32',
    cellClassName: 'tabular-nums font-mono text-mono-md',
    render: (item) => (
      <Badge
        variant="outline"
        className="rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container font-mono text-mono-md"
      >
        {item.totalScore}
      </Badge>
    ),
  },
];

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
          <StatCard
            label="Active Sample User"
            badge={activeUser.id}
            icon={<UserCheck className="w-3.5 h-3.5" />}
            accent="primary"
            value={activeUser.name}
            valueClassName="text-headline-md"
            subtitle={`${activeUser.favs.length} movies already favourited`}
          />

          <StatCard
            label="Candidate Movies"
            badge="Unwatched"
            icon={<Film className="w-3.5 h-3.5" />}
            accent="secondary"
            value={`${recommendations.length} ${recommendations.length === 1 ? 'Movie' : 'Movies'}`}
            valueClassName="text-headline-md"
            subtitle="From connected peers in graph"
          />

          <StatCard
            label="Top Recommendation"
            badge="Rank #1"
            icon={<Sparkles className="w-3.5 h-3.5" />}
            accent="secondary"
            value={topRec ? topRec.movie.title : 'All caught up'}
            valueClassName="text-headline-md text-secondary"
            subtitle={
              topRec
                ? `Weighted score: ${topRec.totalScore}`
                : 'No unwatched peer movies'
            }
          />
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
              <Card className="col-span-full bg-card border-outline-variant rounded-xl p-gutter-lg shadow-xs">
                <p className="font-body text-body-md text-on-surface-variant">
                  You have already favourited all movies recommended by your connected peers.
                </p>
              </Card>
            ) : (
              recommendations.map((item, idx) => {
                const peerLabels = item.contributors
                  .map((c) => `${c.name.split(' ')[0]} (${c.weight})`)
                  .join(', ');
                return (
                  <Card
                    key={item.movie.id}
                    className="h-full bg-card border-outline-variant hover:border-primary/35 hover:shadow-sm rounded-xl p-gutter-md flex flex-col justify-between gap-gutter-md shadow-xs transition-all duration-150"
                  >
                    <div className="flex items-start gap-gutter-md">
                      <MoviePoster
                        movie={item.movie}
                        compact
                        className="w-20 h-28 object-cover rounded-lg border border-outline-variant shrink-0"
                      />
                      <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <Badge
                            variant="outline"
                            className="font-mono text-mono-sm rounded-md bg-accent border-primary/20 text-accent-foreground"
                          >
                            Rank #{idx + 1}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="font-mono text-mono-md tabular-nums rounded-md bg-secondary-container border-secondary/20 text-on-secondary-container"
                          >
                            Score: {item.totalScore}
                          </Badge>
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
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => addMovieFavourite(item.movie.id)}
                        className="bg-primary text-on-primary hover:bg-primary-container whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="font-label text-label-sm">Add to Favourites</span>
                      </Button>
                    </footer>
                  </Card>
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

          <DataTable
            columns={SCORE_COLUMNS}
            data={recommendations}
            getRowKey={(item) => item.movie.id}
            emptyMessage="No candidate recommendations remaining."
            minWidthClassName="min-w-[640px]"
          />
        </section>
      </main>
    </>
  );
}

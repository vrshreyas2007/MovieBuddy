import { useState, useMemo } from 'react';
import { Check, Plus, Search } from 'lucide-react';
import { MOVIES, countPeerLikes } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';
import { SegmentedControl, type SegmentedOption } from '../components/ui/SegmentedControl';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const GENRES = ['All', 'Sci-Fi', 'Thriller', 'Drama', 'Action', 'Crime'] as const;

const GENRE_OPTIONS: SegmentedOption<string>[] = GENRES.map((genre) => ({
  value: genre,
  label: genre === 'All' ? `All (${MOVIES.length})` : genre,
}));

export function ExploreMoviesPage() {
  const { users, activeUserId, activeUser, toggleMovieFavourite } = useMovieBuddy();
  const [activeGenre, setActiveGenre] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOVIES.filter((movie) => {
      const matchesGenre = activeGenre === 'All' || movie.genre === activeGenre;
      const matchesQuery = movie.title.toLowerCase().includes(q) || movie.id.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    });
  }, [activeGenre, searchQuery]);

  return (
    <>
      <PageHeader
        title="Explore Movies"
        subtitle="Sample catalog · Select favourite movies to update user similarity weights"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Filter & Search Bar */}
        <Card className="bg-card border-outline-variant rounded-xl p-gutter-md shadow-xs flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <SegmentedControl
            label="Filter movies by genre"
            options={GENRE_OPTIONS}
            value={activeGenre}
            onValueChange={setActiveGenre}
          />

          <div className="flex items-center gap-gutter-md">
            <div className="relative flex-1 md:w-64">
              <Search
                className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title..."
                aria-label="Search movies by title"
                className="pl-9 bg-white border-outline-variant text-on-surface placeholder:text-outline"
              />
            </div>
            <div className="flex items-center gap-gutter-xs shrink-0">
              <span className="font-body text-body-sm text-on-surface-variant">Selected:</span>
              <Badge
                variant="outline"
                role="status"
                className="rounded-md bg-accent text-accent-foreground border-primary/20 tabular-nums font-mono text-mono-sm"
              >
                {activeUser.favs.length}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Movie Poster Catalog Grid */}
        <section
          aria-label="Movie catalog"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-md items-stretch"
        >
          {filteredMovies.length === 0 ? (
            <Card className="col-span-full bg-card border-outline-variant rounded-xl p-gutter-lg text-center items-center gap-gutter-sm shadow-xs">
              <p className="font-body text-body-md text-on-surface-variant">
                No sample movies match your current filter.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setActiveGenre('All');
                  setSearchQuery('');
                }}
                className="bg-white border-outline-variant text-primary hover:border-primary/50 cursor-pointer"
              >
                Clear Filters
              </Button>
            </Card>
          ) : (
            filteredMovies.map((movie) => {
              const isFav = activeUser.favs.includes(movie.id);
              const peerLikes = countPeerLikes(users, activeUserId, movie.id);

              return (
                <Card
                  key={movie.id}
                  className={`h-full rounded-xl p-gutter-md flex flex-col justify-between gap-gutter-md shadow-xs transition-all duration-150 ${
                    isFav
                      ? 'border-primary/55 bg-accent/35'
                      : 'border-outline-variant bg-card hover:border-primary/35 hover:shadow-sm'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <MoviePoster
                      movie={movie}
                      className="w-full aspect-[2/3] object-cover rounded-lg border border-outline-variant"
                    />
                    <header className="flex items-start justify-between gap-2">
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <h2 className="font-title text-title-md text-on-surface truncate">
                          {movie.title}
                        </h2>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {movie.genre} · {movie.year}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="font-mono text-mono-sm text-outline shrink-0 rounded-md bg-surface-container border-outline-variant"
                      >
                        {movie.id}
                      </Badge>
                    </header>
                  </div>

                  <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                    <span className="font-body text-body-sm text-secondary font-medium tabular-nums">
                      {peerLikes} peer {peerLikes === 1 ? 'like' : 'likes'}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant={isFav ? 'default' : 'outline'}
                      onClick={() => toggleMovieFavourite(movie.id)}
                      aria-pressed={isFav}
                      className={
                        isFav
                          ? 'bg-primary text-on-primary hover:bg-primary-container shrink-0 cursor-pointer'
                          : 'bg-white border-outline-variant text-on-surface hover:border-primary/50 hover:text-primary shrink-0 cursor-pointer'
                      }
                    >
                      {isFav ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span className="font-label text-label-sm">
                        {isFav ? 'Liked' : 'Add'}
                      </span>
                    </Button>
                  </footer>
                </Card>
              );
            })
          )}
        </section>
      </main>
    </>
  );
}

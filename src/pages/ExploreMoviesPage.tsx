import { useState, useMemo } from 'react';
import { Check, Plus, Search } from 'lucide-react';
import { MOVIES, countPeerLikes } from '../data/movieData';
import { useMovieBuddy } from '../context/MovieBuddyContext';
import { PageHeader } from '../components/PageHeader';
import { MoviePoster } from '../components/MoviePoster';
import { SegmentedControl, type SegmentedOption } from '../components/ui/SegmentedControl';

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
        <section
          aria-label="Catalog filters"
          className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
        >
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
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title..."
                aria-label="Search movies by title"
                className="w-full pl-9 pr-3 py-1.5 rounded-md bg-surface-container border border-outline-variant text-on-surface placeholder-outline text-body-md font-body focus:border-primary focus:outline-none transition-colors duration-150"
              />
            </div>
            <div className="flex items-center gap-gutter-xs shrink-0">
              <span className="font-body text-body-sm text-on-surface-variant">Selected:</span>
              <span
                role="status"
                className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-md bg-secondary/10 text-secondary border border-secondary/25 tabular-nums font-mono text-mono-sm"
              >
                {activeUser.favs.length}
              </span>
            </div>
          </div>
        </section>

        {/* Movie Poster Catalog Grid */}
        <section
          aria-label="Movie catalog"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-md items-stretch"
        >
          {filteredMovies.length === 0 ? (
            <div className="col-span-full bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-body text-body-md text-on-surface-variant">
                No sample movies match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveGenre('All');
                  setSearchQuery('');
                }}
                className="px-3 py-1.5 rounded-md bg-surface-container-high text-secondary border border-outline-variant hover:border-secondary font-label text-label-sm cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            filteredMovies.map((movie) => {
              const isFav = activeUser.favs.includes(movie.id);
              const peerLikes = countPeerLikes(users, activeUserId, movie.id);

              return (
                <article
                  key={movie.id}
                  className={`h-full bg-surface-container-low border ${
                    isFav
                      ? 'border-primary/70 bg-surface-container/50'
                      : 'border-outline-variant hover:border-primary/40'
                  } rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md transition-colors duration-150`}
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <MoviePoster
                      movie={movie}
                      className="w-full aspect-[2/3] object-cover rounded-md border border-outline-variant"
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
                      <span className="font-mono text-mono-sm text-outline shrink-0 px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant">
                        {movie.id}
                      </span>
                    </header>
                  </div>

                  <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                    <span className="font-body text-body-sm text-secondary tabular-nums">
                      {peerLikes} peer {peerLikes === 1 ? 'like' : 'likes'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleMovieFavourite(movie.id)}
                      aria-pressed={isFav}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isFav
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-high text-on-surface border-outline-variant hover:border-secondary hover:text-secondary'
                      }`}
                    >
                      {isFav ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span className="font-label text-label-sm">
                        {isFav ? 'Liked' : 'Add'}
                      </span>
                    </button>
                  </footer>
                </article>
              );
            })
          )}
        </section>
      </main>
    </>
  );
}

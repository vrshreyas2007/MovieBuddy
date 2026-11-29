import { useState } from 'react';
import { Movie } from '../data/movieData';

interface MoviePosterProps {
  movie: Movie;
  className?: string;
  compact?: boolean;
}

export function MoviePoster({ movie, className = '', compact = false }: MoviePosterProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${movie.title} poster`}
        className={`flex flex-col items-center justify-center bg-surface-container-highest border border-outline-variant text-center p-1.5 select-none ${className}`}
      >
        <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
          movie
        </span>
        {!compact && (
          <span className="font-title text-body-sm text-on-surface mt-1 line-clamp-2">
            {movie.title}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={movie.poster}
      alt={`${movie.title} poster`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

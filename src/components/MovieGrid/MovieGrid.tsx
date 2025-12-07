import type { Movie } from '../../types/movie';
import styles from './MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

function MovieGrid({ movies, onSelect }: MovieGridProps) {
  if (!movies.length) {
    return null;
  }

  return (
    <div className={styles.grid} aria-live="polite">
      {movies.map((movie) => {
        const poster = movie.poster_path
          ? `${IMAGE_BASE_URL}${movie.poster_path}`
          : null;
        const releaseYear = movie.release_date
          ? new Date(movie.release_date).getFullYear()
          : 'Unknown year';
        const rating =
          typeof movie.vote_average === 'number'
            ? movie.vote_average.toFixed(1)
            : null;

        return (
          <button
            key={movie.id}
            type="button"
            className={styles.card}
            onClick={() => onSelect(movie)}
          >
            <div className={styles.poster}>
              {poster ? (
                <img src={poster} alt={`${movie.title} poster`} loading="lazy" />
              ) : (
                <div className={styles.placeholder}>No image</div>
              )}
            </div>
            <div className={styles.meta}>
              <div className={styles.titleRow}>
                <h3 className={styles.title}>{movie.title}</h3>
                {rating ? <span className={styles.badge}>{rating}</span> : null}
              </div>
              <p className={styles.release}>{releaseYear}</p>
              <p className={styles.overview}>
                {movie.overview || 'No synopsis available.'}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default MovieGrid;

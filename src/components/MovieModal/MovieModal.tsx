import type { Movie } from '../../types/movie';
import styles from './MovieModal.module.css';

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
}

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w780';

function MovieModal({ movie, onClose }: MovieModalProps) {
  if (!movie) {
    return null;
  }

  const backdrop = movie.backdrop_path
    ? `${IMAGE_BASE_URL}${movie.backdrop_path}`
    : null;
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : 'Unknown year';
  const rating =
    typeof movie.vote_average === 'number'
      ? movie.vote_average.toFixed(1)
      : 'N/A';

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.sheet} onClick={(event) => event.stopPropagation()}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close dialog">
          ×
        </button>
        {backdrop ? (
          <img className={styles.backdrop} src={backdrop} alt={`${movie.title} backdrop`} loading="lazy" />
        ) : (
          <div className={styles.backdropPlaceholder}>No backdrop</div>
        )}
        <div className={styles.content}>
          <header className={styles.header}>
            <div>
              <p className={styles.kicker}>{releaseYear}</p>
              <h2 className={styles.title}>{movie.title}</h2>
            </div>
            <div className={styles.rating}>
              <span className={styles.ratingLabel}>Score</span>
              <span className={styles.ratingValue}>{rating}</span>
            </div>
          </header>
          <p className={styles.overview}>{movie.overview || 'No synopsis available.'}</p>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
      <div className={styles.backdropBlur} onClick={onClose} />
    </div>
  );
}

export default MovieModal;

import { Link } from 'react-router-dom';
import { posterUrl } from '../api/tmdb.js';
import styles from './MovieCard.module.css';

export default function MovieCard({ movie }) {
  const poster = posterUrl(movie.poster_path);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'NR';

  return (
    <Link to={`/movie/${movie.id}`} className={styles.card}>
      <div className={styles.posterWrap}>
        {poster ? (
          <img className={styles.poster} src={poster} alt={`${movie.title} poster`} loading="lazy" />
        ) : (
          <div className={styles.noPoster}>No image</div>
        )}
        <span className={styles.rating}>★ {rating}</span>
      </div>
      <div className={styles.meta}>
        <h3 className={styles.title}>{movie.title}</h3>
        <span className={styles.year}>{year}</span>
      </div>
    </Link>
  );
}

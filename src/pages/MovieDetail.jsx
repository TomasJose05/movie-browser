import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, posterUrl, backdropUrl } from '../api/tmdb.js';
import { useFetch } from '../hooks/useFetch.js';
import Spinner from '../components/Spinner.jsx';
import Message from '../components/Message.jsx';
import styles from './MovieDetail.module.css';

export default function MovieDetail() {
  const { id } = useParams();
  const { data: movie, loading, error } = useFetch(() => getMovieDetails(id), [id]);

  if (loading) return <Spinner />;
  if (error)
    return (
      <Message variant="error" title="Couldn't load this movie">
        {error}
      </Message>
    );
  if (!movie) return null;

  const poster = posterUrl(movie.poster_path);
  const backdrop = backdropUrl(movie.backdrop_path);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—';
  const runtime = movie.runtime ? `${movie.runtime} min` : null;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const cast = movie.credits?.cast?.slice(0, 6) ?? [];

  return (
    <article className={styles.page}>
      <Link to="/" className={styles.back}>
        ← Back
      </Link>

      {backdrop && (
        <div className={styles.backdrop} style={{ backgroundImage: `url(${backdrop})` }} aria-hidden="true" />
      )}

      <div className={styles.content}>
        {poster ? (
          <img className={styles.poster} src={poster} alt={`${movie.title} poster`} />
        ) : (
          <div className={styles.noPoster}>No image</div>
        )}

        <div className={styles.info}>
          <h1 className={styles.title}>
            {movie.title} <span className={styles.year}>({year})</span>
          </h1>

          {movie.tagline && <p className={styles.tagline}>“{movie.tagline}”</p>}

          <div className={styles.stats}>
            {rating && <span className={styles.rating}>★ {rating}</span>}
            {runtime && <span>{runtime}</span>}
            {movie.genres?.length > 0 && <span>{movie.genres.map((g) => g.name).join(', ')}</span>}
          </div>

          <h2 className={styles.subhead}>Overview</h2>
          <p className={styles.overview}>{movie.overview || 'No overview available.'}</p>

          {cast.length > 0 && (
            <>
              <h2 className={styles.subhead}>Top cast</h2>
              <ul className={styles.cast}>
                {cast.map((person) => (
                  <li key={person.id}>
                    <strong>{person.name}</strong>
                    <span className={styles.character}>{person.character}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

import MovieCard from './MovieCard.jsx';
import styles from './MovieGrid.module.css';

export default function MovieGrid({ movies }) {
  return (
    <div className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

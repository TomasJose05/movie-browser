import { useState } from 'react';
import { getPopularMovies, searchMovies } from '../api/tmdb.js';
import { useFetch } from '../hooks/useFetch.js';
import { useDebounce } from '../hooks/useDebounce.js';
import SearchBar from '../components/SearchBar.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import Spinner from '../components/Spinner.jsx';
import Message from '../components/Message.jsx';
import styles from './Home.module.css';

export default function Home() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query.trim(), 400);

  // With a query we search; otherwise we show what's popular right now.
  const { data, loading, error } = useFetch(
    () => (debouncedQuery ? searchMovies(debouncedQuery) : getPopularMovies()),
    [debouncedQuery],
  );

  const movies = data?.results ?? [];

  return (
    <div>
      <section className={styles.hero}>
        <h1 className={styles.heading}>
          Find your next <span className={styles.accent}>movie</span>
        </h1>
        <SearchBar value={query} onChange={setQuery} />
      </section>

      <h2 className={styles.sectionTitle}>
        {debouncedQuery ? `Results for “${debouncedQuery}”` : 'Popular right now'}
      </h2>

      {loading && <Spinner />}

      {!loading && error && (
        <Message variant="error" title="Something went wrong">
          {error}
        </Message>
      )}

      {!loading && !error && movies.length === 0 && (
        <Message variant="empty" title="No movies found">
          {debouncedQuery
            ? `We couldn't find anything for “${debouncedQuery}”. Try another title.`
            : 'No movies to show right now.'}
        </Message>
      )}

      {!loading && !error && movies.length > 0 && <MovieGrid movies={movies} />}
    </div>
  );
}

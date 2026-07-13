/**
 * Thin wrapper around the TMDB REST API.
 * All network access for the app goes through here, so error handling and the
 * API key live in one place.
 */
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p';

/** Perform a GET against TMDB and return parsed JSON, or throw a helpful error. */
async function tmdbFetch(path, params = {}) {
  if (!API_KEY) {
    throw new Error(
      'Missing TMDB API key. Copy .env.example to .env and set VITE_TMDB_API_KEY (see the README).',
    );
  }

  const url = new URL(BASE_URL + path);
  url.searchParams.set('api_key', API_KEY);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  let response;
  try {
    response = await fetch(url);
  } catch {
    // Network is down / request blocked.
    throw new Error('Network error — check your internet connection and try again.');
  }

  if (!response.ok) {
    if (response.status === 401) throw new Error('TMDB rejected the API key (401). Is it correct?');
    throw new Error(`TMDB request failed (${response.status}).`);
  }
  return response.json();
}

export const getPopularMovies = (page = 1) => tmdbFetch('/movie/popular', { page });

export const searchMovies = (query, page = 1) => tmdbFetch('/search/movie', { query, page });

export const getMovieDetails = (id) =>
  tmdbFetch(`/movie/${id}`, { append_to_response: 'credits' });

/** Build an image URL, or return null when the movie has no image. */
export const posterUrl = (path, size = 'w500') => (path ? `${IMG_BASE}/${size}${path}` : null);
export const backdropUrl = (path, size = 'w1280') => (path ? `${IMG_BASE}/${size}${path}` : null);

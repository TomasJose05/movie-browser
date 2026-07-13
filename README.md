# ReelBox — Movie Browser 🎬

A React app that browses and searches movies using the public
[TMDB API](https://developer.themoviedb.org/). Browse what's popular, search by
title, and open a detail page with the poster, rating, genres, overview and cast.

Built as a portfolio project to show React fundamentals: components, hooks,
data fetching with proper **loading / error / empty** states, client-side
routing, debounced search, and responsive CSS.

![Made with React](https://img.shields.io/badge/React-18-61dafb) ![Vite](https://img.shields.io/badge/Vite-6-646cff)

![ReelBox home page — a grid of popular movies with a search bar](src/img/webpage.webp)

## Features

- **Popular movies** grid on load
- **Live search** with debouncing (no request-per-keystroke spam)
- **Detail page** per movie (`/movie/:id`) with cast, genres and rating
- **Loading / error / empty** states handled everywhere
- **Responsive** grid + layout, dark cinema theme
- Graceful handling of missing posters and network/API errors

## Tech stack

- **React 18** + **Vite** (fast dev server & build)
- **React Router** for client-side routing
- **CSS Modules** for scoped, dependency-free styling
- Native **fetch** wrapped in a small API layer + custom hooks (`useFetch`, `useDebounce`)

## Requirements

- [Node.js](https://nodejs.org) 18+
- A free **TMDB API key** (see below)

## Getting a TMDB API key (free, ~2 min)

1. Create an account at <https://www.themoviedb.org/signup>
2. Open **Settings → API**: <https://www.themoviedb.org/settings/api>
3. Request an API key (type **Developer**), then copy the **API Key (v3 auth)**.

## Setup

```bash
git clone <your-repo-url>
cd movie-browser
npm install

# Add your API key
cp .env.example .env
# then edit .env and set VITE_TMDB_API_KEY=<your key>
```

## Running

```bash
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build into dist/
npm run preview   # preview the production build locally
```

Open the URL Vite prints (default <http://localhost:5173>).

## Project structure

```
src/
├── main.jsx              # entry + router
├── App.jsx               # routes
├── index.css             # theme variables + global styles
├── api/tmdb.js           # all TMDB requests + error handling
├── hooks/
│   ├── useFetch.js        # loading/error/data + race-condition safety
│   └── useDebounce.js     # debounced search input
├── components/            # Navbar, SearchBar, MovieCard, MovieGrid, Spinner, Message
└── pages/
    ├── Home.jsx           # browse + search
    └── MovieDetail.jsx    # single-movie page
```

## Note on the API key

This is a front-end-only app, so the TMDB key is used directly from the browser
and is visible in network requests. That's expected for TMDB's read-only public
API and fine for a demo/portfolio. For a production app you'd proxy requests
through a small backend so the key stays server-side.

## Credits

Movie data and images provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).
This product uses the TMDB API but is not endorsed or certified by TMDB.

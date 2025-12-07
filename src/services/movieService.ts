import axios from 'axios';
import type { Movie } from '../types/movie';

interface FetchMoviesResponse {
  results: Movie[];
}

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
});

export async function fetchMovies(query: string): Promise<Movie[]> {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  if (!token) {
    throw new Error('TMDB token is missing. Add VITE_TMDB_TOKEN to your .env file.');
  }

  const response = await api.get<FetchMoviesResponse>('/search/movie', {
    params: { query },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.results;
}

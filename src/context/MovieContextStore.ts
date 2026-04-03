import { createContext } from "react";
import type { Movie, MovieInput } from "../types/movie";

export type MovieContextValue = {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  loadMovies: () => Promise<void>;
  createMovie: (movie: MovieInput) => Promise<void>;
  updateMovie: (id: number, movie: MovieInput) => Promise<void>;
  deleteMovie: (id: number) => Promise<void>;
};

export const MovieContext = createContext<MovieContextValue | null>(null);

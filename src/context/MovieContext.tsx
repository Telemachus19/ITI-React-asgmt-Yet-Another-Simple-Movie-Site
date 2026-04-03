import { useCallback, useEffect, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";
import {
  createMovie as createMovieRequest,
  deleteMovie as deleteMovieRequest,
  getMovies,
  updateMovie as updateMovieRequest,
} from "../services/movieService";
import type { Movie, MovieInput } from "../types/movie";
import { MovieContext } from "./MovieContextStore";

export function MovieProvider({ children }: PropsWithChildren) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getMovies();
      setMovies(data);
    } catch (loadError) {
      const message =
        loadError instanceof Error
          ? loadError.message
          : "Failed to load movies.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createMovie = useCallback(async (movie: MovieInput) => {
    setError(null);

    try {
      const createdMovie = await createMovieRequest(movie);
      setMovies((currentMovies) => [...currentMovies, createdMovie]);
    } catch (createError) {
      const message =
        createError instanceof Error
          ? createError.message
          : "Failed to create movie.";
      setError(message);
      throw createError;
    }
  }, []);

  const updateMovie = useCallback(async (id: number, movie: MovieInput) => {
    setError(null);

    try {
      const updatedMovie = await updateMovieRequest(id, movie);
      setMovies((currentMovies) =>
        currentMovies.map((currentMovie) =>
          currentMovie.id === id ? updatedMovie : currentMovie,
        ),
      );
    } catch (updateError) {
      const message =
        updateError instanceof Error
          ? updateError.message
          : "Failed to update movie.";
      setError(message);
      throw updateError;
    }
  }, []);

  const deleteMovie = useCallback(async (id: number) => {
    setError(null);

    try {
      await deleteMovieRequest(id);
      setMovies((currentMovies) =>
        currentMovies.filter((movie) => movie.id !== id),
      );
    } catch (deleteError) {
      const message =
        deleteError instanceof Error
          ? deleteError.message
          : "Failed to delete movie.";
      setError(message);
      throw deleteError;
    }
  }, []);

  useEffect(() => {
    void loadMovies();
  }, [loadMovies]);

  const value = useMemo(
    () => ({
      movies,
      loading,
      error,
      loadMovies,
      createMovie,
      updateMovie,
      deleteMovie,
    }),
    [movies, loading, error, loadMovies, createMovie, updateMovie, deleteMovie],
  );

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
}

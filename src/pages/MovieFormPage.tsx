import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MovieForm from "../components/movieForm";
import { useMovies } from "../hooks/useMovies";
import type { MovieInput } from "../types/movie";

function MovieFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, loading, error, createMovie, updateMovie, loadMovies } =
    useMovies();
  const [isSaving, setIsSaving] = useState(false);

  const movieId = id ? Number(id) : null;
  const isEditMode = Number.isInteger(movieId);

  const selectedMovie = useMemo(() => {
    if (!isEditMode || movieId === null) {
      return null;
    }

    return movies.find((movie) => movie.id === movieId) ?? null;
  }, [movies, isEditMode, movieId]);

  const handleSubmit = async (movie: MovieInput) => {
    setIsSaving(true);

    try {
      if (isEditMode && movieId !== null) {
        await updateMovie(movieId, movie);
      } else {
        await createMovie(movie);
      }

      navigate("/movies");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", minHeight: 260 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isEditMode && !selectedMovie) {
    return (
      <Box sx={{ mt: 4 }}>
        <Alert severity="warning" sx={{ mb: 2 }}>
          Movie not found.
        </Alert>
        <Button variant="outlined" onClick={() => navigate("/movies")}>
          Back to Movies
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
        {isEditMode ? "Edit Movie" : "Add Movie"}
      </Typography>

      {error ? (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => void loadMovies()}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      ) : null}

      <MovieForm
        key={isEditMode && movieId !== null ? `edit-${movieId}` : "create"}
        initialValues={
          selectedMovie
            ? {
                title: selectedMovie.title,
                director: selectedMovie.director,
                year: selectedMovie.year,
              }
            : undefined
        }
        submitLabel={isEditMode ? "Save Changes" : "Add Movie"}
        loading={isSaving}
        onSubmit={handleSubmit}
      />
    </Box>
  );
}

export default MovieFormPage;

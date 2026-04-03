import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Movies from "../components/movies";
import { useMovies } from "../hooks/useMovies";
import type { Movie } from "../types/movie";

function MoviesPage() {
  const { movies, loading, error, deleteMovie, loadMovies } = useMovies();
  const navigate = useNavigate();
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCloseDialog = () => {
    if (isDeleting) {
      return;
    }

    setSelectedMovie(null);
  };

  const handleConfirmDelete = async () => {
    if (!selectedMovie) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteMovie(selectedMovie.id);
      setSelectedMovie(null);
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", minHeight: 260 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
        Movies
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

      <Movies
        movieList={movies}
        onEdit={(id) => navigate(`/movies/${id}/edit`)}
        onDelete={(movie) => setSelectedMovie(movie)}
      />

      <Dialog open={Boolean(selectedMovie)} onClose={handleCloseDialog}>
        <DialogTitle>Delete movie</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{selectedMovie?.title}"?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            color="error"
            onClick={() => void handleConfirmDelete()}
            disabled={isDeleting}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default MoviesPage;

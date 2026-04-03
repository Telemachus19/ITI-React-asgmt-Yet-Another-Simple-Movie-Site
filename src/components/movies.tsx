import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import type { Movie } from "../types/movie";

type MoviesProps = {
  movieList: Movie[];
  onEdit: (id: number) => void;
  onDelete: (movie: Movie) => void;
};

function Movies({ movieList, onEdit, onDelete }: MoviesProps) {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Movie List
      </Typography>
      <Grid container spacing={1.5}>
        {movieList.map((movie) => (
          <Grid size={{ xs: 12, sm: 6 }} key={movie.id}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" component="h3">
                  {movie.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Director: {movie.director}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Year: {movie.year}
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => onEdit(movie.id)}
                >
                  Edit
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  onClick={() => onDelete(movie)}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Movies;

import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <Paper elevation={4} sx={{ p: { xs: 3, sm: 5 }, mt: 4 }}>
      <Stack spacing={2.5}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700 }}>
          Welcome to Movie Vault
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your collection in one place with full create, read, update,
          and delete operations.
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, pt: 1 }}>
          <Button component={Link} to="/movies" variant="contained">
            Go to Movies
          </Button>
          <Button component={Link} to="/movies/new" variant="outlined">
            Add a Movie
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}

export default HomePage;

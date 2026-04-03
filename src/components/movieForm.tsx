import { type ComponentProps, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { MovieInput } from "../types/movie";

type MovieFormProps = {
  onSubmit: (movie: MovieInput) => Promise<void> | void;
  initialValues?: MovieInput;
  submitLabel?: string;
  loading?: boolean;
};

function MovieForm({
  onSubmit,
  initialValues,
  submitLabel = "Add Movie",
  loading = false,
}: MovieFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [director, setDirector] = useState(initialValues?.director ?? "");
  const [year, setYear] = useState(
    initialValues ? String(initialValues.year) : "",
  );

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();

    const parsedYear = Number(year);
    if (!title.trim() || !director.trim() || Number.isNaN(parsedYear)) {
      return;
    }

    void onSubmit({
      title: title.trim(),
      director: director.trim(),
      year: parsedYear,
    });

    if (!initialValues) {
      setTitle("");
      setDirector("");
      setYear("");
    }
  };

  return (
    <Paper elevation={5} sx={{ p: 4 }}>
      <Box component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Movie Details
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <TextField
            label="Movie Name"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            size="small"
            fullWidth
          />
          <TextField
            label="Director"
            value={director}
            onChange={(event) => setDirector(event.target.value)}
            size="small"
            fullWidth
          />
          <TextField
            label="Year Released"
            type="number"
            value={year}
            onChange={(event) => setYear(event.target.value)}
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 200 } }}
          />
          <Button
            type="submit"
            variant="contained"
            sx={{ minWidth: 130 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : submitLabel}
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}

export default MovieForm;

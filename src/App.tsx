import "./App.css";
import {
  Container,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { MovieProvider } from "./context/MovieContext";
import HomePage from "./pages/HomePage";
import MovieFormPage from "./pages/MovieFormPage";
import MoviesPage from "./pages/MoviesPage";

const darkTheme = createTheme({ palette: { mode: "dark" } });

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <MovieProvider>
        <BrowserRouter>
          <Navbar />
          <Container maxWidth="lg">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movies" element={<MoviesPage />} />
              <Route path="/movies/new" element={<MovieFormPage />} />
              <Route path="/movies/:id/edit" element={<MovieFormPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Container>
        </BrowserRouter>
      </MovieProvider>
    </ThemeProvider>
  );
}

export default App;

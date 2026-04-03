import type { Movie, MovieInput } from "../types/movie";

const API_URL = "http://localhost:3001/movies";

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(API_URL);
  return parseResponse<Movie[]>(response);
}

export async function createMovie(movie: MovieInput): Promise<Movie> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });

  return parseResponse<Movie>(response);
}

export async function updateMovie(id: number, movie: MovieInput): Promise<Movie> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...movie, id }),
  });

  return parseResponse<Movie>(response);
}

export async function deleteMovie(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
}

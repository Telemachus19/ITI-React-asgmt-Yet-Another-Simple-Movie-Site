export type Movie = {
  id: number;
  title: string;
  director: string;
  year: number;
};

export type MovieInput = Omit<Movie, "id">;

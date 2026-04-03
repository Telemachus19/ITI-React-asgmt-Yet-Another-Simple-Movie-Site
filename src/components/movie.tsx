function Movie({ title, director, year }: { title: string; director: string; year: number }) {
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '5px 0' }}>
      <h3>{title} ({year})</h3>
      <p>Director: {director}</p>
    </div>
  );
}

export default Movie;

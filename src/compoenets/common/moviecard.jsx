function MovieCard({ title, poster, rating }) {
  return (
    <div>
      <img src={poster} alt={title} />
      <h3>{title}</h3>
      <p>{rating}</p>
    </div>
  );
}
function MovieCard({ title, poster, rating, onClick }) {
  return (
    <div onClick={onClick}>
      <img src={poster} alt={title} />
      <h3>{title}</h3>
      <p>{rating}</p>
    </div>
  );
}
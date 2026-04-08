function WishlistItem({ title, poster }) {
  return (
    <div>
      <img src={poster} alt={title} />
      <p>{title}</p>
    </div>
  );
}
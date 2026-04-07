function WishlistItem({ title, poster, onRemove }) {
  return (
    <div>
      <img src={poster} alt={title} />
      <p>{title}</p>
      <button onClick={onRemove}>삭제</button>
    </div>
  );
}
function SearchBar({ value, onChange, onSearch }) {
  return (
    <div>
      <input value={value} onChange={onChange} />
      <button onClick={onSearch}>검색</button>
    </div>
  );
}
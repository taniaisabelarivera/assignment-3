export default function Header({ query, sort, onQueryChange, onSortChange }) {
  return (
    <div className="main">
      <header className="title">Movie Explorer</header>
      <div className="search">
        <input
          type="search"
          placeholder="Search for a movie..."
          value={query}
          onChange={onQueryChange}
        />
        <select value={sort} onChange={onSortChange}>
          <option value="">Sort By</option>
          <option value="release_date.asc">Release Date (Asc)</option>
          <option value="release_date.desc">Release Date (Desc)</option>
          <option value="vote_average.asc">Rating (Asc)</option>
          <option value="vote_average.desc">Rating (Desc)</option>
        </select>
      </div>
    </div>
  );
}
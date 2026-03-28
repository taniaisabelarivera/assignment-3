import { useState, useEffect } from "react";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import Pagination from "./components/Pagination";
import "./App.css";

const KEY = "649dd9e6567621ac94b5b62d5ef6d988";
const BASE = "https://api.themoviedb.org/3";

export default function App() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("");
  const [movies, setMovies] = useState([]);
  const [pageNum, setPageNum] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchMovies() {
      let url = "";
      if (query !== "") {
        url = `${BASE}/search/movie?api_key=${KEY}&query=${query}&page=${pageNum}`;
      } else if (sort !== "") {
        url = `${BASE}/discover/movie?api_key=${KEY}&page=${pageNum}&sort_by=${sort}`;
      } else {
        url = `${BASE}/discover/movie?api_key=${KEY}&page=${pageNum}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results);
      if (pageNum === 1) setTotalPages(data.total_pages);
    }

    fetchMovies();
  }, [query, sort, pageNum]); // Re-runs whenever these change

  // Reset to page 1 when query or sort changes
  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    setPageNum(1);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPageNum(1);
  };

  return (
    <>
      <Header
        query={query}
        sort={sort}
        onQueryChange={handleQueryChange}
        onSortChange={handleSortChange}
      />
      <div id="content">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Pagination
        pageNum={pageNum}
        totalPages={totalPages}
        onPrev={() => setPageNum((p) => p - 1)}
        onNext={() => setPageNum((p) => p + 1)}
      />
    </>
  );
}
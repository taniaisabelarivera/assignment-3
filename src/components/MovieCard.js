const IMG_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }) {
  const img = movie.poster_path ? IMG_URL + movie.poster_path : "/noPoster.png";

  return (
    <div className="movie-box">
      <img src={img} alt={movie.title} />
      <div className="movie-title">{movie.title}</div>
      <div className="movie-info">Release Date: {movie.release_date}</div>
      <div className="movie-info">Rating: {movie.vote_average.toFixed(1)}</div>
    </div>
  );
}
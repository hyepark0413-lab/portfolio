import Movie from "../components/Movie";
import { topRatedMovies } from "../topRatedMovies";

export default function TopMovies() {
  return (
    <div>
      <div className="movies-container">
        {topRatedMovies.results.map((movie) => <Movie key={movie.id} movie={movie} />)}
      </div>
    </div>
  );
}

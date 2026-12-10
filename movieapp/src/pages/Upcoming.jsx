import Movie from "../components/Movie";
import { upcomingMovies } from "../upcomingMovies";

export default function Upcoming() {
  return (
    <div>
      <div className="movies-container">
        {upcomingMovies.results.map((movie) => <Movie key={movie.id} movie={movie} />)}
      </div>
    </div>
  );
}

import Movie from "../components/Movie";
import { nowPlayingMovies } from "../nowPlayingMovies";

export default function Movies() {
  return (
    <div>
      <div className="movies-container">
        {nowPlayingMovies.results.map((movie) => <Movie key={movie.id} movie={movie} />)}
      </div>
    </div>
  );
}

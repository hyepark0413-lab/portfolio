import Movie from "../components/Movie";
import { nowPlayingMovies } from "../nowPlayingMovies";
import { topRatedMovies } from "../topRatedMovies";

export default function Home() {
  return (
    <div className="page-container">
      <div className="movie_box now_box">
        <h2>Now Playing</h2>
        <div className="now movie_section">
          {nowPlayingMovies.results.slice(0, 4).map((movie) => <Movie key={movie.id} movie={movie} />)}
        </div>
      </div>
      <div className="movie_box">
        <h2>Top Rated</h2>
        <div className="top movie_section">
          {topRatedMovies.results.slice(0, 4).map((movie) => <Movie key={movie.id} movie={movie} />)}
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { posterBaseUrl } from "../movieCatalog";

export default function Movie({ movie }) {
  return (
    <Link className="movie_container" to={"/movie/" + movie.id}>
      <img src={posterBaseUrl + movie.poster_path} alt="" />
      <div className="movie-info">
        <h4>{movie.title}</h4>
        <span>{movie.vote_average}</span>
      </div>
    </Link>
  );
}

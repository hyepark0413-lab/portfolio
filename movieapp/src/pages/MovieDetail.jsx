import { useParams } from "react-router-dom";
import { findMovie, posterBaseUrl } from "../movieCatalog";
import NotFound from "./NotFound";

export default function MovieDetail() {
  const { movieKey } = useParams();
  const movie = findMovie(movieKey);
  if (!movie) return <NotFound />;

  return (
    <div className="page-container">
      <div className="detail_box">
        <img src={posterBaseUrl + movie.poster_path} alt={movie.title + " 포스터"} />
      </div>
      <div className="content_box">
        <div className="title_box">
          <span className="average">평점 : {movie.vote_average}</span>
          <span className="title">{movie.title}</span>
        </div>
        <div className="overview">{movie.overview}</div>
      </div>
    </div>
  );
}

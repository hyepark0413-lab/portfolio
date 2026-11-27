import Movie from "../components/Movie"
import {topRatedMovies} from "../topRatedMovies";

export default function TopMovies() {
  
    return (
    <div>
      <div className="movies-container">
        {
          topRatedMovies.results.map((item)=> {
            return(
              <Movie
                 key={item.id}
                 title={item.title}
                 poster_path={item.poster_path}
                 vote_average={item.vote_average}
                 overview={item.overview}
              />
            )
          })
        }
      </div>
    </div>
  );


}

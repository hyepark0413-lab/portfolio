import Movie from "../components/Movie"
import {upcomingMovies} from "../upcomingMovies";

export default function Upcoming() {
  
    return (
    <div>
      <div className="movies-container">
        {
          upcomingMovies.results.map((item)=> {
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

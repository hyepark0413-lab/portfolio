import { nowPlayingMovies } from "./nowPlayingMovies.js";
import { topRatedMovies } from "./topRatedMovies.js";
import { upcomingMovies } from "./upcomingMovies.js";

export const posterBaseUrl = "https://image.tmdb.org/t/p/w1280";

const catalog = [...nowPlayingMovies.results, ...topRatedMovies.results, ...upcomingMovies.results];

export function findMovie(movieKey) {
  return catalog.find((movie) => String(movie.id) === movieKey)
    ?? catalog.find((movie) => movie.title === movieKey);
}

import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import TopMovies from "./pages/TopMovies";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";
import MovieDetail from "./pages/MovieDetail";
import Upcoming from "./pages/Upcoming";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="root-wrap">
      <HashRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/movie_now" element={<Movies />} />
          <Route path="/movie_top" element={<TopMovies />} />
          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/movie/:movieKey" element={<MovieDetail />} />
          <Route path="/upcomimg/:movieKey" element={<MovieDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </HashRouter>
    </div>
  );
}

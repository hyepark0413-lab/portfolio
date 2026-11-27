import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from './pages/Home';
import Movies from './pages/Movies';
import TopMovies from './pages/TopMovies';
import NotFound from './pages/NotFound';
import Header from './components/Header';
import MovieDetail from './pages/MovieDetail';
import Upcoming from './pages/Upcoming';
import Footer from './components/Footer';

function App() {
  return (
    <div className="root-wrap">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Header/>
         <Routes>
             <Route path="/index.html" element={<Navigate to="/" replace />} />
             <Route path="/" exact={true} element={<Home/>}/>
             <Route path="movie_now" element={<Movies/>}/>
             <Route path="/movie/:title" element={<MovieDetail/>}/>
             <Route path="/movie_top" element={<TopMovies/>}/>
             <Route path="/movie/:title" element={<MovieDetail/>}/>
             <Route path="/Upcoming" element={<Upcoming/>}/>
             <Route path="/upcomimg/:title" element={<MovieDetail/>}/>
             <Route path="/*" element={<NotFound/>}/> {/* notfound는 항상 * 쓰면됨 */}
             
         </Routes>
       <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;

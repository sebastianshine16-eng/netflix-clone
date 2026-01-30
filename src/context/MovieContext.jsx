import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);

 useEffect(() => {
  axios
    .get("https://jsonfakery.com/movies/paginated")
    .then((res) => {
      setMovies(res.data?.data || []);
    })
    .catch((err) => console.error(err));
}, []);


  const addToFavorites = (movie) => {
    if (!favorites.find((m) => m.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <MovieContext.Provider value={{ movies, favorites, addToFavorites }}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => useContext(MovieContext);

import { useState } from "react";
import { useMovies } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const { movies } = useMovies();
  const [query, setQuery] = useState("");

  const filteredMovies = movies.filter((movie) => {
    const title =
      movie.title || movie.name || movie.original_title || "";

    return title.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <div className="pt-28 px-8">
      <SearchBar setQuery={setQuery} />

      <h2 className="text-2xl font-bold mt-6 mb-4">
        Trending Now
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;

import { useMovies } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const { favorites } = useMovies();

  return (
    <div className="pt-28 px-8">
      <h1 className="text-2xl font-bold mb-4">My List</h1>

      {favorites.length === 0 ? (
        <p className="text-gray-400">No movies added yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;

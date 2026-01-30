import { useMovies } from "../context/MovieContext";

const MovieCard = ({ movie }) => {
  const { addToFavorites } = useMovies();

  // 🔐 SAFE IMAGE HANDLING
  const image =
    movie.poster ||
    movie.image ||
    movie.poster_url ||
    movie.thumbnail ||
    "https://via.placeholder.com/300x450/000000/FFFFFF?text=No+Image";

  const title =
    movie.title || movie.name || movie.original_title || "Untitled";

  return (
    <div className="relative group cursor-pointer rounded-lg overflow-hidden bg-gray-900">
      <img
        src={image}
        alt={title}
        className="w-full h-72 object-cover transform group-hover:scale-105 transition duration-300"
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/300x450/000000/FFFFFF?text=No+Image";
        }}
      />

      <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-3">
        <h3 className="text-sm font-bold">{title}</h3>

        <button
          onClick={() => addToFavorites(movie)}
          className="mt-2 bg-red-600 text-xs py-1 rounded hover:bg-red-700"
        >
          + My List
        </button>
      </div>
    </div>
  );
};

export default MovieCard;

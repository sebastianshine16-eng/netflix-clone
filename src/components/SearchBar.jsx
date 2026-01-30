const SearchBar = ({ setQuery }) => {
  return (
    <input
      type="text"
      placeholder="Search movies..."
      onChange={(e) => setQuery(e.target.value)}
      className="w-full md:w-96 px-4 py-2 rounded bg-gray-800 text-white outline-none"
    />
  );
};

export default SearchBar;

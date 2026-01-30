import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-gradient-to-b from-black to-transparent fixed w-full z-50">
      <h1 className="text-red-600 text-3xl font-extrabold">NETFLIX</h1>

      <div className="space-x-6 text-sm">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        <Link to="/tvshows" className="hover:text-gray-300">TV Shows</Link>
        <Link to="/favorites" className="hover:text-gray-300">My List</Link>
      </div>
    </nav>
  );
};

export default Navbar;

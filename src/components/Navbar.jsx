import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black px-8 py-4 flex justify-between items-center">

      <h1 className="text-3xl font-bold text-green-500">
        Spotify
      </h1>

      <ul className="flex gap-6">

        <li>
          <Link to="/" className="hover:text-green-500">
            Home
          </Link>
        </li>

        <li>
          <Link to="/about" className="hover:text-green-500">
            About
          </Link>
        </li>

        <li>
          <Link to="/services" className="hover:text-green-500">
            Services
          </Link>
        </li>

        <li>
          <Link to="/contact" className="hover:text-green-500">
            Contact
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;
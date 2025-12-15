import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-sky-600">
          🐾 PetAdopt
        </Link>

        <div className="space-x-6 font-medium">
          <Link to="/pets" className="hover:text-sky-600">
            Find Pets
          </Link>
          <Link to="/login" className="hover:text-sky-600">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

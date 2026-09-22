import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <section className="px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
            C
          </div>
          <span className="text-2xl font-bold text-indigo-600">
            Career<span className="text-pink-500">Nest</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-2 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-4 py-2 rounded-full font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            🏠 Home
          </NavLink>

          <span className="w-px h-5 bg-gray-200 mx-1"></span>

          <a
            href="#"
            className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition"
          >
            💼 Employers
          </a>

          {!user && (
            <Link
              to="/signin"
              className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition shadow-sm"
            >
              Sign in
            </Link>
          )}

          {user && (
            <>
              <span className="px-3 py-2 text-indigo-700 font-medium">
                👤 {user}
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-pink-500 text-white rounded-full font-medium hover:bg-pink-600 transition shadow-sm"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </section>
    </header>
  );
}

export default Navbar;
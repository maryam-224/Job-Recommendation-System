import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="text-center py-24 px-4">
      <h1 className="text-7xl font-bold text-indigo-700">404</h1>
      <p className="text-gray-500 mt-3 text-lg">Page not found</p>
      <Link
        to="/"
        className="text-indigo-600 hover:underline mt-6 inline-block font-medium"
      >
        ← Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
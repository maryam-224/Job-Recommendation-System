import { useState } from "react";

function SearchBar({ onSearch }) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch({ title, location });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-2 rounded-2xl shadow-2xl max-w-3xl mx-auto flex flex-col md:flex-row gap-2"
    >
      <div className="flex-1 flex items-center border border-gray-200 rounded-xl px-3 bg-gray-50 focus-within:bg-white focus-within:border-indigo-400 transition">
        <span className="text-gray-400 mr-2">🔍</span>
        <input
          type="text"
          placeholder="What: job title, keywords"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full py-3 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-sm"
        />
      </div>

      <div className="flex-1 flex items-center border border-gray-200 rounded-xl px-3 bg-gray-50 focus-within:bg-white focus-within:border-indigo-400 transition">
        <span className="text-gray-400 mr-2">📍</span>
        <input
          type="text"
          placeholder="Where: city, state, or remote"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full py-3 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-sm"
        />
      </div>

      <button
        type="submit"
        className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition text-sm shadow-sm"
      >
        Find jobs
      </button>
    </form>
  );
}

export default SearchBar;
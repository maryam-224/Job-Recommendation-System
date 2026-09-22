import { useState } from "react";
import SearchBar from "../components/Searchbar";
import JobCard from "../components/JobCard";
import { jobs, categories } from "./Jobs";

function Home() {
  const [search, setSearch] = useState({ title: "", location: "" });
  const [activeCategory, setActiveCategory] = useState("All Categories");

  const filteredJobs = jobs.filter((job) => {
    const matchTitle = search.title
      ? job.title.toLowerCase().includes(search.title.toLowerCase())
      : true;

    const matchLocation = search.location
      ? job.location.toLowerCase().includes(search.location.toLowerCase())
      : true;

    const matchCategory =
      activeCategory === "All Categories" || job.category === activeCategory;

    return matchTitle && matchLocation && matchCategory;
  });

  return (
    <div>
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 py-16 md:py-24 px-4 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-4xl mx-auto text-center">
          <span className="inline-block bg-white/10 text-indigo-100 text-xs font-medium px-4 py-1.5 rounded-full mb-5 border border-white/20">
            🚀 10,000+ new jobs this week
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Find your next <span className="text-pink-300">dream job</span>
          </h1>

          <p className="text-indigo-200 text-base md:text-lg mb-10 max-w-xl mx-auto">
            Discover thousands of opportunities tailored for you. Search, apply, and get hired faster.
          </p>

          <SearchBar onSearch={setSearch} />

          <div className="flex flex-wrap justify-center gap-6 mt-10 text-indigo-200 text-sm">
            <span>✅ Verified companies</span>
            <span>⚡ Easy apply</span>
            <span>🔒 Secure hiring</span>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-gray-800">
            {filteredJobs.length} jobs
          </h2>
          <span className="text-sm text-gray-500">Sort by: Relevance</span>
        </div>

        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
            <p className="text-gray-700 font-medium">No jobs found</p>
            <p className="text-gray-500 text-sm mt-1">
              Try different keywords or filters.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
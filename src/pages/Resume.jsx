import { useState } from "react";
import { Link } from "react-router-dom";
import { jobs } from "./Jobs";

function Resume() {
  const [text, setText] = useState("");
  const [matchedJobs, setMatchedJobs] = useState([]);
  const [searched, setSearched] = useState(false);

  function handleSearch(e) {
    e.preventDefault();
    const input = text.toLowerCase();

    const matched = jobs.filter((job) => {
      const jobText = (
        job.title + " " + job.category + " " + job.level + " " + job.description
      ).toLowerCase();

      return input
        .split(" ")
        .some((word) => word.length > 3 && jobText.includes(word));
    });

    setMatchedJobs(matched);
    setSearched(true);
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-10">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-1">📄 Resume Matching</h1>
        <p className="text-indigo-100 text-sm">Enter your skills and find jobs</p>
      </div>

      <form
        onSubmit={handleSearch}
        className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm"
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Skills
        </label>
        <textarea
          rows="5"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Example: React, JavaScript, Tailwind, HTML, CSS, Git"
          className="w-full border border-gray-200 rounded-xl p-3 text-sm bg-gray-50 focus:bg-white focus:border-indigo-400 focus:outline-none resize-none"
        ></textarea>

        <button
          type="submit"
          className="mt-4 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-sm"
        >
          🔍 Find Jobs
        </button>
      </form>

      {searched && (
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            🎯 {matchedJobs.length} matching jobs
          </h2>

          {matchedJobs.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
              <p className="text-gray-500">No jobs found. Try different keywords.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {matchedJobs.map((job) => (
                <Link
                  key={job.id}
                  to={"/job/" + job.id}
                  className="block bg-white border border-gray-200 rounded-2xl p-5 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100 transition"
                >
                  <h3 className="font-bold text-indigo-600">{job.title}</h3>
                  <p className="text-sm text-gray-700 mt-1">{job.company}</p>
                  <p className="text-sm text-gray-500">📍 {job.location}</p>
                  <p className="text-sm text-pink-600 mt-2 font-semibold">
                    💰 {job.salary}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default Resume;
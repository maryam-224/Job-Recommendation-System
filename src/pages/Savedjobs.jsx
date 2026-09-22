import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { jobs } from "./Jobs";
import JobCard from "../components/JobCard";

function SavedJobs() {
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("savedJobs");
    setSavedIds(stored ? JSON.parse(stored) : []);
  }, []);

  const savedJobs = jobs.filter((job) => savedIds.includes(job.id));

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold text-gray-800 mb-6">Saved Jobs</h1>

      {savedJobs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded border border-gray-300">
          <p className="text-gray-500">No saved jobs yet</p>
          <Link to="/" className="text-blue-700 hover:underline mt-3 inline-block">
            Browse jobs →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {savedJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </section>
  );
}

export default SavedJobs;
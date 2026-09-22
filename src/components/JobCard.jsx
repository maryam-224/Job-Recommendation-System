import { Link } from "react-router-dom";
import { useSavedJobs } from "../pages/Savedjobscontent";

function JobCard({ job }) {
  const { toggleSave, isSaved } = useSavedJobs();
  const saved = isSaved(job.id);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lg hover:shadow-indigo-100 hover:border-indigo-200 transition-all">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <Link to={"/job/" + job.id}>
            <h3 className="font-bold text-indigo-600 text-lg hover:underline">
              {job.title}
            </h3>
          </Link>

          <p className="text-sm text-slate-700 mt-1 font-medium">
            {job.company} ⭐ {job.rating}
          </p>

          <p className="text-sm text-slate-500">
            📍 {job.location} • {job.type}
          </p>

          <p className="text-sm text-slate-800 mt-2 font-semibold">
            💰 {job.salary}
          </p>

          <p className="text-sm text-slate-500 mt-3 line-clamp-2">
            {job.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            {job.remote && (
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                🌍 Remote
              </span>
            )}

            {job.easilyApply && (
              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">
                ⚡ Easy Apply
              </span>
            )}

            {job.urgentlyHiring && (
              <span className="bg-rose-100 text-rose-700 text-xs px-2 py-1 rounded-full font-medium">
                🔥 Urgently Hiring
              </span>
            )}

            <span className="text-xs text-slate-400 ml-auto">
              {job.posted}
            </span>
          </div>
        </div>

        <button
          onClick={() => toggleSave(job.id)}
          className={saved ? "text-rose-500 ml-3" : "text-slate-300 ml-3 hover:text-rose-400"}
        >
          <svg
            className="w-6 h-6"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M6 4a2 2 0 012-2h8a2 2 0 012 2v16l-6-4-6 4V4z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default JobCard;
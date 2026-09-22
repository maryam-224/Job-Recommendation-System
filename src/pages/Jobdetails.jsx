import { useParams, Link } from "react-router-dom";
import { jobs } from "./Jobs";
import { useSavedJobs } from "./Savedjobscontent";

function JobDetail() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));
  const { toggleSave, isSaved } = useSavedJobs();

  if (!job) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">Job not found</h1>
        <Link to="/" className="text-indigo-600 underline mt-3 inline-block">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const saved = isSaved(job.id);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/" className="text-indigo-600 underline text-sm">
        ← Back to all jobs
      </Link>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm mt-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
            <p className="text-gray-700 font-medium mt-1">{job.company} ⭐ {job.rating}</p>
            <p className="text-gray-500">📍 {job.location} • {job.type}</p>
            <p className="text-indigo-700 font-bold mt-2">💰 {job.salary}</p>
          </div>

          <button
            onClick={() => toggleSave(job.id)}
            className={saved ? "text-pink-500" : "text-gray-300 hover:text-pink-400"}
          >
            <svg
              className="w-7 h-7"
              fill={saved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M6 4a2 2 0 012-2h8a2 2 0 012 2v16l-6-4-6 4V4z" />
            </svg>
          </button>
        </div>

        <hr className="my-6 border-gray-100" />

        <h2 className="font-bold text-gray-800 text-lg mb-2">Job Description</h2>
        <p className="text-gray-600 text-sm leading-relaxed">{job.description}</p>

        <h2 className="font-bold text-gray-800 text-lg mt-6 mb-2">Requirements</h2>
        <ul className="text-gray-600 text-sm list-disc list-inside space-y-1">
          {job.requirements.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>

        <h2 className="font-bold text-gray-800 text-lg mt-6 mb-2">Benefits</h2>
        <ul className="text-gray-600 text-sm list-disc list-inside space-y-1">
          {job.benefits.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        <Link
          to={"/apply/" + job.id}
          className="mt-6 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 inline-block shadow-sm"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
}

export default JobDetail;
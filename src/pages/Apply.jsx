import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { jobs } from "./Jobs";

function Apply() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resume, setResume] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "" || email === "" || phone === "" || resume === "") {
      setMessage("Please fill all fields");
      return;
    }

    setMessage("");
    setDone(true);

    let old = JSON.parse(localStorage.getItem("applications")) || [];
    old.push({ jobId: job.id, name: name, email: email, phone: phone });
    localStorage.setItem("applications", JSON.stringify(old));
  }

  if (!job) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">Job not found</h1>
        <Link to="/" className="text-indigo-600 underline">Go back home</Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="p-10 text-center">
        <div className="bg-white p-8 rounded-2xl shadow max-w-md mx-auto border border-gray-200">
          <h1 className="text-3xl font-bold text-green-600 mb-3">✅ Applied!</h1>
          <p className="text-gray-600">You applied for:</p>
          <p className="text-indigo-600 font-bold text-lg mt-1 mb-6">{job.title}</p>
          <Link to="/" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <Link to={"/job/" + job.id} className="text-indigo-600 underline text-sm">
        ← Back to job
      </Link>

      <div className="bg-white p-6 rounded-2xl shadow-sm mt-4 border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">Apply for Job</h1>
        <p className="text-indigo-600 font-bold">{job.title}</p>
        <p className="text-gray-500 text-sm mb-5">
          {job.company} — {job.location}
        </p>

        {message && (
          <p className="bg-red-100 text-red-600 p-2 rounded mb-3 text-sm">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label className="block text-sm text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full border border-gray-200 rounded-lg p-2 mb-3 text-sm focus:border-indigo-400 focus:outline-none"
          />

          <label className="block text-sm text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-gray-200 rounded-lg p-2 mb-3 text-sm focus:border-indigo-400 focus:outline-none"
          />

          <label className="block text-sm text-gray-700 mb-1">Phone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="03xx-xxxxxxx"
            className="w-full border border-gray-200 rounded-lg p-2 mb-3 text-sm focus:border-indigo-400 focus:outline-none"
          />

          <label className="block text-sm text-gray-700 mb-1">Resume / Skills</label>
          <textarea
            rows="4"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Write your skills here..."
            className="w-full border border-gray-200 rounded-lg p-2 mb-3 text-sm focus:border-indigo-400 focus:outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-2.5 rounded-lg hover:bg-indigo-700 font-medium"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default Apply;
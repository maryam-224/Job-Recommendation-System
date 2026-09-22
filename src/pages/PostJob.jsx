import { useState } from "react";

function PostJob() {
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setDone(true);
    setTimeout(() => setDone(false), 3000);
  }

  return (
    <section className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">📢 Post a Job</h1>
      <p className="text-gray-500 text-sm mb-8">Reach thousands of candidates</p>

      {done && (
        <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 mb-6 text-sm font-medium">
          ✅ Job posted successfully! (Demo)
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
      >
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Job Title
        </label>
        <input
          required
          placeholder="e.g. Frontend Developer"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-indigo-400 focus:outline-none text-sm mb-4 bg-gray-50 focus:bg-white transition"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company Name
        </label>
        <input
          required
          placeholder="e.g. TechCorp Solutions"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-indigo-400 focus:outline-none text-sm mb-4 bg-gray-50 focus:bg-white transition"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Location
        </label>
        <input
          required
          placeholder="e.g. Lahore, Pakistan"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-indigo-400 focus:outline-none text-sm mb-4 bg-gray-50 focus:bg-white transition"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Job Description
        </label>
        <textarea
          required
          rows="5"
          placeholder="Describe the role, responsibilities, and requirements..."
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-indigo-400 focus:outline-none text-sm resize-none mb-6 bg-gray-50 focus:bg-white transition"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-sm"
        >
          Post Job 💼
        </button>
      </form>
    </section>
  );
}

export default PostJob;
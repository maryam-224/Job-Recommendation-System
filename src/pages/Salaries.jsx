import { jobs } from "./Jobs";

function Salaries() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-1">💰 Salaries</h1>
        <p className="text-indigo-100 text-sm">Average salary ranges by role</p>
      </div>

      <div className="space-y-3">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white border border-gray-200 rounded-2xl p-5 flex justify-between items-center hover:shadow-lg hover:shadow-indigo-100 hover:border-indigo-200 transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 font-bold">
                {job.title[0]}
              </div>
              <div>
                <p className="font-bold text-gray-800">{job.title}</p>
                <p className="text-xs text-gray-500">{job.company}</p>
              </div>
            </div>
            <p className="font-bold text-pink-600 text-sm bg-pink-50 px-3 py-1.5 rounded-full">
              {job.salary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Salaries;
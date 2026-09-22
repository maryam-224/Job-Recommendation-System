import { jobs } from "./Jobs";

function Companies() {
  const companies = [];

  jobs.forEach((job) => {
    let found = false;
    companies.forEach((c) => {
      if (c.name === job.company) found = true;
    });

    if (!found) {
      companies.push({
        name: job.company,
        rating: job.rating,
        reviews: job.reviews,
        location: job.location,
      });
    }
  });

  const companyImages = {
    "TechCorp Solutions": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
    "DesignHub Studios": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=100&h=100&fit=crop",
    "CodeWorks Pvt Ltd": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
    "SecureNet Systems": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100&h=100&fit=crop",
    "CloudSafe Inc": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100&h=100&fit=crop",
    "GrowthLab Agency": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=100&h=100&fit=crop",
    "Insight Analytics": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop",
    "Wordsmith Media": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100&h=100&fit=crop",
    "CloudNine Tech": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=100&h=100&fit=crop",
    PixelPerfect: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop",
    "Innovate Labs": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop",
    "GlobalTech Remote": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop",
    "NextGen Products": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=100&h=100&fit=crop",
    "RankUp Digital": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop",
    "AppWorks Studio": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=100&h=100&fit=crop",
    "Strategy Plus": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        🏢 Companies
      </h1>

      <p className="text-gray-500 text-sm mb-6">
        {companies.length} companies hiring
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {companies.map((company) => (
          <div
            key={company.name}
            className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-lg hover:shadow-indigo-100 hover:border-indigo-200 transition"
          >
            <div className="flex items-center gap-4">
              <img
                src={companyImages[company.name]}
                alt={company.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-100"
              />

              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{company.name}</h3>

                <p className="text-sm text-gray-500 mt-1">
                  ⭐ {company.rating} ({company.reviews} reviews)
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  📍 {company.location}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Companies;
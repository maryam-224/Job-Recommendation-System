function Footer() {
  return (
    <footer className="bg-gradient-to-b from-indigo-900 via-purple-800 to-purple-900 mt-12">
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-pink-300 mb-3">About</h4>
            <ul className="space-y-2 text-purple-200">
              <li className="hover:text-white cursor-pointer">Company</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-pink-300 mb-3">Job Seekers</h4>
            <ul className="space-y-2 text-purple-200">
              <li className="hover:text-white cursor-pointer">Browse Jobs</li>
              <li className="hover:text-white cursor-pointer">Salary Guide</li>
              <li className="hover:text-white cursor-pointer">Resume Help</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-pink-300 mb-3">Employers</h4>
            <ul className="space-y-2 text-purple-200">
              <li className="hover:text-white cursor-pointer">Post a Job</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-pink-300 mb-3">Follow</h4>
            <ul className="space-y-2 text-purple-200">
              <li className="hover:text-white cursor-pointer">Facebook</li>
              <li className="hover:text-white cursor-pointer">Twitter</li>
              <li className="hover:text-white cursor-pointer">LinkedIn</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="text-center py-4 text-xs text-purple-300 border-t border-purple-700">
        <p>© 2026 Indeed Clone — Alisha Haider 💜 and Maryam 💜</p>
      </section>
    </footer>
  );
}

export default Footer;
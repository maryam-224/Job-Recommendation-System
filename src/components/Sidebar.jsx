import { useEffect } from "react";
import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const linkClass = ({ isActive }) =>
    `px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-all ${
      isActive
        ? "text-indigo-600"
        : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
    }`;

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden ${
          isOpen ? "block" : "hidden"
        }`}
      ></div>

      <aside
        className={`
          fixed left-0 top-0 md:top-16
          h-screen md:h-[calc(100vh-4rem)]
          w-72 md:w-64
          bg-white
          z-50
          border-r border-slate-200
          overflow-y-auto
          transform transition-transform duration-300
          md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-200 md:hidden">
          <span className="text-xl font-bold text-indigo-600">
            CareerNest
          </span>
          <button
            onClick={onClose}
            className="text-xl text-slate-400 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col p-3 gap-1">
          <NavLink to="/" end onClick={onClose} className={linkClass}>
            <span className="text-lg"></span>
            <span>Home</span>
          </NavLink>

          <NavLink to="/saved" onClick={onClose} className={linkClass}>
            <span className="text-lg"></span>
            <span>Saved Jobs</span>
          </NavLink>

          <div className="border-t border-slate-100 my-3"></div>

          <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            Explore
          </p>

          <NavLink to="/companies" onClick={onClose} className={linkClass}>
            <span className="text-lg">🏢</span>
            <span>Companies</span>
          </NavLink>

          <NavLink to="/salaries" onClick={onClose} className={linkClass}>
            <span className="text-lg">💰</span>
            <span>Salaries</span>
          </NavLink>

          <NavLink to="/resume" onClick={onClose} className={linkClass}>
            <span className="text-lg">📄</span>
            <span>Resume Matching</span>
          </NavLink>

          <div className="border-t border-slate-100 my-3"></div>

          <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            For Employers
          </p>

          <NavLink to="/post-job" onClick={onClose} className={linkClass}>
            <span className="text-lg">📢</span>
            <span>Post a Job</span>
          </NavLink>
        </nav>

        <div className="p-4 mt-4">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-4 text-white">
            <p className="text-sm font-bold mb-1">💼 Get hired faster</p>
            <p className="text-xs text-indigo-100 mb-3">
              Complete your profile and stand out.
            </p>
            <button className="bg-white text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-lg w-full hover:bg-indigo-50">
              Complete Profile
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
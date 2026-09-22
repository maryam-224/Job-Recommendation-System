import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import JobDetail from "./pages/Jobdetails";
import SavedJobs from "./pages/Savedjobs";
import Companies from "./pages/Companies";
import Salaries from "./pages/Salaries";
import PostJob from "./pages/PostJob";
import Resume from "./pages/Resume";
import NotFound from "./pages/Notfound";
import Signin from "./pages/Signin";
import Login from "./pages/Login";
import Apply from "./pages/Apply";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <Sidebar isOpen={false} onClose={() => {}} />

      <main className="flex-1 md:ml-64">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/apply/:id" element={<Apply />} />
          <Route path="/saved" element={<SavedJobs />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/salaries" element={<Salaries />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
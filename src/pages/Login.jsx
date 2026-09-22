import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  function handleSignup(e) {
    e.preventDefault();

    if (name === "" || email === "" || password === "" || confirm === "") {
      setMessage("Please fill all fields");
      return;
    }

    if (password !== confirm) {
      setMessage("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be 6 characters");
      return;
    }

    localStorage.setItem("user", name);
    window.location.href = "/";
  }

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-3">
            i
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Create Account 💜</h1>
          <p className="text-gray-500 text-sm mt-1">Join Indeed today</p>
        </div>

        {message && (
          <p className="bg-red-100 text-red-600 p-2 rounded-lg mb-4 text-sm">
            {message}
          </p>
        )}

        <form onSubmit={handleSignup}>
          <label className="block text-sm text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alisha Haider"
            className="w-full border border-gray-200 rounded-lg p-2.5 mb-4 text-sm focus:border-indigo-400 focus:outline-none"
          />

          <label className="block text-sm text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-gray-200 rounded-lg p-2.5 mb-4 text-sm focus:border-indigo-400 focus:outline-none"
          />

          <label className="block text-sm text-gray-700 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full border border-gray-200 rounded-lg p-2.5 mb-4 text-sm focus:border-indigo-400 focus:outline-none"
          />

          <label className="block text-sm text-gray-700 mb-1">Confirm Password</label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter password"
            className="w-full border border-gray-200 rounded-lg p-2.5 mb-4 text-sm focus:border-indigo-400 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-2.5 rounded-lg hover:bg-indigo-700 font-medium"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-5">
          Already have account?{" "}
          <Link to="/signin" className="text-indigo-600 font-bold">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
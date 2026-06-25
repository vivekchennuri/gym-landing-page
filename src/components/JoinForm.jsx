import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function JoinForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [membership, setMembership] = useState("Basic");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return alert("Please fill all fields");

    setLoading(true);
    setError("");

    try {
      const response = await API.post('/auth/register', {
        name,
        email,
        password,
        membership
      });

      // Save token and user data
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));

      alert("Welcome to the team! Successfully Joined.");
      navigate('/');

    } catch (error) {
      setError(error.response?.data?.message || "Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center lg:p-8 p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] rounded-2xl overflow-hidden bg-gray-950 border border-gray-900 shadow-2xl">
        
        {/* COLUMN 1: BRANDING */}
        <div 
          className="hidden lg:flex flex-col justify-between p-12 bg-cover bg-center relative"
          style={{ 
            backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.95), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200&auto=format&fit=crop')` 
          }}
          data-aos="fade-right"
        >
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-red-500 bg-red-500/10 px-3 py-1 rounded-full">
              Limited Membership Slots Available
            </span>
          </div>

          <div className="max-w-md">
            <h2 className="text-4xl font-black text-white leading-tight mb-4 uppercase tracking-tight">
              START YOUR <br />TRANSFORMATION <span className="text-red-500">TODAY.</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Lock in your profile access to experience world-class gym training setups, direct workout logging regimes, and premium performance toolkits.
            </p>
            <div className="space-y-2 text-sm font-semibold text-gray-300">
              <p className="flex items-center gap-2">✅ Free initial orientation check</p>
              <p className="flex items-center gap-2">✅ Full dashboard calculator tools unlocked</p>
              <p className="flex items-center gap-2">✅ Community training milestones access</p>
            </div>
          </div>

          <div className="text-left pt-4">
            <p className="text-xs text-gray-600">Join Pro • Elite Fitness Club Ecosystem</p>
          </div>
        </div>

        {/* COLUMN 2: JOIN FORM */}
        <div 
          className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 bg-gray-950"
          data-aos="fade-left"
        >
          <div className="text-center lg:text-left space-y-2 mb-8">
            <h2 className="text-3xl font-black tracking-tight text-white">
              JOIN <span className="text-red-500">NOW</span>
            </h2>
            <p className="text-sm text-gray-400">
              Enter your information to launch your membership.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg text-sm mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-gray-500 text-sm">👤</span>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-900 text-white pl-10 pr-4 py-3.5 rounded-lg border border-gray-800 focus:outline-none focus:border-red-500 transition-all text-sm placeholder-gray-500"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-gray-500 text-sm">📧</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-900 text-white pl-10 pr-4 py-3.5 rounded-lg border border-gray-800 focus:outline-none focus:border-red-500 transition-all text-sm placeholder-gray-500"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-gray-500 text-sm">🔒</span>
                <input
                  type="password"
                  placeholder="Min 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-900 text-white pl-10 pr-4 py-3.5 rounded-lg border border-gray-800 focus:outline-none focus:border-red-500 transition-all text-sm placeholder-gray-500"
                  required
                  minLength={6}
                />
              </div>
            </div>

            {/* Membership Plan */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Membership Plan
              </label>
              <select
                value={membership}
                onChange={(e) => setMembership(e.target.value)}
                className="w-full bg-gray-900 text-white px-4 py-3.5 rounded-lg border border-gray-800 focus:outline-none focus:border-red-500 transition-all text-sm"
              >
                <option value="Basic">Basic - ₹9,999/month</option>
                <option value="Standard">Standard - ₹14,999/month</option>
                <option value="Premium">Premium - ₹24,999/month</option>
              </select>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-red-500 hover:bg-red-600 disabled:bg-red-800 disabled:cursor-not-allowed text-white py-3.5 rounded-lg font-bold tracking-wide transition duration-300 shadow-lg shadow-red-500/20 mt-2 flex justify-center items-center"
            >
              {loading ? "Creating Account..." : "Join Now"}
            </button>
          </form>

          <p className="text-center text-[11px] text-gray-600 mt-6 leading-relaxed">
            By joining, you agree to our standard terms of service. All data is processed securely.
          </p>
        </div>
      </div>
    </div>
  );
}

export default JoinForm;
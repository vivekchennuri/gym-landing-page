import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await API.post('/auth/login', {
        email,
        password
      });

      // Save token and user data
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));

      alert("Login Successful! Welcome back!");
      navigate('/');

    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center lg:p-8 p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 min-h-[75vh] rounded-2xl overflow-hidden bg-gray-950 border border-gray-900 shadow-2xl">
        
        {/* COLUMN 1: GYM VISUAL */}
        <div 
          className="hidden lg:flex flex-col justify-between p-12 bg-cover bg-center relative"
          style={{ 
            backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 0.95), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop')` 
          }}
          data-aos="fade-right"
        >
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-red-500 bg-red-500/10 px-3 py-1 rounded-full">
              The Gym Pro Regime
            </span>
          </div>

          <div className="max-w-md">
            <h2 className="text-4xl font-black text-white leading-tight mb-4 uppercase tracking-tight">
              YOUR ONLY LIMIT <br />IS <span className="text-red-500">YOU.</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Log back in to track your workouts, check your personalized nutrition routines, and keep pushing closer to your goals.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-gray-800/60 pt-6 text-center">
            <div>
              <p className="text-xl font-black text-red-500">150+</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Workouts</p>
            </div>
            <div>
              <p className="text-xl font-black text-white">24/7</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Gym Access</p>
            </div>
            <div>
              <p className="text-xl font-black text-white">1-on-1</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Coaching</p>
            </div>
          </div>
        </div>

        {/* COLUMN 2: SIGN IN FORM */}
        <div 
          className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 bg-gray-950"
          data-aos="fade-left"
        >
          <div className="text-center lg:text-left space-y-2 mb-8">
            <h2 className="text-3xl font-black tracking-tight text-white">
              WELCOME <span className="text-red-500">BACK</span>
            </h2>
            <p className="text-sm text-gray-400">
              Enter your credentials to access your regime.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg text-sm mb-4">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            
            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-gray-500" size={18} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-gray-900 text-white pl-10 pr-4 py-3.5 rounded-lg border border-gray-800 focus:outline-none focus:border-red-500 transition-colors text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-gray-500" size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-gray-900 text-white pl-10 pr-4 py-3.5 rounded-lg border border-gray-800 focus:outline-none focus:border-red-500 transition-colors text-sm"
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link to="/forgot-password" className="text-sm text-red-500 hover:underline">
                Forgot Password?
              </Link>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3.5 rounded-lg font-bold tracking-wide transition-colors duration-300 shadow-lg shadow-red-500/20 active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </button>
          </form>

          <div className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{" "}
            <Link to="/join" className="text-red-500 hover:underline font-semibold ml-1">
              Join Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
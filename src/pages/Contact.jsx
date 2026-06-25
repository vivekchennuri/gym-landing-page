import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    // validation
    if (!name || !email || !subject || !message) {
      setError("⚠️ Please fill all fields.");
      setSuccess("");
      return;
    }

    // email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("⚠️ Please enter a valid email.");
      setSuccess("");
      return;
    }

    // success
    setError("");
    setSuccess("✅ Message sent successfully!");

    // clear form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 flex items-center">
      {/* Outer section handling the global animation container width expansion */}
      <section data-aos="fade-up" className="max-w-6xl mx-auto px-6 w-full">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            Contact <span className="text-red-500">Us</span>
          </h1>
          <p className="text-gray-400">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        {/* 2-Column Responsive Grid Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* COLUMN 1: HIGH-IMPACT VISUAL & GYM CONTACT INFO */}
          <div 
            className="relative rounded-2xl overflow-hidden min-h-100 lg:min-h-full flex flex-col justify-between p-8 shadow-xl bg-cover bg-center"
            style={{ 
              backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.75), rgba(17, 24, 39, 0.95)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop')` 
            }}
          >
            {/* Tagline / Heading */}
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-red-500 bg-red-500/10 px-3 py-1 rounded-full">
                The Gym Pro Community
              </span>
              <h3 className="text-3xl font-extrabold mt-4 mb-2 leading-tight">
                CRUSH YOUR GOALS. <br />
                <span className="text-gray-400">WE ARE HERE TO HELP.</span>
              </h3>
            </div>

            {/* Gym Details Info Cards */}
            <div className="space-y-4 my-6">
              <div className="flex items-center gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-800 backdrop-blur-sm">
                <span className="text-2xl p-2 bg-gray-900 rounded-lg">📍</span>
                <div>
                  <h4 className="font-semibold text-sm">Our Location</h4>
                  <p className="text-xs text-gray-400">123 Fitness Ave, Muscle District, NY</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-800 backdrop-blur-sm">
                <span className="text-2xl p-2 bg-gray-900 rounded-lg">⏰</span>
                <div>
                  <h4 className="font-semibold text-sm">Gym Hours</h4>
                  <p className="text-xs text-gray-400">Mon - Fri: 5 AM - 11 PM | Sat - Sun: 7 AM - 8 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-800 backdrop-blur-sm">
                <span className="text-2xl p-2 bg-gray-900 rounded-lg">📞</span>
                <div>
                  <h4 className="font-semibold text-sm">Call Us Directly</h4>
                  <p className="text-xs text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            {/* Social Media Footer inside image box */}
            <div className="border-t border-gray-800 pt-4 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">Follow us on social media:</span>
              <div className="flex gap-3">
                <a href="#instagram" className="w-9 h-9 flex items-center justify-center bg-gray-900 hover:bg-red-500 transition-colors duration-300 rounded-lg text-sm">
                  📸
                </a>
                <a href="#youtube" className="w-9 h-9 flex items-center justify-center bg-gray-900 hover:bg-red-500 transition-colors duration-300 rounded-lg text-sm">
                  📺
                </a>
                <a href="#facebook" className="w-9 h-9 flex items-center justify-center bg-gray-900 hover:bg-red-500 transition-colors duration-300 rounded-lg text-sm">
                  👥
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 2: YOUR EXACT FORM CARD */}
          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 flex flex-col justify-center">
            
            {/* State Management Messages */}
            {error && (
              <p className="bg-red-500/20 text-red-400 p-3 rounded-lg mb-4 text-center text-sm border border-red-500/20">
                {error}
              </p>
            )}

            {success && (
              <p className="bg-green-500/20 text-green-400 p-3 rounded-lg mb-4 text-center text-sm border border-green-500/20">
                {success}
              </p>
            )}

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-4">
                <label className="block mb-2 font-semibold text-sm text-gray-300">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter Your Name"
                  className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm transition-colors"
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <label className="block mb-2 font-semibold text-sm text-gray-300">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Your Email"
                  className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm transition-colors"
                />
              </div>

              {/* Subject */}
              <div className="mb-4">
                <label className="block mb-2 font-semibold text-sm text-gray-300">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter Subject"
                  className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm transition-colors"
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block mb-2 font-semibold text-sm text-gray-300">Message</label>
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Enter Your Message"
                  className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 text-sm resize-none transition-colors"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 py-3 rounded-lg font-bold transition duration-300 shadow-lg shadow-red-500/10"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Contact;
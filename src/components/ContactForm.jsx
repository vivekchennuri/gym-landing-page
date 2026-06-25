import { useState } from "react";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <section 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative flex items-center py-20"
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1600&auto=format&fit=crop&q=80')` 
      }}
    >
      {/* Container wrapper for content overlay */}
      <div className="max-w-6xl mx-auto px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Contact <span className="text-red-500">Us</span>
          </h2>
          <p className="text-gray-400 mt-2">Have questions? We'd love to hear from you.</p>
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Column 1: Info & Gym Hours */}
          <div className="space-y-8 bg-black/60 backdrop-blur-md p-8 rounded-xl border border-gray-900 h-full">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-red-500">Get In Touch</h3>
              <p className="text-gray-300 leading-relaxed">
                Whether you want to learn more about our membership plans, check out our facilities, or get a free trial pass, drop us a line or stop by anytime!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-2xl text-red-500">📍</span>
                <div>
                  <h4 className="font-semibold text-white">Our Location</h4>
                  <p className="text-sm text-gray-400">123 Fitness Ave, Suite 100, City Center</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl text-red-500">📞</span>
                <div>
                  <h4 className="font-semibold text-white">Phone Support</h4>
                  <p className="text-sm text-gray-400">+1 (555) 019-2834</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl text-red-500">⏰</span>
                <div>
                  <h4 className="font-semibold text-white">Gym Hours</h4>
                  <p className="text-sm text-gray-400">Mon - Fri: 5:00 AM - 11:00 PM</p>
                  <p className="text-sm text-gray-400">Sat - Sun: 6:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: The Interactive Input Form */}
          <div className="bg-black/60 backdrop-blur-md p-8 rounded-xl border border-gray-900 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-white">Send a Message</h3>
            
            <div className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>

              <button className="bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-bold uppercase tracking-wide transition-all mt-2 shadow-lg shadow-red-500/20">
                Submit Message
              </button>
            </div>

            {/* Live Typing Preview Box */}
            {(name || email) && (
              <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-dashed border-gray-800 text-xs text-gray-400 space-y-1">
                <span className="text-gray-500 block font-mono uppercase tracking-wider mb-1">Live State Preview:</span>
                <p><span className="text-red-400">Name:</span> {name || "Waiting..."}</p>
                <p><span className="text-red-400">Email:</span> {email || "Waiting..."}</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

export default ContactForm;
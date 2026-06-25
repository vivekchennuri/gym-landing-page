import { useEffect } from "react";
import { Award, Users, Calendar, ShieldCheck } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const stats = [
    { icon: <Calendar className="text-red-500" size={28} />, number: "10+", label: "Years of Grinding" },
    { icon: <Users className="text-red-500" size={28} />, number: "2,500+", label: "Active Members" },
    { icon: <Award className="text-red-500" size={28} />, number: "15+", label: "Certified Elite Coaches" },
    { icon: <ShieldCheck className="text-red-500" size={28} />, number: "100%", label: "Success Rate" },
  ];

  return (
    <section className="bg-black text-white py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* Row 1: The Story Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Heading & Narrative */}
          <div className="space-y-6" data-aos="fade-right">
            <span className="text-red-500 font-bold tracking-widest text-sm uppercase">
              Our Legacy
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              From a Backyard Garage to <br />
              <span className="text-red-500">The Ultimate Iron Paradise</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              Founded in 2016, Gym Pro started with nothing more than a rusted squat rack, a set of chalky dumbbells, and a fierce vision. We were tired of commercial, crowded gyms where members were just a barcode. We wanted to build a sanctuary for pure, unfiltered dedication.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Today, we have evolved into a premier training center. Whether you are an elite athlete stepping onto a competitive stage or a complete beginner picking up a barbell for the very first time, our history is built on making your goals reality.
            </p>
          </div>

          {/* Right: Modern Abstract Visual Box / Placeholder for Gym Image */}
          <div 
            className="relative h-96 bg-linear-to-br from-red-600 to-gray-900 rounded-2xl border border-gray-800 p-8 flex flex-col justify-end shadow-2xl"
            data-aos="fade-left"
          >
            <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
            <div className="relative z-10 space-y-2">
              <h4 className="text-2xl font-bold italic text-white">EST. 2016</h4>
              <p className="text-sm text-gray-300">
                "The environment dictates the intensity. We built an environment that demands your absolute best."
              </p>
            </div>
          </div>

        </div>

        {/* Row 2: Stats Grid */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-gray-900"
          data-aos="fade-up"
        >
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-gray-950 p-6 rounded-xl border border-gray-900 text-center space-y-3 hover:border-red-500 transition-colors duration-300"
            >
              <div className="flex justify-center">{stat.icon}</div>
              <h3 className="text-3xl font-black text-white">{stat.number}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
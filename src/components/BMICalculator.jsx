import { useState } from "react";
import AOS from "aos";

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter both height and weight.");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Underweight");
    } else if (bmiValue < 25) {
      setStatus("Normal Weight");
    } else if (bmiValue < 30) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }

    setTimeout(() => {
      AOS.refresh();
    }, 100);
  };

  const getStatusColor = () => {
    if (status === "Underweight") return "text-yellow-400";
    if (status === "Normal Weight") return "text-green-400";
    if (status === "Overweight") return "text-orange-400";
    if (status === "Obese") return "text-red-500";
    return "text-white";
  };

  // Helper function to return recommended plan information based on user BMI status
  const getPlanRecommendation = () => {
    if (status === "Underweight") {
      return {
        name: "Premium Plan",
        color: "from-yellow-500 to-amber-600",
        reason: "Your BMI indicates you are underweight. We recommend our Premium tier to prioritize targeted muscle hypertrophy training, advanced custom macro tracking, and 1-on-1 nutritional support to scale your mass cleanly."
      };
    }
    if (status === "Normal Weight") {
      return {
        name: "Basic Plan",
        color: "from-green-500 to-emerald-600",
        reason: "Excellent composition! Your BMI is sitting in a healthy, optimal range. The Basic tier grants you complete gym-floor equipment access and standard maintenance routines to preserve your current conditioning."
      };
    }
    if (status === "Overweight" || status === "Obese") {
      return {
        name: "Standard Plan",
        color: "from-orange-500 to-red-600",
        reason: "Your metrics suggest a higher mass layout. The Standard tier connects you with premium aerobic conditioning circuits, high-burn structural cardio setups, and custom low-inflammation diet guidance."
      };
    }
    return null;
  };

  const currentPlan = getPlanRecommendation();

  const handleBooking = () => {
    if (currentPlan) {
      alert(`Redirecting you to secure booking for the ${currentPlan.name}!`);
    }
  };

  // Mock data array for the quick links
  const quickLinks = [
    { id: 1, icon: "🔥", title: "Macro Calculator", desc: "Calculate daily protein, carbs, and fats." },
    { id: 2, icon: "💧", title: "Hydration Tracker", desc: "Find out exactly how much water you need daily." },
    { id: 3, icon: "💪", title: "Custom Workout Plans", desc: "Get a training routine tailored to your goals." }
  ];

  return (
    <section id="bmi" className="py-20 bg-gray-900 text-white overflow-hidden" data-aos="fade-up">
      {/* Outer Layout Wrapper: Switches to a 3-column grid on desktop screens */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        
        {/* COLUMN 1: HEALTH & FITNESS QUICK LINKS */}
        <div 
          className="bg-gray-800 p-8 rounded-2xl shadow-xl flex flex-col justify-between"
          data-aos="fade-right"
          data-aos-delay="100"
        >
          <div>
            <h3 className="text-2xl font-bold mb-1">Fitness Toolkit</h3>
            <p className="text-gray-400 text-sm mb-6">Take control of your gym journey</p>
            <ul className="space-y-5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a 
                    href={`#${link.title.toLowerCase().replace(/\s+/g, "-")}`} 
                    className="flex items-center gap-4 group transition-transform duration-200 hover:translate-x-2"
                  >
                    <span className="text-2xl bg-gray-700 p-3 rounded-xl group-hover:bg-red-500/20 transition-colors">
                      {link.icon}
                    </span>
                    <div>
                      <h4 className="font-semibold text-red-500 text-base">{link.title}</h4>
                      <p className="text-gray-400 text-xs mt-0.5">{link.desc}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* COLUMN 2: YOUR BMI CALCULATOR CARD */}
        <div 
          className="bg-gray-800 p-8 rounded-2xl shadow-xl border-2 border-red-500/20 flex flex-col justify-between"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <div>
            <h2 className="text-4xl font-bold text-center mb-2">BMI Calculator</h2>
            <p className="text-gray-400 text-center mb-8 text-sm">Check your Body Mass Index instantly.</p>

            <div className="space-y-4">
              <input
                type="number"
                placeholder="Height (cm)"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
              />

              <input
                type="number"
                placeholder="Weight (kg)"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 text-white"
              />

              <button
                onClick={calculateBMI}
                className="w-full bg-red-500 hover:bg-red-600 transition-all duration-300 py-3 rounded-lg font-semibold shadow-lg shadow-red-500/20"
              >
                Calculate BMI
              </button>
            </div>
          </div>

          {bmi && (
            <div className="mt-8 text-center bg-gray-900/50 p-4 rounded-xl border border-gray-700" data-aos="flip-up">
              <h3 className="text-2xl font-bold">BMI: {bmi}</h3>
              <p className={`text-lg mt-1 font-semibold ${getStatusColor()}`}>{status}</p>
            </div>
          )}
        </div>

        {/* COLUMN 3: BMI REFERENCE CHART (With dynamic active highlight & layout booking system) */}
        <div 
          className="bg-gray-800 p-8 rounded-2xl shadow-xl flex flex-col justify-between transition-all duration-300"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <div>
            <h3 className="text-2xl font-bold mb-1">BMI Categories</h3>
            <p className="text-gray-400 text-sm mb-6">Understand your personal results</p>
            
            <div className="space-y-2">
              {/* Underweight row highlight */}
              <div className={`flex justify-between p-3 rounded-lg border border-transparent transition-all ${status === "Underweight" ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-400 font-bold scale-[1.02]" : "text-gray-300"}`}>
                <div className="flex flex-col">
                  <span>Underweight</span>
                  {status === "Underweight" && <span className="text-[10px] uppercase font-bold text-yellow-500 mt-0.5">⭐ Recommended Tier</span>}
                </div>
                <span>&lt; 18.5</span>
              </div>

              {/* Normal Weight row highlight */}
              <div className={`flex justify-between p-3 rounded-lg border border-transparent transition-all ${status === "Normal Weight" ? "bg-green-500/10 border-green-500/30 text-green-400 font-bold scale-[1.02]" : "text-gray-300"}`}>
                <div className="flex flex-col">
                  <span>Normal Weight</span>
                  {status === "Normal Weight" && <span className="text-[10px] uppercase font-bold text-green-500 mt-0.5">⭐ Recommended Tier</span>}
                </div>
                <span>18.5 – 24.9</span>
              </div>

              {/* Overweight row highlight */}
              <div className={`flex justify-between p-3 rounded-lg border border-transparent transition-all ${status === "Overweight" ? "bg-orange-500/10 border-orange-500/30 text-orange-400 font-bold scale-[1.02]" : "text-gray-300"}`}>
                <div className="flex flex-col">
                  <span>Overweight</span>
                  {status === "Overweight" && <span className="text-[10px] uppercase font-bold text-orange-500 mt-0.5">⭐ Recommended Tier</span>}
                </div>
                <span>25.0 – 29.9</span>
              </div>

              {/* Obese row highlight */}
              <div className={`flex justify-between p-3 rounded-lg border border-transparent transition-all ${status === "Obese" ? "bg-red-500/10 border-red-500/30 text-red-500 font-bold scale-[1.02]" : "text-gray-300"}`}>
                <div className="flex flex-col">
                  <span>Obese</span>
                  {status === "Obese" && <span className="text-[10px] uppercase font-bold text-red-500 mt-0.5">⭐ Recommended Tier</span>}
                </div>
                <span>30.0+</span>
              </div>
            </div>
          </div>

          {/* DYNAMIC ANALYSIS DATA FIELD (Replaces the basic text block when a BMI score exists) */}
          {bmi ? (
            <div className="mt-6 pt-4 border-t border-gray-700/50 space-y-4" data-aos="fade-up">
              <div className="bg-gray-900/60 p-3.5 rounded-xl border border-gray-700/30 text-xs">
                <span className="font-bold text-red-500 block mb-1">🎯 WHY THIS PLAN?</span>
                <p className="text-gray-400 leading-relaxed">
                  {currentPlan.reason}
                </p>
              </div>

              <button
                onClick={handleBooking}
                className={`w-full bg-linear-to-r ${currentPlan.color} text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wide text-sm`}
              >
                Book {currentPlan.name} Now
              </button>
            </div>
          ) : (
            <div>
              <p className="text-[11px] text-gray-500 mt-6 leading-relaxed">
                *Calculate your BMI to unlock dynamic plan recommendations and professional fitness logic tracking fields instantly.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

export default BMICalculator;
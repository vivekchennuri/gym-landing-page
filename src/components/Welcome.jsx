import { useEffect } from "react";

function Welcome() {
  useEffect(() => {
    console.log("Welcome component loaded!");
  }, []);

  return (
    <section className="py-20 px-8 text-center bg-linear-to-r from-gray-900 to-black border-b border-gray-800">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">
          Welcome To <span className="text-red-500">Gym Pro</span>
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          Start your fitness journey today and achieve your dream physique. With state-of-the-art equipment, expert trainers, and a supportive community, we're here to help you reach your goals.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-red-500">11+</p>
            <p className="text-gray-400 text-sm">Years Experience</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-red-500">5000+</p>
            <p className="text-gray-400 text-sm">Active Members</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-red-500">50+</p>
            <p className="text-gray-400 text-sm">Expert Trainers</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Welcome;

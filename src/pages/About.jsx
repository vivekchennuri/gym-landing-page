import React from "react";
// FIXED: Imported your local gym picture from the assets directory
import gymImage from "../assets/gym.jpg"; 

function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white py-20 flex items-center">

      {/* Hero Section */}
      <section
        data-aos="fade-up"
        className="max-w-6xl mx-auto px-8 mb-20 w-full"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Column: Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-red-500">GYM PRO</span>
            </h1>

            <p className="text-xl text-gray-400 mb-6">
              Your partner in achieving fitness excellence since 2015
            </p>

            <p className="text-gray-300 leading-relaxed text-lg mb-8">
              Founded with a mission to make fitness accessible and inspiring for
              everyone, we've grown into one of the most trusted fitness centers
              in the city.
            </p>

            {/* Core Values Bullet Section to fill the space */}
            <div className="border-t border-gray-800 pt-6">
              <h3 className="text-xl font-bold mb-4 text-gray-200">Why Choose Us?</h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl font-bold leading-none">✔</span>
                  <div>
                    <strong className="text-white block font-medium">Top-Tier Equipment</strong>
                    <span className="text-sm text-gray-400">Premium weight training zones and elite cardio lineups.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl font-bold leading-none">✔</span>
                  <div>
                    <strong className="text-white block font-medium">Expert Coaching</strong>
                    <span className="text-sm text-gray-400">Personalized nutrition and workout plans tailored to your specific targets.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-xl font-bold leading-none">✔</span>
                  <div>
                    <strong className="text-white block font-medium">24/7 Premium Access</strong>
                    <span className="text-sm text-gray-400">Train whenever inspiration strikes with complete secure facility access.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Image */}
          <div
            data-aos="fade-left"
            className="rounded-lg overflow-hidden border border-gray-800 shadow-lg"
          >
            <img
              src={gymImage} // FIXED: Changed from the unsplash URL string to your imported local graphic asset
              alt="Gym facility"
              className="w-full h-96 object-cover"
            />
          </div>

        </div>
      </section>

    </div>
  );
}

export default AboutPage;
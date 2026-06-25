import { Link } from "react-router-dom";

function FitnessTools() {
  return (
    <section className="bg-gray-900 text-white py-20">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-6">
          Personalized Fitness Tools
        </h2>

        {/* Updated description to remove "and workout" */}
        <p className="mb-8 text-gray-300">
          Generate custom diet plans.
        </p>

        {/* Removed the workout planner link button */}
        <div className="flex justify-center gap-4">
          <Link
            to="/diet"
            className="bg-yellow-500 px-6 py-3 rounded"
          >
            Diet Planner
          </Link>
        </div>

      </div>
    </section>
  );
}

export default FitnessTools;


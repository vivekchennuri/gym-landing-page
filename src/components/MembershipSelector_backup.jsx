import { useState } from "react";

function MembershipSelector() {
  const [plan, setPlan] = useState("Basic");

  console.log("Current Plan:", plan);

  return (
    <section className="py-20 text-center">

      <h2 className="text-4xl font-bold mb-8">
        Select Your Plan
      </h2>

      <h3 className="text-2xl text-red-500 mb-8">
        Selected Plan: {plan}
      </h3>

      <div className="flex justify-center gap-4">

        <button
          onClick={() => setPlan("Basic")}
          className="bg-red-500 px-6 py-3 rounded-lg"
        >
          Basic
        </button>

        <button
          onClick={() => setPlan("Standard")}
          className="bg-red-500 px-6 py-3 rounded-lg"
        >
          Standard
        </button>

        <button
          onClick={() => setPlan("Premium")}
          className="bg-red-500 px-6 py-3 rounded-lg"
        >
          Premium
        </button>

      </div>

    </section>
  );
}

export default MembershipSelector;

import PlanCard from "./Plancard";

function Pricing() {

  const plans = [
    {
      name: "Basic",
      price: "9999",
      features: "Gym Access"
    },
    {
      name: "Standard",
      price: "14999",
      features: "Gym + Cardio",
      highlighted: true
    },
    {
      name: "Premium",
      price: "24999",
      features: "All Facilities"
    }
  ];

  return (
    <section className="py-20 px-8 bg-black">

      <h2 className="text-4xl font-bold text-center mb-4">
        Membership Plans
      </h2>

      <p className="text-center text-gray-400 mb-12">
        Choose the perfect plan for your fitness journey
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

        {plans.map((plan, index) => (
  <div
    key={index}
    data-aos="fade-up"
    data-aos-delay={index * 200}
  >
    <PlanCard
      name={plan.name}
      price={plan.price}
      features={plan.features}
    />
  </div>
))}

      </div>

      <p className="text-center text-gray-500 text-sm mt-12">
        All plans include 7-day free trial. Cancel anytime.
      </p>

    </section>
  );
}

export default Pricing;

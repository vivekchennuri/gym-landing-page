function Features() {
  const features = [
    {
      title: "Expert Trainers",
      description:
        "Train with certified fitness professionals who provide personalized guidance and motivation."
    },
    {
      title: "Modern Equipment",
      description:
        "Access state-of-the-art machines and premium workout equipment for maximum results."
    },
    {
      title: "Flexible Membership",
      description:
        "Choose from affordable membership plans designed to fit your goals and schedule."
    }
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-8">

        <h2
          data-aos="fade-up"
          className="text-4xl font-bold text-center mb-4"
        >
          Why Choose Us
        </h2>

        <p
          data-aos="fade-up"
          className="text-center text-gray-400 mb-12"
        >
          Everything you need to achieve your fitness goals under one roof.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className="bg-gray-900 p-8 rounded-xl border border-gray-800 text-center hover:border-red-500 transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-4 text-red-500">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Features;
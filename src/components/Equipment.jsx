function Equipment() {
  const equipmentItems = [
    {
      name: "Dumbbells",
      description: "Complete range from 2kg to 100kg",
      image: "https://images.unsplash.com/photo-1565127666747-8f519e56dd11?w=600&h=500&fit=crop"
    },
    {
      name: "Bench Press",
      description: "Adjustable benches for all exercises",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=500&fit=crop"
    },
    {
      name: "Battle Ropes",
      description: "High-intensity training equipment",
      image: "https://images.unsplash.com/photo-1587280591945-36a58f3c3ed0?w=600&h=500&fit=crop"
    },
    {
      name: "Pull-up Bars",
      description: "Sturdy bars for strength training",
      image: "https://images.unsplash.com/photo-1541534026065-a8f463f3a32c?w=600&h=500&fit=crop"
    },
    {
      name: "Cardio Machines",
      description: "Treadmills, bikes & ellipticals",
      image: "https://images.unsplash.com/photo-1520994740367-361c6d9f38f4?w=600&h=500&fit=crop"
    },
    {
      name: "Free Weights",
      description: "Olympic bars & weight plates",
      image: "https://images.unsplash.com/photo-1585021951749-66f4b434ea0f?w=600&h=500&fit=crop"
    }
  ];

  return (
    <section className="py-20 px-8 bg-black">
      <h2 className="text-4xl font-bold text-center mb-4">
        Our <span className="text-red-500">Equipment</span>
      </h2>
      
      <p className="text-center text-gray-400 mb-12">
        State-of-the-art gym equipment for your fitness goals
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {equipmentItems.map((item, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-red-500 transition transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/20"
          >
            {/* Image Container */}
            <div className="relative h-72 overflow-hidden bg-gray-800 flex items-center justify-center">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-110 transition duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-red-500 mb-2">
                {item.name}
              </h3>
              <p className="text-gray-400">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Equipment;

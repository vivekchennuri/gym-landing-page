function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a",
  ];

  return (
    <section
      className="py-20 bg-gray-900 text-white"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          Gym Gallery
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Take a look at our modern equipment and training environment.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <img
                src={img}
                alt={`Gym ${index + 1}`}
                className="w-full h-72 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
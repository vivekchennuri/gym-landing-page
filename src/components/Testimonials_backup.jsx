function Testimonials() {
  const testimonials = [
    {
      name: "Raj Kumar",
      role: "Software Engineer",
      text: "Gym Pro completely transformed my fitness journey. The trainers are incredibly knowledgeable and motivating!",
      rating: 5
    },
    {
      name: "Priya Singh",
      role: "Fitness Enthusiast",
      text: "The facilities are top-notch and the community here is so supportive. Highly recommended!",
      rating: 5
    },
    {
      name: "Arjun Patel",
      role: "Entrepreneur",
      text: "Best gym I've been to. Clean, modern equipment, and great trainers. Worth every penny!",
      rating: 5
    },
    {
      name: "Neha Gupta",
      role: "Doctor",
      text: "Amazing atmosphere and professional staff. I've achieved my fitness goals faster than expected!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 px-8 bg-gray-900">
      <h2 className="text-4xl font-bold text-center mb-12">
        What Our Members Say
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <div 
            key={index}
            className="bg-black p-6 rounded-lg border border-gray-800 hover:border-red-500 transition transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/20"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-lg">
                {testimonial.name[0]}
              </div>
              <div>
                <h3 className="font-bold text-lg">{testimonial.name}</h3>
                <p className="text-gray-400 text-sm">{testimonial.role}</p>
              </div>
            </div>

            <div className="flex gap-1 mb-3">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400">⭐</span>
              ))}
            </div>

            <p className="text-gray-300 italic">
              "{testimonial.text}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Testimonials() {
  const testimonials = [
    {
      name: "Raj Kumar",
      role: "Weight Loss Program",
      text: "Gym Pro completely transformed my fitness journey. The trainers are incredibly knowledgeable and motivating!",
      rating: 5,
    },
    {
      name: "Priya Singh",
      role: "Fitness Member",
      text: "The facilities are top-notch and the community here is so supportive. Highly recommended!",
      rating: 5,
    },
    {
      name: "Arjun Patel",
      role: "Strength Training Member",
      text: "Best gym I've been to. Clean, modern equipment, and great trainers. Worth every penny!",
      rating: 5,
    },
    {
      name: "Neha Gupta",
      role: "Personal Training Client",
      text: "Amazing atmosphere and professional staff. I've achieved my fitness goals faster than expected!",
      rating: 5,
    },
  ];

  return (
    <section
      data-aos="fade-up"
      className="py-20 px-8 bg-gray-900"
    >
      <h2 className="text-4xl font-bold text-center mb-4">
        What Our Members Say
      </h2>

      <p className="text-center text-gray-400 mb-12">
        Real stories from people who transformed their lives with us
      </p>

      <div className="max-w-4xl mx-auto">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-black p-8 rounded-xl border border-gray-800 shadow-lg min-h-70 flex flex-col justify-between">

                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-red-500 flex items-center justify-center text-white font-bold text-xl">
                      {testimonial.name[0]}
                    </div>

                    <div>
                      <h3 className="font-bold text-xl text-white">
                        {testimonial.name}
                      </h3>

                      <p className="text-gray-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">
                        ⭐
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-300 text-lg italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;
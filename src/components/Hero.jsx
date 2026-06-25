import { useEffect, useState } from "react";
import gymImage from "../assets/gym.jpg";

function Hero() {
  const [offset, setOffset] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of your sliding background images
  const backgroundImages = [
    gymImage, // Your current local image
    "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop", // Gym slide 2
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1400&auto=format&fit=crop"  // Gym slide 3
  ];

  // 1. Handle Scroll for Parallax
  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Handle Auto-Sliding Interval (Changes slide every 5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden bg-black">
      
      {/* BACKGROUND IMAGES CAROUSEL LAYER */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className="absolute inset-0 bg-cover bg-center scale-110 transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${image})`,
            opacity: index === currentImageIndex ? 1 : 0,
            // Combines the automated fade selector with your custom parallax scrolling translation!
            transform: `translateY(${offset * 0.3}px)`,
          }}
        />
      ))}

      {/* Dark Overlay mask */}
      <div className="absolute inset-0 bg-black/60 z-1"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6" data-aos="zoom-in">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight">
          Transform Your <span className="text-red-500">Body</span>
        </h1>

        <p className="text-xl text-gray-200 mb-8 font-medium">
          Build Strength • Burn Fat • Stay Motivated
        </p>

        <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-lg font-bold tracking-wide transition duration-300 shadow-lg shadow-red-500/20 active:scale-[0.98]">
          Join Now
        </button>

        {/* Dynamic Slide Indicators (Dots) */}
        <div className="absolute bottom-[-10vh] left-1/2 transform -translate-x-1/2 flex gap-2">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? "w-6 bg-red-500" : "w-1.5 bg-gray-500/50"
              }`}
            />
          ))}
        </div>
      </div>

    </section>
  );
}

export default Hero;
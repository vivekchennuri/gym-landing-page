import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 text-white ${
        scrolled
          ? "bg-black/60 backdrop-blur-lg border-b border-white/10"
          : "bg-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-red-500">
          GYM
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-medium items-center">
          <Link className="hover:text-red-500 transition" to="/">
            Home
          </Link>

          <Link className="hover:text-red-500 transition" to="/about">
            About
          </Link>

          <Link className="hover:text-red-500 transition" to="/diet-planner">
            Diet Planner
          </Link>

          <Link className="hover:text-red-500 transition" to="/contact">
            Contact
          </Link>

          <Link className="hover:text-red-500 transition" to="/signin">
            Sign In
          </Link>
        </div>

        {/* Join Button */}
        <div className="hidden md:block">
          <Link
            to="/join"
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition hover:scale-105"
          >
            Join Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-lg px-6 py-4 flex flex-col gap-4 border-t border-white/10">
          
          <Link onClick={() => setIsOpen(false)} to="/">
            Home
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/about">
            About
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/diet-planner">
            Diet Planner
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/contact">
            Contact
          </Link>

          <Link onClick={() => setIsOpen(false)} to="/signin">
            Sign In
          </Link>

          <Link
            onClick={() => setIsOpen(false)}
            to="/join"
            className="bg-red-500 px-4 py-2 rounded-lg text-center hover:bg-red-600 transition"
          >
            Join Now
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
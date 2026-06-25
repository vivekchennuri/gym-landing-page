function CTASection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-8 bg-black border-t border-gray-900">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Transform Your Body?
        </h2>
        <p className="text-gray-400 text-lg mb-8">
          Join thousands of members who are already achieving their fitness goals at Gym Pro.
        </p>
        <button 
          onClick={() => {
            document.querySelector('section.py-20')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-red-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition transform hover:scale-105"
        >
          Get Started Today
        </button>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition transform hover:scale-110"
        title="Scroll to top"
      >
        ↑
      </button>
    </section>
  );
}

export default CTASection;

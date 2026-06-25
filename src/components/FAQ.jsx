import { useState, useEffect } from "react";
// 1. Import AOS and its styles
import AOS from "aos";
import "aos/dist/aos.css";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  // 2. Initialize AOS when the component mounts
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in milliseconds
      once: true,     // Whether animation should happen only once while scrolling down
    });
  }, []);

  const faqs = [
    {
      question: "Can I cancel my membership anytime?",
      answer: "Yes! You can cancel your membership anytime without any penalties. We believe in flexibility and want you to stay because you love our gym, not because you're locked in."
    },
    {
      question: "Do I get a free trial?",
      answer: "Absolutely! We offer a 7-day free trial so you can experience our facilities and meet our team before committing to a membership."
    },
    {
      question: "Are personal trainers included in all plans?",
      answer: "Personal trainers are available in Standard and Premium plans. Basic members can purchase individual sessions. Our trainers create customized workout programs tailored to your goals."
    },
    {
      question: "What are your operating hours?",
      answer: "We're open Monday-Friday 6:00 AM to 10:00 PM, Saturday-Sunday 7:00 AM to 8:00 PM. Premium members get 24/7 access with card entry."
    },
    {
      question: "Do you offer group classes?",
      answer: "Yes! We offer yoga, Zumba, CrossFit, boxing, and spinning classes. Check our schedule at the front desk or ask our staff for more details."
    },
    {
      question: "What equipment do you have?",
      answer: "We have everything from free weights and dumbbells to cardio machines, cable machines, squat racks, and functional training areas. All equipment is regularly maintained."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-8 bg-gray-900">
      {/* Added fade-up animation to the title */}
      <h2 
        className="text-4xl font-bold text-center mb-12"
        data-aos="fade-up"
      >
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index}
            className="bg-black p-6 rounded-lg border border-gray-800 hover:border-red-500 transition cursor-pointer"
            onClick={() => toggleFAQ(index)}
            // Added fade-up animation to each item with a slight delay based on index
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-white">
                {faq.question}
              </h3>
              <span className={`text-red-500 text-2xl transition transform ${openIndex === index ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </div>
            
            {openIndex === index && (
              <p className="text-gray-400 mt-4 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
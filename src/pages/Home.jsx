import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/PricingSection";
//import MembershipSelector from "../components/MembershipSelector";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTASection from "../components/CTASection";
import BMICalculator from "../components/BMICalculator";
import Gallery from "../components/Gallery";
import PageWrapper from "../components/PageWrapper";
import FitnessTools from "../components/FitnessTools";

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      {/* <MembershipSelector /> */}
      <FAQ />
      <CTASection />
      {/* <BMICalculator /> */}
      <Gallery />
      <BMICalculator />
      <FitnessTools />
    </>
  );
}

export default Home;
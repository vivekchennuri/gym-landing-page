import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignIn from "./components/signIn";
import ScrollProgress from "./components/ScrollProgress";
import Join from "./pages/Join";
import DietPlanner from "./pages/DietPlanner";


function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <BrowserRouter>

      {/* ✅ FIX: Put it OUTSIDE Routes */}
      <ScrollProgress />

      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/join" element={<Join />} />
          <Route path="/diet-planner" element={<DietPlanner />} />
        </Routes>
      </Layout>

    </BrowserRouter>
  );
}

export default App;
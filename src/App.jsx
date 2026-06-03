import { useRef } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import Services from "./components/Services";
import Whychooseus from "./components/whychooseus";
import Testimonials from "./components/Testimonials";
import ContactUs from "./components/contactus";
import Footer from "./components/footer";
import Blog from "./components/Blog";

import "./App.css";

function App() {
  // 👉 Refs for sections
  const homeRef = useRef(null);
  const servicesRef = useRef(null);
  const projectsRef = useRef(null);
  const testimonialsRef = useRef(null);
  const blogRef = useRef(null);
  const contactRef = useRef(null);

  // 👉 Smooth scroll function
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="mini-h-screen w-full bg-white text-scale-900">

      <Navbar
        scrollToSection={scrollToSection}
        refs={{
          homeRef,
          servicesRef,
          projectsRef,
          testimonialsRef,
          blogRef,
          contactRef,
        }}
      />

      {/* HOME (Hero) */}
      <div ref={homeRef}>
        <Hero />
        <Partners />
      </div>

      {/* SERVICES */}
      <div ref={servicesRef}>
        <Services />
      </div>

      {/* PROJECTS (you don’t have component yet, placeholder safe) */}
      <div ref={projectsRef}>
        <Whychooseus />
      </div>

      {/* TESTIMONIALS */}
      <div ref={testimonialsRef}>
        <Testimonials />
      </div>

      {/* BLOG SECTION (NEW) */}
      <div ref={blogRef}>
        <Blog />
      </div>

      {/* CONTACT */}
      <div ref={contactRef}>
        <ContactUs />
      </div>

      <Footer />
    </main>
  );
}

export default App;
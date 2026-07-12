import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Courses from "./components/Courses";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const sections = ["inicio", "sobre", "servicos", "cursos", "beneficios", "depoimentos", "contato"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -25% 0px", // triggers when section dominates central viewport
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((secId) => {
      const el = document.getElementById(secId);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="bg-brand-sand min-h-screen text-brand-stone selection:bg-brand-lilac-light/40 antialiased font-sans">
      
      {/* Dynamic Header */}
      <Header activeSection={activeSection} />

      {/* Main Single-View Page Content Elements in sequence */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About section */}
        <About />

        {/* 3. Services Section */}
        <Services />

        {/* 4. Reiki courses highlight + Nivel carousels */}
        <Courses />

        {/* 5. Benefits block */}
        <Benefits />

        {/* 6. Client testimonials slide */}
        <Testimonials />

        {/* 7. Call to Action & Contact Form */}
        <Contact />
      </main>

      {/* Global footer detail elements */}
      <Footer />
      
    </div>
  );
}

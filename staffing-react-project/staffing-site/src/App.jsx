import { useEffect } from "react";
import "./styles/globals.css";

import Navbar       from "./components/Navbar";
import Hero         from "./components/Hero";
import Services     from "./components/Services";
import Process      from "./components/Process";
import Industries   from "./components/Industries";
import WhyUs        from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import { CtaSection, Footer } from "./components/CtaFooter";

// Intersection Observer for scroll-reveal animations
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Industries />
        <WhyUs />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

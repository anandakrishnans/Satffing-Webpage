import { useState, useEffect } from "react";
import "../styles/Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="nav-logo">
        <span className="nav-logo-mark">Talent</span>
        <span className="nav-logo-accent">Bridge</span>
      </a>

      <ul className="nav-links">
        <li><a href="#services">Services</a></li>
        <li><a href="#industries">Industries</a></li>
        <li><a href="#process">Our Process</a></li>
        <li><a href="#why">Why Us</a></li>
        <li><a href="#testimonials">Stories</a></li>
        <li><a href="#contact" className="nav-btn">Get Started</a></li>
      </ul>
    </nav>
  );
}

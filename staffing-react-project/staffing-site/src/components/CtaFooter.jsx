import "../styles/sections.css";

function CtaBg() {
  return (
    <div className="cta-bg">
      <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        {[100, 200, 320, 460, 620].map((r, i) => (
          <circle key={i} cx="720" cy="250" r={r}
            stroke="white" strokeWidth="1" fill="none"/>
        ))}
      </svg>
    </div>
  );
}

export function CtaSection() {
  return (
    <section className="cta-section" id="contact">
      <CtaBg />
      <div className="cta-inner">
        <p className="section-eyebrow">Get Started</p>
        <h2 className="section-title">
          Ready to find your<br />
          <em>next great hire?</em>
        </h2>
        <p className="section-body">
          Placeholder — write a short, motivating call-to-action statement that
          encourages visitors to reach out or submit a job order today.
        </p>
        <div className="cta-actions">
          <a href="#" className="btn-cta-primary">
            Submit a Job Order <span>→</span>
          </a>
          <a href="#" className="btn-cta-secondary">
            Contact our team
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-logo">
            Talent<span>Bridge</span>
          </div>
          <p className="footer-tagline">
            Placeholder — a one or two sentence description of your company's
            mission and geographic focus for the footer.
          </p>
          <div className="footer-social">
            <a href="#" className="social-btn">in</a>
            <a href="#" className="social-btn">tw</a>
            <a href="#" className="social-btn">fb</a>
          </div>
        </div>

        <div>
          <p className="footer-col-title">Services</p>
          <ul className="footer-links">
            <li><a href="#">Direct Hire</a></li>
            <li><a href="#">Contract Staffing</a></li>
            <li><a href="#">Executive Search</a></li>
            <li><a href="#">Contract-to-Hire</a></li>
            <li><a href="#">Consulting</a></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Company</p>
          <ul className="footer-links">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Team</a></li>
            <li><a href="#">Industries</a></li>
            <li><a href="#">Case Studies</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Contact</p>
          <ul className="footer-links">
            <li><a href="#">info@placeholder.com</a></li>
            <li><a href="#">+1 (000) 000-0000</a></li>
            <li><a href="#">123 Placeholder St</a></li>
            <li><a href="#">City, State 00000</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2026 TalentBridge Staffing. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

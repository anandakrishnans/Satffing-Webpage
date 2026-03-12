import "../styles/Hero.css";

function HeroBg() {
  return (
    <div className="hero-bg">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        {/* Large circle grid */}
        {[200, 400, 600, 800].map((r, i) => (
          <circle key={i} cx="1100" cy="450" r={r}
            stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="none"/>
        ))}
        {/* Diagonal lines */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i}
            x1={-200 + i * 100} y1="0"
            x2={400 + i * 100} y2="900"
            stroke="rgba(255,255,255,0.025)" strokeWidth="1"/>
        ))}
        {/* Gold accent arc */}
        <path d="M 900 -100 Q 1300 400 900 900"
          stroke="rgba(196,147,63,0.12)" strokeWidth="1.5" fill="none"/>
        <path d="M 950 -100 Q 1380 400 950 900"
          stroke="rgba(196,147,63,0.06)" strokeWidth="1" fill="none"/>
        {/* Top-left corner geometric */}
        <rect x="-1" y="-1" width="320" height="320"
          stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="none"/>
        <rect x="40" y="40" width="240" height="240"
          stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none"/>
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-rule" />
      <HeroBg />

      <div className="hero-inner">
        <div className="hero-left">
          <p className="hero-eyebrow">Executive & Professional Staffing</p>

          <h1 className="hero-title">
            We place the talent that<br />
            <em>shapes tomorrow</em>
          </h1>

          <p className="hero-body">
            Placeholder — your core value proposition goes here. Describe what makes
            your staffing firm different and the types of placements you specialize in.
            Two to three compelling sentences.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-hero-primary">
              Find Talent <span>→</span>
            </a>
            <a href="#services" className="btn-hero-secondary">
              Explore our services
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-card-glow" />
              <div className="stat-num">12K+</div>
              <div className="stat-label">Placements</div>
              <div className="stat-sub">Across all industries</div>
            </div>
            <div className="stat-card featured">
              <div className="stat-card-glow" />
              <div className="stat-num">98%</div>
              <div className="stat-label">Retention Rate</div>
              <div className="stat-sub">At 12-month mark</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-glow" />
            <div className="stat-num">15+</div>
            <div className="stat-label">Years of Experience</div>
            <div className="stat-sub">
              Matching top professionals to their ideal roles nationwide
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span className="hero-scroll-line" />
        Scroll to explore
      </div>
    </section>
  );
}

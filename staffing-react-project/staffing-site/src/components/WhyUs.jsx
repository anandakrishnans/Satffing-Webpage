import "../styles/sections.css";

const REASONS = [
  {
    title: "Placeholder Differentiator One",
    body: "Placeholder — explain the first key reason clients choose you over competitors. Focus on a concrete, measurable benefit like speed or quality.",
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
  },
  {
    title: "Placeholder Differentiator Two",
    body: "Placeholder — explain the second key reason. This could be your speed of placement, quality guarantee, or the depth of your candidate network.",
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    title: "Placeholder Differentiator Three",
    body: "Placeholder — explain the third differentiator. Consider highlighting your team's credentials, proprietary tools, or white-glove client service model.",
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    title: "Placeholder Differentiator Four",
    body: "Placeholder — add a fourth reason here. This might cover your transparent pricing model, geographic reach, or post-placement support guarantee.",
    icon: (
      <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <line x1="23" y1="11" x2="17" y2="11"/>
        <line x1="20" y1="8" x2="20" y2="14"/>
      </svg>
    ),
  },
];

function WhyPanelBg() {
  return (
    <div className="why-panel-bg">
      <svg viewBox="0 0 480 520" xmlns="http://www.w3.org/2000/svg">
        {[60, 120, 180, 240, 300].map((r, i) => (
          <circle key={i} cx="240" cy="260" r={r}
            stroke="white" strokeWidth="1" fill="none"/>
        ))}
        <line x1="0" y1="260" x2="480" y2="260" stroke="white" strokeWidth="1"/>
        <line x1="240" y1="0" x2="240" y2="520" stroke="white" strokeWidth="1"/>
      </svg>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section className="why" id="why">
      <div className="why-inner">
        <div>
          <p className="section-eyebrow">Why TalentBridge</p>
          <h2 className="section-title">
            The difference is<br />
            <em>in the details</em>
          </h2>

          <div className="why-items">
            {REASONS.map((r) => (
              <div className="why-item" key={r.title}>
                <div className="why-item-icon">{r.icon}</div>
                <div>
                  <p className="why-item-title">{r.title}</p>
                  <p className="why-item-body">{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right decorative panel */}
        <div className="why-panel">
          <WhyPanelBg />

          <div className="why-panel-quote">
            <div className="quote-mark">"</div>
            <p className="quote-text">
              Placeholder — a powerful client testimonial or brand statement that
              captures the essence of what your firm delivers.
            </p>
            <p className="quote-author">
              Placeholder — Client Name · Title · Company
            </p>
          </div>

          <div className="why-panel-stats">
            <div>
              <div className="panel-stat-num">500+</div>
              <div className="panel-stat-label">Client partners</div>
            </div>
            <div>
              <div className="panel-stat-num">48hr</div>
              <div className="panel-stat-label">Avg. first shortlist</div>
            </div>
            <div>
              <div className="panel-stat-num">40+</div>
              <div className="panel-stat-label">Cities covered</div>
            </div>
            <div>
              <div className="panel-stat-num">A+</div>
              <div className="panel-stat-label">BBB rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

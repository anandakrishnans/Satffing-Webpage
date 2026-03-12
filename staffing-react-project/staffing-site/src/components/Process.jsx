import "../styles/sections.css";

const STEPS = [
  {
    title: "Discovery & Briefing",
    desc: "Placeholder — describe how you begin by deeply understanding the client's needs, culture, team dynamics, and role requirements before sourcing begins.",
  },
  {
    title: "Talent Sourcing",
    desc: "Placeholder — describe your candidate sourcing approach: proprietary database, active outreach, referral networks, and any specialized search methods.",
  },
  {
    title: "Screening & Assessment",
    desc: "Placeholder — explain your vetting process: competency-based interviews, skill assessments, reference checks, and background verification steps.",
  },
  {
    title: "Curated Shortlist",
    desc: "Placeholder — describe how you present a curated shortlist with detailed candidate profiles and your own qualitative recommendations.",
  },
  {
    title: "Placement & Follow-up",
    desc: "Placeholder — explain your post-placement support: onboarding assistance, 30-60-90 day check-ins, and your replacement guarantee policy.",
  },
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="process-inner">
        <div className="process-left">
          <p className="section-eyebrow">How It Works</p>
          <h2 className="section-title">
            A refined process<br />
            <em>from search to hire</em>
          </h2>
          <p className="section-body">
            Placeholder — briefly explain your overall hiring methodology and why
            your disciplined approach consistently delivers better, faster outcomes.
          </p>

          {/* Decorative geometric */}
          <div className="process-visual">
            <div className="process-circle" />
            <div className="process-circle" />
            <div className="process-circle">
              <div className="process-center-text">
                Proven<br />Method
              </div>
            </div>
          </div>
        </div>

        <div className="process-steps">
          {STEPS.map((step, i) => (
            <div className="process-step" key={step.title}>
              <div className="step-left">
                <div className="step-dot">
                  <span className="step-num-label">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <div className="step-right">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

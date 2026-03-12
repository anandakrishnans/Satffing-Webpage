import "../styles/sections.css";

const INDUSTRIES = [
  { name: "Technology",     icon: "💻", desc: "Engineering, product & data roles" },
  { name: "Healthcare",     icon: "🏥", desc: "Clinical, admin & research talent" },
  { name: "Finance",        icon: "📊", desc: "Banking, fintech & accounting" },
  { name: "Engineering",    icon: "⚙️",  desc: "Civil, mechanical & industrial" },
  { name: "Legal",          icon: "⚖️",  desc: "Attorneys, paralegals & compliance" },
  { name: "Manufacturing",  icon: "🏭", desc: "Operations & supply chain" },
  { name: "Marketing",      icon: "📣", desc: "Brand, digital & creative roles" },
  { name: "Education",      icon: "🎓", desc: "Academic & EdTech professionals" },
];

function IndustriesBg() {
  return (
    <div className="industries-bg-lines">
      <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={i}
            x1={0} y1={i * 32}
            x2={1440} y2={i * 32}
            stroke="white" strokeWidth="1"/>
        ))}
        {Array.from({ length: 46 }).map((_, i) => (
          <line key={i}
            x1={i * 32} y1={0}
            x2={i * 32} y2={600}
            stroke="white" strokeWidth="1"/>
        ))}
      </svg>
    </div>
  );
}

export default function Industries() {
  return (
    <section className="industries" id="industries">
      <IndustriesBg />

      <div className="industries-header">
        <div>
          <p className="section-eyebrow">Industries We Serve</p>
          <h2 className="section-title">
            Deep expertise<br />
            <em>across key sectors</em>
          </h2>
        </div>
        <p className="section-body">
          Placeholder — describe your sector specializations and why
          industry-specific knowledge leads to better candidate matches and
          faster hiring outcomes for your clients.
        </p>
      </div>

      <div className="industries-grid">
        {INDUSTRIES.map((ind) => (
          <div className="industry-tile" key={ind.name}>
            <div className="industry-icon">{ind.icon}</div>
            <div className="industry-name">{ind.name}</div>
            <div className="industry-desc">{ind.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

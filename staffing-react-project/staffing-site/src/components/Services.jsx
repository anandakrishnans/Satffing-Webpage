import "../styles/Services.css";

const SERVICES = [
  {
    name: "Direct Hire",
    desc: "Placeholder — describe your permanent placement service. Focus on how you match candidates with long-term cultural and technical fit.",
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
    ),
  },
  {
    name: "Contract Staffing",
    desc: "Placeholder — describe how you help businesses scale quickly with vetted contract professionals across specializations.",
    icon: (
      <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/>
        <line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="4" x2="9" y2="9"/></svg>
    ),
  },
  {
    name: "Executive Search",
    desc: "Placeholder — describe your senior-level headhunting service. Emphasize your confidential network and C-suite placement expertise.",
    icon: (
      <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    ),
  },
  {
    name: "Contract-to-Hire",
    desc: "Placeholder — explain your temp-to-perm model. Describe how it lowers hiring risk while letting both sides assess fit before committing.",
    icon: (
      <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
    ),
  },
  {
    name: "Workforce Consulting",
    desc: "Placeholder — describe your advisory services around talent strategy, compensation benchmarking, and organizational design.",
    icon: (
      <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/></svg>
    ),
  },
  {
    name: "Remote Placement",
    desc: "Placeholder — describe your distributed workforce placement offering. Highlight geographic flexibility and your remote-specific vetting process.",
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <div>
          <p className="section-eyebrow">What We Do</p>
          <h2 className="section-title">
            Staffing solutions<br />
            <em>for every need</em>
          </h2>
        </div>
        <p className="section-body">
          Placeholder — briefly describe your overall service offering and how you
          tailor solutions to each client's unique hiring challenges and timelines.
        </p>
      </div>

      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <div className="service-card" key={s.name}>
            <span className="service-card-number">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="service-icon-wrap">{s.icon}</div>
            <h3 className="service-name">{s.name}</h3>
            <p className="service-desc">{s.desc}</p>
            <a href="#contact" className="service-link">
              Learn more <span>→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

import "../styles/sections.css";

const TESTIMONIALS = [
  {
    text: "Placeholder testimonial — replace with a real quote from a satisfied client describing their experience working with your staffing firm and the quality of placements.",
    name: "Placeholder Name",
    role: "VP of Engineering, Company Name",
    initials: "AB",
  },
  {
    text: "Placeholder testimonial — replace with a quote highlighting the speed of placement and how your team quickly understood the specific technical and cultural requirements.",
    name: "Placeholder Name",
    role: "Head of Talent, Company Name",
    initials: "CD",
  },
  {
    text: "Placeholder testimonial — replace with a quote emphasizing the long-term partnership value, ongoing support, and the quality of retained hires at the one-year mark.",
    name: "Placeholder Name",
    role: "CEO, Company Name",
    initials: "EF",
  },
];

function Stars() {
  return (
    <div className="testimonial-stars">
      {[1,2,3,4,5].map((i) => <div key={i} className="star" />)}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-header">
        <p className="section-eyebrow">Client Stories</p>
        <h2 className="section-title">
          Trusted by <em>leading organizations</em>
        </h2>
      </div>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((t, i) => (
          <div className="testimonial-card" key={i}>
            <Stars />
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
              <div className="author-avatar">{t.initials}</div>
              <div>
                <p className="author-name">{t.name}</p>
                <p className="author-role">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

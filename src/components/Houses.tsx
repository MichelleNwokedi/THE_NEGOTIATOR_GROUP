const HOUSES = [
  { id: "mobility", tag: "Negotiator International", title: "The Negotiator International", sub: "House of Mobility", body: "From the keys of a flagship saloon to the cabin of a private jet, sourced, authenticated and delivered with absolute discretion.", svc: ["Car Sales", "Car Rental", "Chauffeur", "Private Jet"], href: "#contact", bg: "radial-gradient(90% 80% at 70% 20%,rgba(201,164,92,.4),transparent 55%),linear-gradient(150deg,#1a1814,var(--black))" },
  { id: "residence", tag: "The Apartment Pro", title: "The Apartment Pro", sub: "House of Residence", body: "Curated homes, hotel-grade shortlets and design-led interiors, acquisition to keys, handled by one accountable team.", svc: ["Property Sales", "Shortlets", "Management", "Interior Design", "Home Staging"], href: "#contact", alt: true, bg: "radial-gradient(90% 80% at 30% 20%,rgba(216,195,154,.22),transparent 55%),linear-gradient(150deg,#1b1813,var(--black))" },
  { id: "concierge", tag: "TNG Concierge", title: "TNG Concierge", sub: "House of Concierge", body: "Homes and offices moved with the calm of a private operation, packed, transported, cleaned and staffed, end to end.", svc: ["Moving", "Haulage", "Cleaning", "Executive Staffing"], href: "/concierge", bg: "radial-gradient(90% 80% at 60% 30%,rgba(201,164,92,.32),transparent 55%),linear-gradient(150deg,#16181c,var(--black))" },
  { id: "capital", tag: "The Negotiator Capital", title: "The Negotiator Capital", sub: "House of Capital", body: "Smart financing that turns intent into ownership. Vehicles, property, equipment and growth capital, structured around your life and your business.", svc: ["Asset Financing", "Mortgage", "Leasing", "Advisory"], href: "#ni-capital", bg: "radial-gradient(90% 80% at 70% 20%,rgba(201,164,92,.34),transparent 55%),linear-gradient(150deg,#1a1814,var(--black))" },
];

const Arrow = () => (
  <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
);

export default function Houses() {
  return (
    <section className="houses wrap" id="houses">
      {HOUSES.map((h) => (
        <article className={"house reveal" + (h.alt ? " light alt" : "")} id={h.id} key={h.id}>
          <div className="visual">
            <div className="ph" style={{ background: h.bg }} />
            <span className="tag" style={h.alt ? { color: "#e8dcc0" } : undefined}>{h.tag}</span>
          </div>
          <div className="body">
            <h3>{h.title}</h3>
            <p className="sub" style={h.alt ? { color: "#e8dcc0" } : undefined}>{h.sub}</p>
            <p>{h.body}</p>
            <div className="svc">{h.svc.map((s) => <span key={s}>{s}</span>)}</div>
            <a href={h.href} className="btn btn-ghost" style={{ alignSelf: "flex-start" }}>Enter the house <Arrow /></a>
          </div>
        </article>
      ))}
    </section>
  );
}

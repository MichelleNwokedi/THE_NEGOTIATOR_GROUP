const Ico = ({ d }: { d: string }) => (
  <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={d} /></svg>
);
const CELLS = [
  { d: "M3 13l2-5h14l2 5M5 13h14v5H5zM7 18v2M17 18v2", h: "Luxury Car Sourcing", p: "Flagship, performance and collectible vehicles, authenticated." },
  { d: "M2 12l20-8-8 20-3-9-9-3z", h: "Private Aviation", p: "On-demand charters across light, mid and heavy jets." },
  { d: "M4 21V9l8-5 8 5v12M9 21v-6h6v6", h: "Prime Residences", p: "Curated homes and investments in secure neighbourhoods." },
  { d: "M3 9h18M3 9l2-5h14l2 5M5 9v11h14V9M9 13h6", h: "Serviced Shortlets", p: "Hotel-grade residences for nights, weeks or seasons." },
  { d: "M4 7h16v13H4zM4 7l3-4h10l3 4M9 12h6", h: "White-Glove Concierge", p: "Home and office moves run as a private operation." },
  { d: "M12 3l2 4 4 .5-3 3 .8 4.5L12 17l-3.8 2 .8-4.5-3-3 4-.5z", h: "Interior Design", p: "Bespoke interiors by an in-house design atelier." },
  { d: "M12 2a5 5 0 015 5c0 3-5 8-5 8S7 10 7 7a5 5 0 015-5zM5 21h14", h: "Chauffeur Service", p: "Vetted chauffeurs and discreet, on-call mobility." },
  { d: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11l2 2 4-4", h: "Household Staffing", p: "Vetted executive household and estate staff." },
];
const LINKS = [
  { href: "#ni-financing", d: "M3 7h18v10H3zM3 11h18M7 15h3", h: "Car Financing", p: "Own your vehicle with a 50% deposit and flexible monthly plans." },
  { href: "#ni-capital", d: "M3 21h18M5 21V10M19 21V10M3 10l9-6 9 6M9 21v-6h6v6", h: "Capital & Financing", p: "Asset, vehicle and mortgage financing through The Negotiator Capital." },
];
export default function Services() {
  return (
    <section className="services wrap" id="about">
      <div className="sec-head reveal">
        <h2>Signature <em>services</em></h2>
        <p className="eyebrow">Across the three houses</p>
      </div>
      <div className="svc-grid reveal">
        {CELLS.map((c) => (
          <div className="svc-cell" key={c.h}><Ico d={c.d} /><div><h4>{c.h}</h4><p>{c.p}</p></div></div>
        ))}
        {LINKS.map((c) => (
          <a className="svc-cell" href={c.href} style={{ textDecoration: "none" }} key={c.h}><Ico d={c.d} /><div><h4>{c.h}</h4><p>{c.p}</p></div></a>
        ))}
      </div>
    </section>
  );
}

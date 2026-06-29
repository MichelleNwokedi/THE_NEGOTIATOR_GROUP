const PILLARS = [
  { n: "i.", h: "Discretion", p: "Privacy is the foundation, not a feature. Every engagement stays confidential." },
  { n: "ii.", h: "One Relationship", p: "A single advisor across all three houses. No re-explaining, ever." },
  { n: "iii.", h: "Verified", p: "Authentication, due diligence and vetting before anything reaches you." },
  { n: "iv.", h: "Seamless", p: "Three specialisms, one experience, so your life moves without friction." },
];
export default function Why() {
  return (
    <section className="why">
      <div className="wrap">
        <p className="eyebrow reveal">Why the Group</p>
        <h2 className="reveal">A single standard, kept in four <em>quiet promises.</em></h2>
        <div className="pillars">
          {PILLARS.map((p) => (
            <div className="pillar reveal" key={p.n}><div className="n">{p.n}</div><h4>{p.h}</h4><p>{p.p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";

const HOUSES = ["Mobility", "Residence", "Concierge", "Capital"];

// Faithful conversion of the homepage hero, including the brand switcher
// (originally driven by inline JS, now React state).
export default function Hero() {
  const [active, setActive] = useState(0);
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" id="heroBg" />
      <svg className="routes" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="#c9a45c" strokeWidth="1" strokeOpacity=".35">
          <path d="M-50 620 C 250 560, 400 700, 700 560 S 1100 480, 1300 560" />
          <path d="M-50 680 C 300 640, 500 760, 800 620 S 1150 560, 1300 640" />
          <path d="M100 800 C 180 600, 120 420, 320 300 S 560 120, 620 -40" />
        </g>
        <g fill="#e7c987">
          <circle cx="700" cy="560" r="3" /><circle cx="320" cy="300" r="3" /><circle cx="800" cy="620" r="3" />
        </g>
      </svg>
      <div className="wrap">
        <p className="eyebrow hero-eyebrow">A Luxury Lifestyle &amp; Concierge House</p>
        <h1>Four houses.<br />One <span className="swap" id="swap">standard</span>.</h1>
        <p className="lead" id="heroLead">Elite mobility, luxury living and premium concierge, held to a single, uncompromising standard of service. One relationship for the way you move, live and arrive.</p>
        <div className="hero-actions">
          <a href="/#houses" className="btn btn-gold">Enter the ecosystem <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8h10M9 4l4 4-4 4" /></svg></a>
          <a href="/#contact" className="btn btn-ghost">Speak with an advisor</a>
        </div>
        <div className="switch" id="switch" role="tablist" aria-label="Brand houses">
          {HOUSES.map((h, i) => (
            <button key={h} className="chip" role="tab" aria-selected={active === i} data-i={i} onClick={() => setActive(i)}>{h}</button>
          ))}
        </div>
      </div>
      <div className="scrollcue"><span>Scroll</span><span className="bar" /></div>
    </section>
  );
}

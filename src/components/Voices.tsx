import { useEffect, useState } from "react";

const VOICES = [
  { q: "One call handled the car, the apartment and the move. I have never felt more looked after.", cite: "Adeola O.", role: "Private Client · Lagos" },
  { q: "Discreet, precise, and genuinely seamless. The Group simply made the friction disappear.", cite: "Mr. & Mrs. Bassey", role: "Concierge · Abuja → London" },
  { q: "They sourced a car I had chased for two years, authenticated and at my door in a week.", cite: "K. Mensah", role: "Mobility · Accra" },
];

export default function Voices() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % VOICES.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="voices wrap">
      <p className="eyebrow reveal" style={{ textAlign: "center", marginBottom: 34 }}>In their words</p>
      <div style={{ overflow: "hidden" }}>
        <div className="voices-track" id="vTrack" style={{ transform: `translateX(-${i * 100}%)` }}>
          {VOICES.map((v) => (
            <div className="voice" key={v.cite}>
              <div className="stars">★★★★★</div>
              <blockquote>“{v.q}”</blockquote>
              <div className="cite">{v.cite}<span>{v.role}</span></div>
            </div>
          ))}
        </div>
      </div>
      <div className="dots" id="vDots">
        {VOICES.map((_, d) => (
          <button key={d} aria-label={`Testimonial ${d + 1}`} className={d === i ? "on" : ""} onClick={() => setI(d)} />
        ))}
      </div>
    </section>
  );
}

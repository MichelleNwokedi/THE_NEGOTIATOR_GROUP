import { useEffect, useRef, useState } from "react";

const STATS = [
  { to: 3, suffix: "", k: "Premium Houses" },
  { to: 15, suffix: "+", k: "Specialist Services" },
  { to: 24, suffix: "h", k: "Response Promise" },
  { to: 100, suffix: "%", k: "Client Confidentiality" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const start = performance.now();
        const dur = 1400;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.round(p * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <div className="v" ref={ref}>{n}{suffix}</div>;
}

export default function Stats() {
  return (
    <section className="stats wrap">
      <div className="stats-grid">
        {STATS.map((s) => (
          <div className="stat reveal" key={s.k}><Counter to={s.to} suffix={s.suffix} /><div className="k">{s.k}</div></div>
        ))}
      </div>
    </section>
  );
}

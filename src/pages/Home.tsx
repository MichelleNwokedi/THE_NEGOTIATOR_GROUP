import Hero from "../components/Hero";
import Houses from "../components/Houses";
import Services from "../components/Services";
import Why from "../components/Why";
import Stats from "../components/Stats";
import Voices from "../components/Voices";
import Contact from "../components/Contact";
import { useReveal } from "../hooks/useReveal";

// Homepage front door. Fully converted: hero (brand switcher), houses, signature
// services, why, animated stats, testimonial carousel, and the lead form, all with
// reveal-on-scroll. The deep Mobility / Financing / Capital interactive widgets are
// the remaining homepage work (see CONVERSION-STATUS.md).
export default function Home() {
  useReveal();
  return (
    <main>
      <Hero />
      <section className="intro wrap reveal" aria-label="Introduction">
        <p className="eyebrow">The Negotiator Group</p>
        <h2>One relationship for the way you move, live, and arrive.</h2>
      </section>
      <Houses />
      <Services />
      <Why />
      <Stats />
      <Voices />
      <Contact />
    </main>
  );
}

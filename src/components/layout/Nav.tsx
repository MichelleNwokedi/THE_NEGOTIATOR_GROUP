import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav" id="nav">
      <div className="wrap">
        <Logo />
        <nav className={"nav-links" + (open ? " open" : "")} id="navLinks">
          <a href="/#mobility" onClick={() => setOpen(false)}>Mobility</a>
          <a href="/#residence" onClick={() => setOpen(false)}>Residence</a>
          <a href="/#concierge" onClick={() => setOpen(false)}>Concierge</a>
          <a href="/#ni-capital" onClick={() => setOpen(false)}>Capital</a>
          <a href="/#about" onClick={() => setOpen(false)}>The Group</a>
          <Link className="link" to="/blog">Journal</Link>
          <Link className="link" to="/careers">Careers</Link>
          <Link className="link" to="/events">Events</Link>
          <Link to="/guide">Guide</Link>
          <a href="/#contact" className="nav-cta" onClick={() => setOpen(false)}>Enquire</a>
        </nav>
        <button className="burger" id="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h20M3 18h20" /></svg>
        </button>
      </div>
    </header>
  );
}

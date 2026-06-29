import Logo from "./Logo";

export default function Footer() {
  const yr = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Logo />
            <p>One house for elite mobility, luxury living, premium concierge and private capital. Four houses, a single standard.</p>
          </div>
          <div className="foot-col"><h5>Mobility</h5><a href="/#mobility">Car Sales</a><a href="/#mobility">Car Rental</a><a href="/#mobility">Chauffeur</a><a href="/#mobility">Private Jet</a></div>
          <div className="foot-col"><h5>Residence</h5><a href="/#residence">Property Sales</a><a href="/#residence">Shortlets</a><a href="/#residence">Management</a><a href="/#residence">Interiors</a></div>
          <div className="foot-col"><h5>Concierge</h5><a href="/concierge-relocation">Relocation</a><a href="/concierge">Cleaning</a><a href="/concierge">Staffing</a><a href="/concierge">Logistics</a></div>
          <div className="foot-col"><h5>Capital</h5><a href="/#ni-capital">Asset Financing</a><a href="/#ni-capital">Vehicle Financing</a><a href="/#ni-capital">Mortgage</a><a href="/#ni-capital">Advisory</a></div>
        </div>
        <div className="foot-base">
          <span>© {yr} The Negotiator Group. All rights reserved.</span>
          <span style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="/privacy" style={{ color: "var(--gray)" }}>Privacy Policy</a>
            <a href="/terms" style={{ color: "var(--gray)" }}>Terms &amp; Conditions</a>
          </span>
          <span>Mobility · Residence · Concierge · Capital</span>
        </div>
      </div>
    </footer>
  );
}

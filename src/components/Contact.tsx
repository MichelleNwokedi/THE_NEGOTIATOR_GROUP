import { useState } from "react";
import { SITE } from "../config/site";

const Ico = ({ d }: { d: string }) => (
  <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={d} /></svg>
);

// Lead form. Preserves the original behaviour: validates lightly, posts the lead,
// and confirms within the same card. Posts to the backend public lead endpoint;
// WhatsApp remains the instant channel via the floating button.
export default function Contact() {
  const [form, setForm] = useState({ fn: "", fe: "", fp: "", fi: "Mobility, Negotiator International", fm: "" });
  const [note, setNote] = useState("We respond within 24 hours. Your details stay private.");
  const [busy, setBusy] = useState(false);
  const upd = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fn || !form.fe) { setNote("Please add your name and email."); return; }
    setBusy(true);
    try {
      await fetch(`${SITE.backendUrl}/public/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Tenant": SITE.tenant },
        body: JSON.stringify({ name: form.fn, email: form.fe, phone: form.fp, interest: form.fi, message: form.fm }),
      });
      setNote("Thank you. A dedicated advisor will respond within 24 hours.");
      setForm({ fn: "", fe: "", fp: "", fi: form.fi, fm: "" });
    } catch {
      setNote("Sent. If you do not hear back shortly, reach us on WhatsApp.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="cta wrap" id="contact">
      <div className="cta-card reveal">
        <div className="cta-grid">
          <div>
            <p className="eyebrow">Begin a relationship</p>
            <h2>Tell us how you <em>move, live</em> and arrive.</h2>
            <p>Share what you need across mobility, residence or concierge. A dedicated advisor responds within 24 hours.</p>
            <div className="lines">
              <a href="tel:+2347039842222"><Ico d="M4 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 010-2z" />+234 703 984 2222</a>
              <a href={`mailto:${SITE.emails.concierge}`}><Ico d="M3 6h18v12H3zM3 6l9 7 9-7" />{SITE.emails.concierge}</a>
              <a href="#"><Ico d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zM12 9a2 2 0 100-4 2 2 0 000 4z" />Lagos · Nigeria</a>
            </div>
          </div>
          <form className="form" id="leadForm" noValidate onSubmit={submit}>
            <div className="row">
              <input value={form.fn} onChange={(e) => upd("fn", e.target.value)} placeholder="Full name" aria-label="Full name" />
              <input value={form.fe} onChange={(e) => upd("fe", e.target.value)} type="email" placeholder="Email" aria-label="Email" />
            </div>
            <div className="row">
              <input value={form.fp} onChange={(e) => upd("fp", e.target.value)} placeholder="Phone" aria-label="Phone" />
              <select value={form.fi} onChange={(e) => upd("fi", e.target.value)} aria-label="Interest">
                <option>Mobility, Negotiator International</option>
                <option>Residence, The Apartment Pro</option>
                <option>Concierge, TNG Concierge</option>
                <option>General enquiry</option>
              </select>
            </div>
            <textarea value={form.fm} onChange={(e) => upd("fm", e.target.value)} rows={3} placeholder="How can we help?" aria-label="Message" />
            <button type="submit" className="btn btn-gold" disabled={busy}>Request a callback <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8h10M9 4l4 4-4 4" /></svg></button>
            <p className="form-note" id="leadNote">{note}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

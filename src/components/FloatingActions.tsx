import { useState } from "react";
import { SITE } from "../config/site";

const WA = `https://wa.me/${SITE.whatsapp}?text=Hello%2C%20I'd%20like%20to%20make%20an%20enquiry.`;

// Floating concierge chat toggle + WhatsApp button, ported from the original.
export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  return (
    <div className="float">
      <div className="chat-panel" id="chatPanel" role="dialog" aria-label="Concierge chat" style={{ display: open ? "flex" : "none" }}>
        <div className="chat-head">
          <div><div className="t">Concierge</div><div className="s">Typically replies in minutes</div></div>
          <button id="chatClose" aria-label="Close chat" onClick={() => setOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l10 10M15 5L5 15" /></svg>
          </button>
        </div>
        <div className="chat-body"><div className="msg">Welcome to The Negotiator Group. How may we assist you today, mobility, residence or concierge?</div></div>
        <div className="chat-foot">
          <a href={WA} target="_blank" rel="noopener">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.5A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-2.9.9.9-2.8-.2-.3A8 8 0 1112 20z" /></svg>Continue on WhatsApp
          </a>
        </div>
      </div>
      <button className="fab ch" id="chatToggle" aria-label="Open concierge chat" onClick={() => setOpen((v) => !v)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M21 12a8 8 0 01-11.6 7.1L4 21l1.9-5.4A8 8 0 1121 12z" /></svg>
      </button>
      <a className="fab wa" href={WA} target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.5A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-2.9.9.9-2.8-.2-.3A8 8 0 1112 20z" /></svg>
      </a>
    </div>
  );
}

export default function Logo() {
  return (
    <a href="#top" className="logo">
      <svg width="30" height="30" viewBox="-100 -100 200 200" aria-hidden="true" style={{ flex: "none", overflow: "visible" }}>
        <circle r="92" fill="none" stroke="#c9a45c" strokeWidth="6" />
        <path d="M0,-78 L18,-18 L0,0 L-18,-18Z" fill="#e9cd8f" />
        <path d="M78,0 L18,18 L0,0 L18,-18Z" fill="#c9a45c" />
        <path d="M0,78 L-18,18 L0,0 L18,18Z" fill="#e9cd8f" />
        <path d="M-78,0 L-18,-18 L0,0 L-18,18Z" fill="#c9a45c" />
        <circle r="7" fill="#0b0b0c" stroke="#c9a45c" strokeWidth="4" />
      </svg>
      {/* <span className=""> */}
        The Negotiator <b>Group</b>
      {/* </span> */}
    </a>
  );
}

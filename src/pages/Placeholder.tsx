// Routed page awaiting conversion from the original HTML. Keeps navigation and
// the build intact while pages are ported one by one (see CONVERSION-STATUS.md).
export default function Placeholder({ title }: { title: string }) {
  return (
    <main className="wrap" style={{ padding: "160px 0 120px", minHeight: "60vh" }}>
      <p className="eyebrow">The Negotiator Group</p>
      <h1 style={{ marginBottom: 16 }}>{title}</h1>
      <p className="lead">This page is being converted from the original site into React. The design system, navigation and homepage are already live.</p>
    </main>
  );
}

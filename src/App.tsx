import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Placeholder from "./pages/Placeholder";

// Every public route. Home is fully converted; the others are routed and
// will be converted page by page (see CONVERSION-STATUS.md).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/concierge" element={<Placeholder title="Concierge" />} />
        <Route path="/concierge-relocation" element={<Placeholder title="Relocation" />} />
        <Route path="/blog" element={<Placeholder title="Journal" />} />
        <Route path="/events" element={<Placeholder title="Events" />} />
        <Route path="/careers" element={<Placeholder title="Careers" />} />
        <Route path="/guide" element={<Placeholder title="The Guide" />} />
        <Route path="/privacy" element={<Placeholder title="Privacy Policy" />} />
        <Route path="/terms" element={<Placeholder title="Terms & Conditions" />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}

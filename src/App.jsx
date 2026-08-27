import { Routes, Route, Link } from "react-router-dom";
import StyleGuide from "./pages/StyleGuide.jsx";

function Home() {
  return (
    <div style={{ maxWidth: "46rem", margin: "0 auto", padding: "4.5rem 1.5rem" }}>
      <p
        style={{
          fontFamily: "var(--font-text)",
          fontWeight: 500,
          fontSize: "var(--text-label)",
          letterSpacing: "var(--tracking-label)",
          textTransform: "uppercase",
          color: "var(--color-slate)",
        }}
      >
        Sakina
      </p>
      <h1 style={{ marginTop: "1rem" }}>An archive in progress</h1>
      <p style={{ marginTop: "1.25rem", maxWidth: "var(--measure)", color: "var(--color-ink-soft)" }}>
        The pages are not built yet. The design foundation is in place — see the{" "}
        <Link to="/style">style tile</Link>.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/style" element={<StyleGuide />} />
    </Routes>
  );
}

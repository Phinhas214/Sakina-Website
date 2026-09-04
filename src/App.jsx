import { Routes, Route, Link } from "react-router-dom";
import StyleGuide from "./pages/StyleGuide.jsx";
import Navbar from "./components/Navbar.jsx";

function Home() {
  return (
    <Navbar />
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

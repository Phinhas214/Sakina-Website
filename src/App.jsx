import { Routes, Route } from "react-router-dom";
import StyleGuide from "./pages/StyleGuide.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <>
        <Navbar />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/style" element={<StyleGuide />} />
        </Routes>
    </>
  );
}

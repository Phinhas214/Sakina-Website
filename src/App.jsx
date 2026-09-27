import { Routes, Route } from "react-router-dom";
import StyleGuide from "./pages/StyleGuide.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import SouthAfricanStories from "./pages/SouthAfricanStories.jsx";
import AmericanStories from "./pages/AmericanStories.jsx";
import HistoricalTimeline from "./pages/HistoricalTimeline.jsx";
import Glossary from "./pages/Glossary.jsx";

export default function App() {
  return (
    <>
        <Navbar />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/south-african-stories" element={<SouthAfricanStories />} />
            <Route path="/american-stories" element={<AmericanStories />} />
            <Route path="/timeline" element={<HistoricalTimeline />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/style" element={<StyleGuide />} />
        </Routes>
    </>
  );
}

import { Routes, Route } from "react-router-dom";
import StyleGuide from "./pages/StyleGuide.jsx";
import Navbar from "./components/Navbar.jsx";
import PageFrame from "./components/PageFrame.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import SouthAfricanStories from "./pages/SouthAfricanStories.jsx";
import AmericanStories from "./pages/AmericanStories.jsx";
import HistoricalTimeline from "./pages/HistoricalTimeline.jsx";
import Resources from "./pages/Resources.jsx";

export default function App() {
  return (
    <div className="app">
        <Navbar />
        <PageFrame>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/south-african-stories" element={<SouthAfricanStories />} />
                <Route path="/american-stories" element={<AmericanStories />} />
                <Route path="/timeline" element={<HistoricalTimeline />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/style" element={<StyleGuide />} />
            </Routes>
        </PageFrame>
    </div>
  );
}

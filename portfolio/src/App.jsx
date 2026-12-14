import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { lazy, Suspense, useState } from "react";
import { FaGamepad } from "react-icons/fa";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SpaceBackground from "./components/SpaceBackground";
import CursorPicker from "./components/CursorPicker";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import Certifications from "./pages/Certifications";
import Education from "./pages/Education";
import Social from "./pages/Social";
const SpaceGame = lazy(() => import("./components/SpaceGame"));

import useTracking from "./Tracking";
const VisitorDashboard = lazy(() => import("./pages/VisitorDashboard"));

function App() {
  useTracking();
  const [gameLoaded, setGameLoaded] = useState(false);

  return (
    <Router>
      <SpaceBackground />
      <Navbar />
      <CursorPicker />

      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/social" element={<Social />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/education" element={<Education />} />
          <Route path="/visitor" element={<Suspense fallback={null}><VisitorDashboard /></Suspense>} />
        </Routes>
      </AnimatePresence>

      {gameLoaded ? (
        <Suspense fallback={null}><SpaceGame autoOpen /></Suspense>
      ) : (
        <button onClick={() => setGameLoaded(true)} className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-2xl" aria-label="Launch Mini Space Game">
          <FaGamepad /> Space Arcade
        </button>
      )}
      <Footer />
    </Router>
  );
}

export default App;

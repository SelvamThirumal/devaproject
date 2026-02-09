import React, { useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActionButtons from './components/FloatingActionButtons';

// Pages
import Home from './pages/Home';
import Astrology from './pages/Astrology';
import Rituals from './pages/Rituals';
import Events from './pages/Events';
import Rentals from './pages/Rentals';
import About from './pages/About';
import Contact from './pages/Contact';
import Payments from './components/Payments';
import Legal from './pages/Legal';


// ---------- Scroll To Top ----------
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};


function App() {
  return (
    <Router>
      <ScrollToTop />

      {/* ⭐ MAIN LAYOUT WRAPPER */}
      <div className="min-h-screen flex flex-col selection:bg-orange-500 selection:text-white">

        {/* NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="flex-grow flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/astrology" element={<Astrology />} />
            <Route path="/rituals" element={<Rituals />} />
            <Route path="/events" element={<Events />} />
            <Route path="/rentals" element={<Rentals />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/payments" element={<Payments />} />

            {/* Legal */}
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/terms" element={<Legal />} />
            <Route path="/refund" element={<Legal />} />
            <Route path="/disclaimer" element={<Legal />} />
          </Routes>
        </main>

        {/* Floating Buttons */}
        <FloatingActionButtons />

        {/* FOOTER */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;

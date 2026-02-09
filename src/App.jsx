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

// Legal Pages
import Legal from './pages/Legal';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import Refund from './pages/Refund';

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

            {/* Legal Pages */}
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/refund" element={<Refund />} />
            
            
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
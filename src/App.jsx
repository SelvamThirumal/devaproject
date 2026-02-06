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

// --- Scroll To Top Engine ---
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    // Hash (#privacy madhiri) illana mattum top-ku kootitu ponom
    // Instant behavior use panna page jump theriyadhu
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <Router>
      {/* Page url maaruna udane scroll panna idhu dhaan kaaranam */}
      <ScrollToTop />

      <div className="flex flex-col min-h-screen relative selection:bg-orange-500 selection:text-white">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/astrology" element={<Astrology />} />
            <Route path="/rituals" element={<Rituals />} />
            <Route path="/events" element={<Events />} />
            <Route path="/rentals" element={<Rentals />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/payments" element={<Payments />} />
            
            {/* Legal routes */}
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/terms" element={<Legal />} />
            <Route path="/refund" element={<Legal />} />
            <Route path="/disclaimer" element={<Legal />} />
          </Routes>
        </main>

        {/* WhatsApp, Insta Buttons Right Side-la Sticky-ah irukkum */}
        <FloatingActionButtons /> 

        <Footer />
      </div>
    </Router>
  );
}

export default App;
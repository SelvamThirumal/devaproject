import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

export default function Navbar() {

  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Scroll top
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeStyle =
    "text-orange-600 border-b-2 border-orange-600 pb-1 scale-105 transition-all duration-300";

  const normalStyle =
    "text-slate-700 hover:text-orange-600 transition-colors";

  // ⭐ Legal removed from dropdown
  const serviceLinks = [
    { name: "Astrology", path: "/astrology" },
    { name: "Rituals", path: "/rituals" },
    { name: "Events", path: "/events" },
    { name: "Rentals", path: "/rentals" },
  ];

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/95 backdrop-blur-xl border-b border-orange-100 py-5 shadow-md">

      <div className="max-w-[1400px] mx-auto flex justify-between items-center px-10">

        {/* LOGO */}
        <Link to="/" onClick={scrollTop} className="flex items-center gap-5 group">

          <img
            src={logo}
            alt="DaivaSankalpam"
            className="h-16 w-16 md:h-20 md:w-20 object-cover rounded-2xl border-2 border-orange-100 shadow-lg group-hover:scale-105 transition-transform duration-300"
          />

          <div className="flex flex-col">
            <span className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter leading-none">
              DAIVA <span className="text-orange-600">SANKALPAM</span>
            </span>

            <span className="text-[10px] font-bold text-slate-400 tracking-[0.3em] uppercase mt-1">
              Vedic & Events
            </span>
          </div>

        </Link>

        {/* NAV LINKS */}
        <div className="hidden lg:flex space-x-10 text-[13px] font-black uppercase tracking-widest items-center">

          {/* HOME */}
          <NavLink to="/" onClick={scrollTop}
            className={({ isActive }) => isActive ? activeStyle : normalStyle}>
            Home
          </NavLink>

          {/* SERVICES DROPDOWN */}
          <div
            className="relative group cursor-pointer py-2"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >

            <div className={`flex items-center gap-2 transition-all ${dropdownOpen ? 'text-orange-600 scale-105' : 'text-slate-700'}`}>
              SERVICES
              <svg xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {dropdownOpen && (
              <div className="absolute left-0 mt-3 w-56 bg-white border border-orange-50 shadow-2xl rounded-3xl overflow-hidden py-3 z-[110]">

                {serviceLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => {
                      scrollTop();
                      setDropdownOpen(false);
                    }}
                    className="block px-8 py-4 text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors font-bold text-[12px]"
                  >
                    {link.name}
                  </NavLink>
                ))}

              </div>
            )}

          </div>

          {/* LEGAL — Separate */}
          <NavLink to="/legal" onClick={scrollTop}
            className={({ isActive }) => isActive ? activeStyle : normalStyle}>
            Legal
          </NavLink>

          {/* ABOUT */}
          <NavLink to="/about" onClick={scrollTop}
            className={({ isActive }) => isActive ? activeStyle : normalStyle}>
            About
          </NavLink>

          {/* PAYMENTS */}
          <NavLink to="/payments" onClick={scrollTop}
            className={({ isActive }) => isActive ? activeStyle : normalStyle}>
            Payments
          </NavLink>

          {/* CONTACT BUTTON */}
          <Link to="/contact" onClick={scrollTop}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-xl uppercase text-[12px] ml-6 active:scale-95">
            Contact
          </Link>

        </div>

      </div>
    </nav>
  );
}

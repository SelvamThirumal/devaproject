import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const activeStyle = "text-orange-600 border-b-2 border-orange-600 pb-1 scale-105 transition-all duration-300";
  const normalStyle = "text-slate-700 hover:text-orange-600 transition-colors";

  const serviceLinks = [
    { name: "Astrology", path: "/astrology" },
    { name: "Events", path: "/events" },
    { name: "Rentals", path: "/rentals" },
  ];

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Legal", path: "/legal" },
    { name: "Payments", path: "/payments" },
     
  ];

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/95 backdrop-blur-xl border-b border-orange-100 py-4 md:py-5 shadow-md">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center px-4 md:px-6 lg:px-10">
        
        {/* LOGO */}
        <Link to="/" onClick={scrollTop} className="flex items-center gap-3 md:gap-5 group">
          <img
            src={logo}
            alt="DaivaSankalpam"
            className="h-14 w-14 md:h-16 md:w-16 lg:h-20 lg:w-20 object-cover rounded-2xl border-2 border-orange-100 shadow-lg group-hover:scale-105 transition-transform duration-300"
          />
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl lg:text-3xl font-black text-slate-900 tracking-tighter leading-none">
              DAIVA <span className="text-orange-600">SANKALPAM</span>
            </span>
            <span className="text-[8px] md:text-[10px] font-bold text-slate-400 tracking-[0.3em] uppercase mt-0.5">
              Vedic & Events
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden lg:flex space-x-10 text-[13px] font-black uppercase tracking-widest items-center">
          
          {/* HOME */}
          <NavLink to="/" onClick={scrollTop}
            className={({ isActive }) => isActive ? activeStyle : normalStyle}>
            Home
          </NavLink>

          {/* SERVICES DROPDOWN - DESKTOP */}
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

          {/* OTHER LINKS */}
          {navLinks.slice(1).map((link) => (
            <NavLink key={link.path} to={link.path} onClick={scrollTop}
              className={({ isActive }) => isActive ? activeStyle : normalStyle}>
              {link.name}
            </NavLink>
          ))}

          {/* CONTACT BUTTON */}
          <Link to="/contact" onClick={scrollTop}
            className="bg-slate-900 text-white px-6 py-3 md:px-8 md:py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-xl uppercase text-[12px] ml-4 md:ml-6 active:scale-95">
            Contact
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-orange-50 transition-colors"
          aria-label="Menu"
        >
          {mobileMenuOpen ? (
            <svg className="h-7 w-7 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-7 w-7 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[76px] md:top-[84px] z-[90] bg-white/95 backdrop-blur-xl border-t border-orange-100 overflow-y-auto animate-slideDown">
          <div className="px-4 py-6 space-y-2">
            {/* REGULAR LINKS */}
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={scrollTop}
                className={({ isActive }) => 
                  isActive 
                    ? 'block px-6 py-4 text-orange-600 bg-orange-50 rounded-2xl font-bold text-base'
                    : 'block px-6 py-4 text-slate-700 hover:text-orange-600 hover:bg-orange-50 rounded-2xl font-bold text-base transition-colors'
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* SERVICES SECTION - MOBILE */}
            <div className="px-6 py-4">
              {/* SERVICES HEADER - Clickable */}
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex items-center justify-between w-full text-slate-700 hover:text-orange-600 font-bold text-base py-2"
              >
                <span>SERVICES</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-5 w-5 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* SERVICES DROPDOWN CONTENT */}
              {mobileServicesOpen && (
                <div className="mt-3 space-y-2 pl-4 border-l-2 border-orange-200">
                  {serviceLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={scrollTop}
                      className={({ isActive }) => 
                        isActive 
                          ? 'block px-4 py-3 text-orange-600 bg-orange-50 rounded-xl font-medium text-sm'
                          : 'block px-4 py-3 text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl font-medium text-sm transition-colors'
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {/* MOBILE CONTACT BUTTON */}
            <div className="px-4 pt-6 pb-4 border-t border-orange-100">
              <Link
                to="/contact"
                onClick={scrollTop}
                className="block w-full bg-slate-900 text-white text-center px-6 py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-xl uppercase font-bold text-sm active:scale-95"
              >
                Contact Us
              </Link>
            </div>

            {/* MOBILE FOOTER INFO */}
            <div className="px-4 py-6 mt-4 bg-slate-50 rounded-2xl">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest text-center">
                DAIVA SANKALPAM
              </p>
              <p className="text-[10px] text-slate-400 text-center mt-1">
                A Brand of Byte Bridge Enterprises
              </p>
              <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
                GSTIN: 29ABFFB957M1ZN
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add CSS animation for mobile menu */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </nav>
  );
}
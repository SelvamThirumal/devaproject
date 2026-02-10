import { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

export default function Navbar() {

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef(null);
  const dropdownButtonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !dropdownButtonRef.current?.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

  const activeStyle =
    "text-orange-600 border-b-2 border-orange-600 pb-1 scale-105 transition-all duration-300";

  const normalStyle =
    "text-slate-700 hover:text-orange-600 transition-colors";

  const serviceLinks = [
    { name: "Astrology", path: "/astrology" },
    { name: "Events", path: "/events" },
    { name: "Rentals", path: "/rentals" },
  ];

  // ⭐ CONTACT BUTTON ADD PANNA PLACE
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Legal", path: "/legal" },
    { name: "Payments", path: "/payments" },
    { name: "Contact", path: "/contact" },   // ✅ NEW
  ];

  return (
    <nav className="fixed top-0 w-full z-[5000] bg-white/95 backdrop-blur-xl border-b border-orange-100 py-4 md:py-5 shadow-md">

      {/* HEADER */}
      <div className="max-w-[1400px] mx-auto flex justify-between items-center px-4 md:px-6 lg:px-10">

        {/* LOGO */}
        <Link to="/" onClick={scrollTop} className="flex items-center gap-3 md:gap-5">
          <img
            src={logo}
            alt="logo"
            className="h-14 w-14 md:h-16 md:w-16 rounded-2xl border shadow-lg"
          />
          <span className="text-xl md:text-2xl font-black">
            DAIVA <span className="text-orange-600">SANKALPAM</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex space-x-10 text-[13px] font-black uppercase tracking-widest items-center">

          <NavLink to="/" onClick={scrollTop}
            className={({ isActive }) => isActive ? activeStyle : normalStyle}>
            Home
          </NavLink>

          {/* DROPDOWN */}
          <div className="relative" ref={dropdownRef}>
            <div
              ref={dropdownButtonRef}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="cursor-pointer py-2 flex items-center gap-1 hover:text-orange-600"
            >
              SERVICES ▼
            </div>

            {dropdownOpen && (
              <div className="
                absolute mt-3 w-60
                bg-white/90 backdrop-blur-lg
                shadow-2xl rounded-2xl border
                overflow-hidden
                animate-fade
                z-[6000]
              ">
                {serviceLinks.map(link => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={scrollTop}
                    className="block px-6 py-4 font-semibold hover:bg-orange-50 hover:text-orange-600 transition-all"
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {navLinks.slice(1).map(link => (
            <NavLink key={link.path} to={link.path} onClick={scrollTop}
              className={({ isActive }) => isActive ? activeStyle : normalStyle}>
              {link.name}
            </NavLink>
          ))}

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-3xl"
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-full bg-white shadow-xl border-t z-[5000] animate-slideDown">

          {/* CLOSE BUTTON */}
          <div className="flex justify-end px-4 pt-3">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-bold text-slate-600 hover:text-red-500"
            >
              ✕
            </button>
          </div>

          <div className="px-4 pb-6 space-y-2">

            {navLinks.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={scrollTop}
                className="block px-6 py-4 text-slate-700 hover:bg-orange-50 rounded-xl font-bold"
              >
                {link.name}
              </NavLink>
            ))}

            {/* SERVICES ACCORDION */}
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full text-left px-6 py-4 font-bold bg-orange-50 rounded-xl"
            >
              SERVICES
            </button>

            {mobileServicesOpen && serviceLinks.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={scrollTop}
                className="block pl-10 py-3 text-sm hover:text-orange-600"
              >
                {link.name}
              </NavLink>
            ))}

          </div>
        </div>
      )}

      {/* animations */}
      <style>{`
        @keyframes slideDown {
          from { opacity:0; transform:translateY(-10px); }
          to { opacity:1; transform:translateY(0); }
        }
        .animate-slideDown {
          animation: slideDown 0.25s ease-out;
        }

        @keyframes fade {
          from {opacity:0; transform:translateY(10px);}
          to {opacity:1;}
        }
        .animate-fade {
          animation: fade 0.2s ease;
        }
      `}</style>

    </nav>
  );
}

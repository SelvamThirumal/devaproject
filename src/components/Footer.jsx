import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import logo from '../assets/logo.jpeg';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  // ⭐ UNIVERSAL SCROLL TOP FUNCTION
  const goTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
    // Backup scroll reset
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  // ⭐ FOOTER LINK CLICK HANDLER
  const handleFooterLinkClick = (path) => {
    // First scroll to top of current page
    goTop();
    
    // Navigate to new page after short delay
    setTimeout(() => {
      if (location.pathname !== path) {
        navigate(path);
        // Force scroll to top after navigation
        setTimeout(() => {
          window.scrollTo(0, 0);
        }, 100);
      }
    }, 200);
  };

  // ⭐ EXTERNAL LINK HANDLER (SOCIAL MEDIA)
  const handleExternalLink = (e, url) => {
    e.preventDefault();
    goTop();
    setTimeout(() => window.open(url, "_blank"), 150);
  };

  // ⭐ CONTACT INFO CLICK HANDLER
  const handleContactClick = () => {
    goTop();
  };

  return (
    <footer className="relative z-50 bg-slate-950 text-white pt-6 pb-6 px-6 border-t border-orange-500/30">
      
      <div className="max-w-7xl mx-auto">
        
        {/* MAIN GRID SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* COLUMN 1: BRAND INFO */}
          <div className="space-y-4">
            <div className="flex flex-col gap-3">
              <img 
                src={logo} 
                alt="Logo" 
                className="h-20 w-20 rounded-2xl object-cover border-2 border-orange-500/20 shadow-lg shadow-orange-500/10" 
              />
              <div>
                <span className="text-3xl font-black tracking-tighter block leading-none">
                  DAIVA <span className="text-orange-500">SANKALPAM</span>
                </span>
                <p className="text-slate-500 text-sm font-bold uppercase tracking-[0.2em] mt-1">
                  Vedic & Events
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-base leading-relaxed max-w-sm">
              Bridging Vedic spiritual traditions with modern professional excellence. 
              Managed by Byte Bridge Enterprises.
            </p>
            
            {/* SOCIAL MEDIA ICONS */}
            <div className="flex space-x-3">
              {[
                { Icon: Instagram, link: "https://instagram.com" },
                { Icon: Facebook, link: "https://facebook.com" },
                { Icon: Youtube, link: "https://youtube.com" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.link}
                  onClick={(e) => handleExternalLink(e, social.link)}
                  className="bg-white/5 p-2.5 rounded-lg hover:bg-orange-600 transition-all hover:scale-105"
                >
                  <social.Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div>
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-base text-slate-400 font-medium">
              {[
                { path: "/", label: "Home" },
                { path: "/rentals", label: "Rentals" },
                { path: "/events", label: "Events" },
                { path: "/payments", label: "Payments" },
                { path: "/about", label: "About" },
                { path: "/contact", label: "Contact" }
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleFooterLinkClick(link.path)}
                    className="hover:text-orange-400 transition-colors text-left w-full hover:scale-105 transform transition-transform duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES */}
          <div>
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-4">
              Services
            </h4>
            <ul className="space-y-1.5 text-base text-slate-400">
              {[
                { path: "/astrology", label: "Astrology" },
                { path: "/events", label: "Wedding Planning" },
                { path: "/rentals", label: "Camera Rentals" }
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleFooterLinkClick(link.path)}
                    className="hover:text-orange-400 transition-colors text-left w-full hover:scale-105 transform transition-transform duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: CONTACT INFO + MAP */}
          <div className="space-y-4">
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-3">
              Contact Info
            </h4>

            <ul className="space-y-2.5 text-base text-slate-400">
              <li 
                className="flex gap-2.5 items-start hover:text-orange-400 transition-colors cursor-pointer"
                onClick={handleContactClick}
              >
                <MapPin className="text-orange-500 flex-shrink-0 mt-1" size={18}/>
                <span>
                  Operated by Byte Bridge Enterprises,<br/>
                  8, Navilunagar Main Road, Andrahalli,<br/>
                  Bangalore-560091
                </span>
              </li>

              <li 
                className="flex gap-2.5 items-center hover:text-orange-400 transition-colors cursor-pointer"
                onClick={handleContactClick}
              >
                <Phone className="text-orange-500 flex-shrink-0" size={18}/> 
                <span>+91 70227 38588</span>
              </li>

              <li 
                className="flex gap-2.5 items-center hover:text-orange-400 transition-colors cursor-pointer"
                onClick={handleContactClick}
              >
                <Mail className="text-orange-500 flex-shrink-0" size={18}/> 
                <span>anjankumarbytebridge@gmail.com</span>
              </li>

              <li 
                className="flex gap-2.5 items-center hover:text-orange-400 transition-colors cursor-pointer"
                onClick={handleContactClick}
              >
                <MapPin className="text-orange-500 flex-shrink-0" size={18}/> 
                <span>Bangalore, Karnataka, India</span>
              </li>
            </ul>

            {/* GOOGLE MAPS */}
            <div 
              className="w-full h-40 rounded-xl overflow-hidden border border-white/10 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer"
              onClick={handleContactClick}
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9!2d77.5!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Google Maps"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
          
        {/* BOTTOM SECTION */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">

          {/* GSTIN & POLICY LINKS */}
          <div className="bg-white/5 px-5 py-3 rounded-xl border border-white/10 flex items-center gap-5">
            <div 
              className="cursor-pointer hover:scale-105 transition-transform duration-200"
              onClick={goTop}
            >
              <p className="text-[11px] text-slate-500 font-black uppercase tracking-widest">Registered GSTIN</p>
              <p className="text-base font-black text-white">29ABFFB957M1ZN</p>
            </div>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex gap-3 text-sm font-black text-slate-500 uppercase tracking-widest">
              {[
                { path: "/privacy-policy", label: "Privacy" },
                { path: "/terms", label: "Terms" },
                { path: "/refund", label: "Refund" }
              ].map((link) => (
                <button
                  key={link.path}
                  onClick={() => handleFooterLinkClick(link.path)}
                  className="hover:text-orange-400 transition-all hover:scale-105 transform transition-transform duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* BACK TO TOP BUTTON */}
          <button
            onClick={goTop}
            className="bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl hover:shadow-orange-500/30"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </button>

          {/* COPYRIGHT */}
          <div 
            className="text-center md:text-right cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={goTop}
          >
            <p className="text-xs font-bold text-slate-600 uppercase tracking-[0.2em]">
              © 2026 DAIVA SANKALPAM
            </p>
            <p className="text-sm font-black text-slate-400 uppercase tracking-tighter mt-1">
              A Brand of <span className="text-orange-500">Byte Bridge Enterprises</span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
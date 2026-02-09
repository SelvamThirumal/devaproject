import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import logo from '../assets/logo.jpeg';

export default function Footer() {
  return (
    <footer className="relative z-50 bg-slate-950 text-white pt-6 pb-6 px-6 border-t border-orange-500/30">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1: Brand Info */}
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
             <div className="flex space-x-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="bg-white/5 p-2.5 rounded-lg hover:bg-orange-600 transition-all hover:scale-105">
                <Icon size={20} />
              </a>
            ))}
          </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-base text-slate-400 font-medium">
              <li><Link to="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link to="/rentals" className="hover:text-orange-400 transition-colors">Rentals</Link></li>
              <li><Link to="/events" className="hover:text-orange-400 transition-colors">Events</Link></li>
              <li><Link to="/payments" className="hover:text-orange-400 transition-colors">Payments</Link></li>
              <li><Link to="/about" className="hover:text-orange-400 transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-orange-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-4">
              Services
            </h4>
            <ul className="space-y-1.5 text-base text-slate-400">
              <li><Link to="/astrology" className="hover:text-orange-400 transition-colors">Astrology</Link></li>
              <li><Link to="/events" className="hover:text-orange-400 transition-colors">Wedding Planning</Link></li>
              <li><Link to="/rentals" className="hover:text-orange-400 transition-colors">Camera Rentals</Link></li>
            </ul>
            
          </div>

          {/* Column 4: Contact + Map */}
          <div className="space-y-4">
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-sm mb-3">
              Contact Info
            </h4>

            <ul className="space-y-2.5 text-base text-slate-400">
              {/* Added Details */}
              <li className="flex gap-2.5 items-start">
                <MapPin className="text-orange-500 flex-shrink-0 mt-1" size={18}/>
                <span>
                  Operated by Byte Bridge Enterprises,<br/>
                  8, Navilunagar Main Road, Andrahalli,<br/>
                  Bangalore-560091
                </span>
              </li>

              <li className="flex gap-2.5 items-center">
                <Phone className="text-orange-500 flex-shrink-0" size={18}/> 
                <span>+91 70227 38588</span>
              </li>

              <li className="flex gap-2.5 items-center">
                <Mail className="text-orange-500 flex-shrink-0" size={18}/> 
                <span>anjankumarbytebridge@gmail.com</span>
              </li>

             
               

               

              <li className="flex gap-2.5 items-center">
                <MapPin className="text-orange-500 flex-shrink-0" size={18}/> 
                <span>Bangalore, Karnataka, India</span>
              </li>
            </ul>

            <div className="w-full h-40 rounded-xl overflow-hidden border border-white/10 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9!2d77.5!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Google Maps"
              />
            </div>
          </div>

        </div>
          

        {/* Bottom section */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="bg-white/5 px-5 py-3 rounded-xl border border-white/10 flex items-center gap-5">
            <div>
              <p className="text-[11px] text-slate-500 font-black uppercase tracking-widest">Registered GSTIN</p>
              <p className="text-base font-black text-white">29ABFFB957M1ZN</p>
            </div>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex gap-3 text-sm font-black text-slate-500 uppercase tracking-widest">
              <Link to="/privacy-policy" className="hover:text-orange-400 transition-all">Privacy</Link>
              <Link to="/terms" className="hover:text-orange-400 transition-all">Terms</Link>
              <Link to="/refund" className="hover:text-orange-400 transition-all">Refund</Link>
            </div>
          </div>

          {/* Social moved here */}
       

          <div className="text-center md:text-right">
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

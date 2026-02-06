import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import logo from '../assets/logo.jpeg';

export default function Footer() {
  return (
    <footer className="relative z-50 bg-slate-950 text-white pt-16 pb-8 px-6 border-t border-orange-500/30">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-6">
            <div className="flex flex-col gap-4">
              <img 
                src={logo} 
                alt="Logo" 
                className="h-24 w-24 rounded-2xl object-cover border-2 border-orange-500/20 shadow-lg shadow-orange-500/10" 
              />
              <div>
                <span className="text-3xl font-black tracking-tighter block leading-none">
                  DAIVA <span className="text-orange-500">SANKALPAM</span>
                </span>
                <p className="text-slate-500 text-[13px] font-bold uppercase tracking-[0.2em] mt-2">
                  Vedic & Events
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Bridging Vedic spiritual traditions with modern professional excellence. 
              Managed by Byte Bridge Enterprises.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-base text-slate-400 font-medium">
              <li><Link to="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link to="/rentals" className="hover:text-orange-400 transition-colors">Rentals</Link></li>
              <li><Link to="/events" className="hover:text-orange-400 transition-colors">Events</Link></li>
              <li><Link to="/payments" className="hover:text-orange-400 transition-colors">Payments</Link></li>
            </ul>
          </div>

          {/* Column 3: Social */}
          <div>
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs mb-5">
              Social
            </h4>
            <div className="flex space-x-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="bg-white/5 p-3 rounded-xl hover:bg-orange-600 transition-all hover:scale-110">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Contact + Map */}
          <div className="space-y-4">
            <h4 className="font-bold text-orange-500 uppercase tracking-widest text-xs mb-4">
              Contact Info
            </h4>

            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex gap-3 items-center">
                <Mail className="text-orange-500 flex-shrink-0" size={16}/> 
                <span>support@daivasankalpam.com</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-orange-500 flex-shrink-0" size={16}/> 
                <span>+91 98765 43210</span>
              </li>
            </ul>

            <div className="w-full h-48 rounded-2xl overflow-hidden border border-white/10 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9!2d77.5!3d12.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Google Maps"
              />
            </div>

            <p className="flex gap-2 items-center text-sm text-slate-500 font-medium">
              <MapPin size={16} className="text-orange-500" />
              Bangalore, Karnataka, India
            </p>
          </div>

        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="bg-white/5 px-6 py-4 rounded-2xl border border-white/10 flex items-center gap-6">
            <div>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Registered GSTIN</p>
              <p className="text-base font-black text-white">29ABFFB957M1ZN</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex gap-4 text-xs font-black text-slate-500 uppercase tracking-widest">
              <Link to="/legal#privacy" className="hover:text-orange-400 transition-all">Privacy</Link>
              <Link to="/legal#terms" className="hover:text-orange-400 transition-all">Terms</Link>
              <Link to="/legal#refund" className="hover:text-orange-400 transition-all">Refund</Link>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-[11px] font-bold text-slate-600 uppercase tracking-[0.2em]">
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
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Home() {
  // 1. Hero Slider Images (Optimized URLs to ensure they show up)
  const heroSlides = [
    { img: "https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?auto=format&fit=crop&q=80&w=2000", title: "Divine Guidance", sub: "Vedic Astrology & Spiritual Consultations" },
    { img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2000", title: "Sacred Celebrations", sub: "Premium Event Management & Wedding Planning" },
    { img: "https://images.unsplash.com/photo-1589139011550-41ed91f34c65?auto=format&fit=crop&q=80&w=2000", title: "Cinema Excellence", sub: "Professional Camera Rentals & Equipment" },
    { img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000", title: "Eternal Commitments", sub: "Comprehensive Wedding Services" },
    { img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2000", title: "Visual Storytelling", sub: "High-End Production Equipment Rental" },
  ];

  // 2. Three Main Service Pages Data
  const services = [
    { 
      title: "Vedic Astrology Services", 
      path: "/astrology", 
      icon: "🕉️", 
      desc: "Comprehensive Vedic astrology consultations including Janma Kundali analysis, 36 Guna Milan for marriage compatibility, business Muhurtha selection, sacred Homas, and Vastu Shastra consultations. Our expert astrologers provide detailed life predictions and personalized spiritual guidance.",
      img: "https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Event Management Services", 
      path: "/events", 
      icon: "🎉", 
      desc: "Complete event planning and execution for weddings, engagements, house warming ceremonies, corporate events, and social gatherings. We handle everything from venue selection and decoration to catering and guest management with divine spiritual elements.",
      img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Professional Camera Rentals", 
      path: "/rentals", 
      icon: "🎥", 
      desc: "Premium camera equipment rentals including RED cameras, Arri Alexa systems, Canon cinema kits, drones, lighting, and support gear. Perfect for filmmakers, photographers, and production companies seeking industry-leading technology.",
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800"
    }
  ];

  // 3. Additional Features/Highlights
  const highlights = [
    { title: "Expert Team", desc: "Qualified Vedic astrologers & professional event planners", icon: "👨‍🏫" },
    { title: "Premium Equipment", desc: "Latest cinema cameras & production gear", icon: "📷" },
    { title: "Custom Solutions", desc: "Tailored services for every unique requirement", icon: "✨" },
    { title: "Spiritual Guidance", desc: "Traditional rituals with modern execution", icon: "🙏" },
  ];

  return (
    <div className="bg-gradient-to-b from-orange-50 via-amber-50 to-yellow-50 min-h-screen text-slate-900 font-sans selection:bg-orange-600 overflow-x-hidden">
      
      {/* --- HERO SECTION: ENHANCED 5 SLIDE IMAGES --- */}
      <section className="h-screen relative">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation
          pagination={{ clickable: true, dynamicBullets: true }}
          loop={true}
          className="h-full w-full"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i} className="relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent z-10" />
              <img src={slide.img} className="w-full h-full object-cover" alt={slide.title} />
              
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white p-6">
                <motion.span 
                  initial={{ y: 20, opacity: 0 }} 
                  whileInView={{ y: 0, opacity: 1 }} 
                  className="text-orange-300 font-bold tracking-[0.3em] uppercase mb-4 text-lg md:text-xl"
                >
                  {slide.sub}
                </motion.span>
                
                <motion.h2 
                  initial={{ y: 30, opacity: 0 }} 
                  whileInView={{ y: 0, opacity: 1 }} 
                  transition={{ delay: 0.2 }} 
                  className="text-6xl md:text-9xl lg:text-[10rem] font-black mb-8 leading-[0.9] tracking-tighter"
                >
                  {slide.title}
                </motion.h2>
                
                {/* BUTTONS GROUP - LARGER */}
                <div className="flex flex-col md:flex-row gap-6 mt-8">
                  <Link 
                    to="/rentals" 
                    className="bg-orange-600 hover:bg-orange-500 px-12 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all duration-300 shadow-2xl hover:scale-105"
                  >
                    Explore Services
                  </Link>
                  <Link 
                    to="/about" 
                    className="bg-white/20 backdrop-blur-lg border-2 border-white/40 hover:bg-white/40 px-12 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all duration-300 shadow-2xl hover:scale-105"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* --- HIGHLIGHTS SECTION --- */}
      <section className="py-20 px-6 bg-gradient-to-r from-orange-100/50 to-yellow-100/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-orange-100 text-center hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h4 className="text-2xl font-black text-slate-800 mb-3">{item.title}</h4>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION (Covers 3 Main Pages) - ENHANCED --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-orange-600 font-bold text-sm tracking-[0.4em] uppercase mb-4">Our Core Services</h2>
          <h3 className="text-5xl md:text-7xl font-black mb-6">Premium Solutions for <span className="text-orange-500">Every Need</span></h3>
          <div className="h-2 w-40 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((item, i) => (
            <motion.div 
              whileHover={{ y: -15, scale: 1.02 }} 
              key={i} 
              className="bg-gradient-to-b from-white to-orange-50 rounded-[3rem] overflow-hidden shadow-2xl border border-orange-100 flex flex-col group"
            >
              <div className="relative overflow-hidden">
                <img src={item.img} className="h-72 w-full object-cover transform transition duration-700 group-hover:scale-110" alt={item.title} />
                <div className="absolute top-6 right-6 bg-white/90 text-orange-600 text-sm font-black tracking-wider px-4 py-2 rounded-full">
                  SERVICE {i+1}
                </div>
              </div>
              <div className="p-10 flex-grow">
                <div className="text-5xl mb-6">{item.icon}</div>
                <h4 className="text-3xl font-black mb-6 uppercase tracking-tight">{item.title}</h4>
                <p className="text-slate-600 mb-10 leading-relaxed text-lg">{item.desc}</p>
                <Link 
                  to={item.path} 
                  className="text-orange-600 font-black tracking-widest uppercase text-base border-b-2 border-orange-600 pb-2 hover:text-orange-700 transition-colors inline-flex items-center gap-2"
                >
                  Learn More 
                  <span className="text-xl">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- ABOUT US SECTION - ENHANCED --- */}
      <section className="py-32 bg-gradient-to-r from-orange-100/70 to-yellow-100/70 border-y border-orange-200">
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h3 className="text-orange-600 font-bold tracking-[0.4em] uppercase mb-4 text-sm">About Our Brand</h3>
            <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">
              Bridging Ancient <span className="text-orange-500">Wisdom</span><br/>With Modern <span className="text-orange-500">Excellence</span>
            </h2>
            <p className="text-slate-700 text-xl leading-loose mb-8">
              <b className="text-orange-600">DaivaSankalpam</b> is a premium spiritual and professional services brand managed by <b>Byte Bridge Enterprises</b>. 
              We uniquely combine Vedic spiritual guidance with state-of-the-art production technology to serve diverse needs.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              Our mission is to provide comprehensive solutions that honor traditional values while embracing contemporary 
              innovation. From analyzing celestial patterns to capturing cinematic masterpieces, we ensure every service 
              meets the highest standards of quality and authenticity.
            </p>
            <div className="flex gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-black text-orange-600">10+</div>
                <div className="text-slate-600 font-medium">Years Experience</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-black text-orange-600">500+</div>
                <div className="text-slate-600 font-medium">Happy Clients</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-black text-orange-600">100%</div>
                <div className="text-slate-600 font-medium">Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="relative group">
               <div className="absolute -inset-8 bg-gradient-to-r from-orange-400/20 to-yellow-400/20 rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-70 transition duration-1000"></div>
               <div className="relative w-full h-[600px] bg-white rounded-[4rem] shadow-2xl p-6 rotate-2 group-hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1454165833767-027ffeb99cbe?auto=format&fit=crop&q=80&w=800" 
                    className="w-full h-full object-cover rounded-[3rem] shadow-inner" 
                    alt="about us" 
                  />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT FORM SECTION - ENHANCED --- */}
      <section className="py-32 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-orange-600 font-bold tracking-[0.4em] uppercase mb-4 text-sm">Get In Touch</h2>
          <h3 className="text-5xl md:text-6xl font-black mb-6">Let's Create Something <span className="text-orange-500">Extraordinary</span></h3>
          <p className="text-slate-600 text-xl max-w-3xl mx-auto">
            Whether you need spiritual guidance, event planning, or professional equipment, we're here to help.
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-white to-orange-50 p-12 rounded-[4rem] shadow-2xl border border-orange-100">
          <form className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-slate-700 font-bold mb-3">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-3">Email Address</label>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all"
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-slate-700 font-bold mb-3">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="Enter your phone number" 
                  className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-3">Service Required</label>
                <select className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all">
                  <option>Select a service</option>
                  <option>Vedic Astrology</option>
                  <option>Event Management</option>
                  <option>Camera Rentals</option>
                  <option>Other Inquiry</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-slate-700 font-bold mb-3">Message</label>
              <textarea 
                rows="6" 
                placeholder="Tell us about your project or inquiry in detail..." 
                className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all resize-none"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-orange-600 to-orange-500 py-6 rounded-3xl text-white font-black uppercase tracking-widest text-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] shadow-xl"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER - ENHANCED */}
      <footer className="py-16 border-t border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h4 className="text-3xl font-black text-slate-800 mb-2">DAIVA SANKALPAM</h4>
              <p className="text-slate-600">Managed by Byte Bridge Enterprises</p>
            </div>
            
            <div className="flex gap-8">
              <Link to="/astrology" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Astrology</Link>
              <Link to="/events" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Events</Link>
              <Link to="/rentals" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Rentals</Link>
              <Link to="/contact" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Contact</Link>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-slate-500 text-xs tracking-[0.4em] font-black uppercase">
                © 2026 DAIVA SANKALPAM
              </p>
              <p className="text-slate-400 text-xs mt-2">
                GSTIN: 29ABFFB957M1ZN
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
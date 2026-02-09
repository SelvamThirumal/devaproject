import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Text, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import images from '../assets/images';
import homeVideo from '../assets/homevideo.mp4';

const About3DElement = () => {
  const meshRef = useRef();
  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
  });
  return (
    <group ref={meshRef}>
      <Stars radius={100} depth={50} count={3000} factor={4} fade speed={1} color="#f97316" />
    </group>
  );
};

const About = () => {
  const stats = [
    { label: "Spiritual Events", value: "500+" },
    { label: "Happy Families", value: "2k+" },
    { label: "Premium Equipment", value: "100+" },
    { label: "Years of Legacy", value: "10+" }
  ];

  return (
    <div className="bg-[#fffcf9] min-h-screen">
      
      {/* --- HERO SECTION WITH VIDEO --- */}
      <section className="relative h-screen flex flex-col items-center justify-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <video
            src={homeVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-10" />
        </div>

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white p-6">
          <motion.span 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 1 }}
            className="text-orange-300 font-bold tracking-[0.3em] uppercase mb-4 text-lg md:text-xl"
          >
            About Daiva Sankalpam
          </motion.span>
          
          <motion.h2 
            initial={{ y: 30, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 1, delay: 0.2 }} 
            className="text-6xl md:text-9xl font-black mb-8 leading-[0.9] tracking-tighter"
          >
            OUR <br />LEGACY
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl font-medium mb-10 max-w-3xl text-orange-100"
          >
            A Decade of Divine Service & Professional Excellence
          </motion.p>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col md:flex-row gap-6 mt-8"
          >
            <Link 
              to="/contact" 
              className="bg-orange-600 hover:bg-orange-500 px-12 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all duration-300 shadow-2xl hover:scale-105"
            >
              Contact Us
            </Link>
            <Link 
              to="/astrology" 
              className="bg-white/20 backdrop-blur-lg border-2 border-white/40 hover:bg-white/40 px-12 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all duration-300 shadow-2xl hover:scale-105"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* --- OUR CORE SERVICES --- */}
      <section className="py-40 px-6 max-w-7xl mx-auto">
        
        {/* SERVICE 1: SPIRITUAL RITUALS */}
        <div className="flex flex-col md:flex-row items-center gap-20 mb-64">
          <div className="w-full md:w-1/2 group">
            <div className="relative p-4 bg-white rounded-[4rem] shadow-2xl border border-orange-50 transition-transform duration-500 group-hover:scale-105">
              <img src={images.PersonalizedJanmaKundli} className="rounded-[3rem] w-full h-[600px] object-cover" alt="Vedic Rituals" />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-orange-600 font-bold tracking-widest uppercase">01. Spiritual Purity</h3>
            <h2 className="text-5xl font-black text-slate-900 leading-tight uppercase">Authentic Vedic <br/> Rituals & Poojas</h2>
            <p className="text-slate-600 text-xl leading-relaxed">
              Our foundation lies in the sacred traditions of our ancestors. We organize Ganapathi Homas, Vedic rituals, and spiritual ceremonies with utmost devotion and authenticity.
            </p>
            <div className="pt-6">
              <Link to="/astrology" className="inline-block px-10 py-4 bg-orange-600 text-white font-black rounded-2xl hover:bg-slate-900 transition-all shadow-xl hover:shadow-orange-200 uppercase tracking-widest text-xs">
                View More Rituals
              </Link>
            </div>
          </div>
        </div>

        {/* SERVICE 2: EVENT MANAGEMENT */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-20 mb-64">
          <div className="w-full md:w-1/2 group">
            <div className="relative p-4 bg-white rounded-[4rem] shadow-2xl border border-orange-50 transition-transform duration-500 group-hover:scale-105">
              <img src={images.grandweddingplanning} className="rounded-[3rem] w-full h-[600px] object-cover" alt="Event Management" />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-orange-600 font-bold tracking-widest uppercase">02. Grand Celebrations</h3>
            <h2 className="text-5xl font-black text-slate-900 leading-tight uppercase">Bespoke Divine <br/> Event Management</h2>
            <p className="text-slate-600 text-xl leading-relaxed">
              We blend thematic decor with spiritual aesthetics, creating venues that look celestial and feel soulful. From weddings to corporate events, we handle every detail with precision.
            </p>
            <div className="pt-6">
              <Link to="/events" className="inline-block px-10 py-4 bg-orange-600 text-white font-black rounded-2xl hover:bg-slate-900 transition-all shadow-xl hover:shadow-orange-200 uppercase tracking-widest text-xs">
                View More Events
              </Link>
            </div>
          </div>
        </div>

        {/* SERVICE 3: GEAR RENTALS */}
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 group">
            <div className="relative p-4 bg-white rounded-[4rem] shadow-2xl border border-orange-50 transition-transform duration-500 group-hover:scale-105">
              <img src={images.camera} className="rounded-[3rem] w-full h-[600px] object-cover" alt="Camera Rentals" />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-orange-600 font-bold tracking-widest uppercase">03. Cinematic Gear</h3>
            <h2 className="text-5xl font-black text-slate-900 leading-tight uppercase">Premium Production <br/> Rental Solutions</h2>
            <p className="text-slate-600 text-xl leading-relaxed">
              Capturing divine moments requires the best technology. Our rental division provides high-end cinematography gear including cameras, lenses, lighting, and professional equipment.
            </p>
            <div className="pt-6">
              <Link to="/rentals" className="inline-block px-10 py-4 bg-orange-600 text-white font-black rounded-2xl hover:bg-slate-900 transition-all shadow-xl hover:shadow-orange-200 uppercase tracking-widest text-xs">
                View More Gear
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- TRUST STATS --- */}
      <section className="bg-slate-900 py-32 mt-40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((s, i) => (
            <div key={i} className="space-y-4">
              <h2 className="text-orange-500 text-6xl font-black uppercase tracking-tighter">{s.value}</h2>
              <p className="text-gray-400 font-bold tracking-widest uppercase text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="py-16 text-center px-6">
  <div className="max-w-3xl mx-auto space-y-6">

    <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase leading-tight">
      Ready to Plan Your <br/>
      <span className="text-orange-600">Divine Journey?</span>
    </h2>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="pt-4 flex justify-center"
    >
      <Link 
        to="/contact"
        className="px-8 py-3 bg-orange-600 text-white font-bold rounded-full text-sm uppercase tracking-wider hover:bg-slate-900 transition-all shadow-lg"
      >
        Get in Touch
      </Link>
    </motion.div>

  </div>
</section>

          
           
        </div>
       
  );
};

export default About;
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Text, PerspectiveCamera } from '@react-three/drei';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

 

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
  const aboutGallery = [
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800",
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
    "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"
  ];

  const stats = [
    { label: "Spiritual Events", value: "500+" },
    { label: "Happy Families", value: "2k+" },
    { label: "Premium Equipment", value: "100+" },
    { label: "Years of Legacy", value: "10+" }
  ];

  return (
    <div className="bg-[#fffcf9] min-h-screen">
      
      {/* --- HERO SECTION: ONLY 3D SLIDER --- */}
      <section className="relative h-screen flex flex-col items-center justify-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 10]} />
            <About3DElement />
          </Canvas>
        </div>

        <div className="relative z-10 w-full pt-20">
          <div className="text-center mb-10">
             <h2 className="text-orange-500 font-black tracking-[0.6em] uppercase text-xs">Our Divine Journey</h2>
          </div>
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            coverflowEffect={{ rotate: 35, stretch: 0, depth: 250, modifier: 1, slideShadows: false }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Autoplay, Pagination]}
            className="w-full max-w-7xl"
          >
            {aboutGallery.map((img, i) => (
              <SwiperSlide key={i} className="w-[320px] md:w-[600px]">
                <div className="relative p-3 bg-white/10 backdrop-blur-md rounded-[3rem] border border-white/20 shadow-2xl">
                    <img src={img} className="rounded-[2.5rem] w-full h-[450px] object-cover" alt="Gallery" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* --- OUR CORE SERVICES --- */}
      <section className="py-40 px-6 max-w-7xl mx-auto">
        
        {/* SERVICE 1: SPIRITUAL RITUALS */}
        <div className="flex flex-col md:flex-row items-center gap-20 mb-64">
          <div className="w-full md:w-1/2 group">
            <div className="relative p-4 bg-white rounded-[4rem] shadow-2xl border border-orange-50 transition-transform duration-500 group-hover:scale-105">
              <img src="https://images.unsplash.com/photo-1544144433-d50aff500b91?w=800" className="rounded-[3rem] w-full h-[600px] object-cover" alt="Rituals" />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-orange-600 font-bold tracking-widest uppercase">01. Spiritual Purity</h3>
            <h2 className="text-5xl font-black text-slate-900 leading-tight uppercase">Authentic Vedic <br/> Rituals & Poojas</h2>
            <p className="text-slate-600 text-xl leading-relaxed">
              Our foundation lies in the sacred traditions of our ancestors. We organize Ganapathi Homas and specialized Vedic rituals with utmost devotion.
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
              <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800" className="rounded-[3rem] w-full h-[600px] object-cover" alt="Events" />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-orange-600 font-bold tracking-widest uppercase">02. Grand Celebrations</h3>
            <h2 className="text-5xl font-black text-slate-900 leading-tight uppercase">Bespoke Divine <br/> Event Management</h2>
            <p className="text-slate-600 text-xl leading-relaxed">
              We blend thematic decor with spiritual aesthetics, creating venues that look celestial and feel soulful.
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
              <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800" className="rounded-[3rem] w-full h-[600px] object-cover" alt="Rentals" />
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-orange-600 font-bold tracking-widest uppercase">03. Cinematic Gear</h3>
            <h2 className="text-5xl font-black text-slate-900 leading-tight uppercase">Premium Production <br/> Rental Solutions</h2>
            <p className="text-slate-600 text-xl leading-relaxed">
              Capturing divine moments requires the best technology. Our rental division provides high-end cinematography gear.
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
      <section className="py-40 text-center px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 uppercase leading-none">
            Ready to Plan Your <br/> <span className="text-orange-600">Divine Journey?</span>
          </h2>
          <div className="pt-10 scale-125 flex justify-center">
        
          </div>
          <p className="text-slate-400 text-[10px] font-black tracking-[0.4em] pt-10 uppercase">
            GSTIN: 29ABFFB957M1ZN | Managed by Byte Bridge Enterprises
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
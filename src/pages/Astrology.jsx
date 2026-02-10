import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Stars, PerspectiveCamera, useScroll, ScrollControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";

import images from '../assets/images';
import astrologyVideo from '../assets/astrology/astorology.mp4';

// --- 3D Background (Zodiac & Cosmic Symbols) ---
const ZodiacScene = () => {
  const groupRef = useRef();
  const scroll = useScroll();

  const symbols = [
    { char: "♈", pos: [-12, 6, -8] },
    { char: "♌", pos: [12, -4, -12] },
    { char: "♏", pos: [-10, -8, -5] },
    { char: "♓", pos: [8, 10, -10] },
    { char: "♊", pos: [-15, 0, -15] },
    { char: "☉", pos: [5, -10, -8] },
  ];

  useFrame((state) => {
    const offset = scroll.offset;
    // Scroll-ku yetha maari rotation and depth change aagum
    groupRef.current.rotation.y = offset * Math.PI * 2;
    groupRef.current.position.z = offset * -10;
    
    // Slight floating movement
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
  });

  return (
    <group ref={groupRef}>
      {symbols.map((item, i) => (
        <Float key={i} speed={2} rotationIntensity={1.5}>
          <Text position={item.pos} fontSize={2.5} color="#f59e0b" opacity={0.15} transparent>
            {item.char}
          </Text>
        </Float>
      ))}
    </group>
  );
};

const Astrology = () => {
  // ✅ HOOK INSIDE COMPONENT
  const navigate = useNavigate();

  const goToContact = () => {
    navigate("/contact");

    // scroll top reset
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const astroServices = [
    {
      title: "Personalized Janma Kundli",
      number: "01",
      desc: "Your birth chart blueprint...",
      longDesc: "Includes Shodashvarga analysis...",
      img: images.PersonalizedJanmaKundli
    },
    {
      title: "Match Making (Guna Milan)",
      number: "02",
      desc: "Ensure harmonious marriage...",
      longDesc: "Deep analysis of the 7th house...",
      img: images.MatchMaking
    },
    {
      title: "Career & Financial Guidance",
      number: "03",
      desc: "Struggling career path...",
      longDesc: "Identification of Dhana Yogas...",
      img: images.carreerguide
    },
    {
      title: "Dosha Parihara & Remedies",
      number: "04",
      desc: "Mitigate negative influences...",
      longDesc: "Personalized remedial measures...",
      img: images.dhosaparigarm
    }
  ];

  return (
    <div className="bg-[#fffcf9] min-h-screen text-gray-900 overflow-x-hidden">
      
      {/* --- 3D SCROLL BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas shadow={true}>
          <PerspectiveCamera makeDefault position={[0, 0, 15]} />
          <Stars radius={100} depth={50} count={2000} factor={6} fade speed={1.5} color="#f97316" />
          <ambientLight intensity={2} />
          <ScrollControls pages={5} damping={0.3}>
            <ZodiacScene />
          </ScrollControls>
        </Canvas>
      </div>

      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section className="relative h-screen w-full overflow-hidden">
          <video
            src={astrologyVideo}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            <h1 className="text-6xl md:text-8xl font-black text-white mb-4">
              Celestial <span className="text-orange-500 italic">Wisdom</span>
            </h1>
            <p className="text-gray-200 tracking-[0.3em] uppercase text-sm font-bold">
              Ancient Vedic Science for Modern Life
            </p>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 mt-20">
          {astroServices.map((service, index) => (
            <section key={index} className="min-h-screen flex flex-col justify-center py-20">
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 md:gap-12`}>
                
                {/* Image Card - Made smaller */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2"  
                >
                  <div className="relative group overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">  {/* Reduced rounding and border */}
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-1000 group-hover:scale-110"  
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-orange-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>

                {/* Text Content */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-1/2 space-y-6"   
                >
                  <div className="flex items-center gap-4">  {/* Reduced gap */}
                    <span className="text-orange-600 font-black text-5xl md:text-6xl opacity-20 italic">  {/* Reduced text size */}
                      {service.number}
                    </span>
                    <div className="h-1 w-20 bg-orange-500"></div>  {/* Reduced width */}
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl font-black leading-tight text-gray-800">  {/* Reduced text size */}
                    {service.title}
                  </h2>
                  
                  <p className="text-base md:text-lg text-gray-600 leading-relaxed font-medium">  {/* Reduced text size */}
                    {service.desc}
                  </p>
                  
                  <div className="border-l-4 border-orange-400 pl-4 py-3 bg-orange-50/50 rounded-r-xl">  {/* Reduced padding */}
                    <p className="text-sm md:text-base text-orange-800 italic font-semibold">  {/* Reduced text size */}
                      {service.longDesc}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ x: 10 }}
                    onClick={goToContact}
                    className="flex items-center gap-3 text-orange-600 font-bold text-base uppercase tracking-widest"   
                  >
                    Get Your Reading <span>→</span>
                  </motion.button>
                </motion.div>
              </div>
            </section>
          ))}
        </div>

        {/* FOOTER CALL TO ACTION */}
        <section className="py-10 md:py-16 bg-gray-100 text-gray-800 rounded-t-[2rem] md:rounded-t-[3rem] mt-12 relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center px-6 relative z-10">
            <h3 className="text-2xl md:text-4xl font-semibold mb-4">
              Consult the <span className="text-orange-500">Stars</span> Today
            </h3>
            <p className="text-gray-500 text-base md:text-lg mb-6">
              Let the celestial alignment guide your path towards prosperity and peace. 
              Our experts are ready to decode your destiny.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={goToContact}
              className="px-6 py-3 bg-orange-500 rounded-full font-semibold text-white text-base hover:bg-orange-400 transition-all cursor-pointer shadow-md"
            >
              Book Your Consultation
            </motion.button>
            <div className="mt-10 pt-4 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center gap-3 opacity-60 text-xs tracking-[0.2em]">
              <p>© 2024 DIVINE ASTROLOGY CENTER</p>
              <p>TRUSTED BY 10,000+ SEEKERS</p>
            </div>
          </div>
          {/* Soft Decorative Gradient */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(249,115,22,0.08),transparent)] pointer-events-none" />
        </section>

      </main>
    </div>
  );
};

export default Astrology;
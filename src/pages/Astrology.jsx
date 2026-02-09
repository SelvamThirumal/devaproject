import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Stars, PerspectiveCamera, useScroll, ScrollControls } from '@react-three/drei';
import { motion } from 'framer-motion';

// Import ALL images as default export
import images from '../assets/images';  // Changed this line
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
  const astroServices = [
    {
      title: "Personalized Janma Kundli",
      number: "01",
      desc: "Your birth chart is the blueprint of your destiny. Our Vedic experts meticulously analyze the position of nine planets across the twelve houses at the exact moment of your birth. This detailed reading covers your personality, career path, health, and spiritual growth. We provide accurate predictions based on ancient Parashara and Jaimini systems to help you navigate life's challenges with confidence.",
      longDesc: "Includes Shodashvarga analysis, Ashtakvarga calculations, and detailed Mahadasha/Antardasha timelines for the next 20 years.",
      img: images.PersonalizedJanmaKundli  // Changed this
    },
    {
      title: "Match Making (Guna Milan)",
      number: "02",
      desc: "Ensure a harmonious and prosperous marital journey through our comprehensive Ashtakoota matching. We go beyond simple point-counting; our astrologers check for Mangal Dosha, Bhakoot Dosha, and Nadi Dosha. We analyze the psychological compatibility (Manas-Milan) and long-term financial stability between partners to ensure a 'happily ever after' that is grounded in cosmic alignment.",
      longDesc: "Deep analysis of the 7th house (Marriage) and 2nd house (Family) for both charts to ensure spiritual and physical compatibility.",
      img: images.MatchMaking  // Changed this
    },
    {
      title: "Career & Financial Guidance",
      number: "03",
      desc: "Struggling to find the right profession or facing financial stagnation? We analyze your 10th house (Karma) and 11th house (Gains) to identify the most lucrative career paths. Whether it's business, government service, or creative arts, our planetary insights reveal the right timing for job changes, investments, and new ventures. Turn your planetary obstacles into stepping stones for success.",
      longDesc: "Identification of 'Dhana Yogas' in your chart and specific remedies to strengthen the planets responsible for wealth and status.",
      img: images.carreerguide  // Changed this
    },
    {
      title: "Dosha Parihara & Remedies",
      number: "04",
      desc: "Mitigate the negative influences of Shani Sade Sati, Rahu-Ketu transitions, or Kaal Sarp Dosha through authentic Vedic remedies. We prescribe specific gemstone recommendations, mantra chanting protocols, and simple yet powerful ritualistic charities (Daan). Our approach is scientific and practical, focusing on balancing the energy vibrations around you to bring peace and prosperity.",
      longDesc: "Personalized remedial measures that combine psychological counseling with traditional Vedic rituals for holistic well-being.",
      img: images.dhosaparigarm  // Changed this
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
        
        <section className="relative h-screen w-full overflow-hidden">

  {/* Background Video */}
  <video
    src={astrologyVideo}
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Center Content */}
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
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 md:gap-20`}>
                
                {/* Image Card */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-3/5"
                >
                  <div className="relative group overflow-hidden rounded-[3rem] shadow-2xl border-4 border-white">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-[450px] md:h-[650px] object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-orange-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>

                {/* Text Content */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-2/5 space-y-8"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-orange-600 font-black text-6xl md:text-7xl opacity-20 italic">
                      {service.number}
                    </span>
                    <div className="h-1 w-24 bg-orange-500"></div>
                  </div>
                  
                  <h2 className="text-4xl md:text-6xl font-black leading-tight text-gray-800">
                    {service.title}
                  </h2>
                  
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
                    {service.desc}
                  </p>
                  
                  <div className="border-l-4 border-orange-400 pl-6 py-4 bg-orange-50/50 rounded-r-2xl">
                    <p className="text-base md:text-lg text-orange-800 italic font-semibold">
                      {service.longDesc}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-3 text-orange-600 font-bold text-lg uppercase tracking-widest"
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
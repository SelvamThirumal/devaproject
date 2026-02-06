import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Stars, PerspectiveCamera, useScroll, ScrollControls } from '@react-three/drei';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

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
  const heroImages = [
    "https://images.unsplash.com/photo-1515942400420-2b98fed1f515?w=800",
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    "https://images.unsplash.com/photo-1532983330958-4b32bc9bb07d?w=800",
    "https://images.unsplash.com/photo-1502333303334-44bc9d39f185?w=800",
  ];

  const astroServices = [
    {
      title: "Personalized Janma Kundli",
      number: "01",
      desc: "Your birth chart is the blueprint of your destiny. Our Vedic experts meticulously analyze the position of nine planets across the twelve houses at the exact moment of your birth. This detailed reading covers your personality, career path, health, and spiritual growth. We provide accurate predictions based on ancient Parashara and Jaimini systems to help you navigate life's challenges with confidence.",
      longDesc: "Includes Shodashvarga analysis, Ashtakvarga calculations, and detailed Mahadasha/Antardasha timelines for the next 20 years.",
      img: "https://images.unsplash.com/photo-1515942400420-2b98fed1f515?w=800"
    },
    {
      title: "Match Making (Guna Milan)",
      number: "02",
      desc: "Ensure a harmonious and prosperous marital journey through our comprehensive Ashtakoota matching. We go beyond simple point-counting; our astrologers check for Mangal Dosha, Bhakoot Dosha, and Nadi Dosha. We analyze the psychological compatibility (Manas-Milan) and long-term financial stability between partners to ensure a 'happily ever after' that is grounded in cosmic alignment.",
      longDesc: "Deep analysis of the 7th house (Marriage) and 2nd house (Family) for both charts to ensure spiritual and physical compatibility.",
      img: "https://images.unsplash.com/photo-1532983330958-4b32bc9bb07d?w=800"
    },
    {
      title: "Career & Financial Guidance",
      number: "03",
      desc: "Struggling to find the right profession or facing financial stagnation? We analyze your 10th house (Karma) and 11th house (Gains) to identify the most lucrative career paths. Whether it's business, government service, or creative arts, our planetary insights reveal the right timing for job changes, investments, and new ventures. Turn your planetary obstacles into stepping stones for success.",
      longDesc: "Identification of 'Dhana Yogas' in your chart and specific remedies to strengthen the planets responsible for wealth and status.",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800"
    },
    {
      title: "Dosha Parihara & Remedies",
      number: "04",
      desc: "Mitigate the negative influences of Shani Sade Sati, Rahu-Ketu transitions, or Kaal Sarp Dosha through authentic Vedic remedies. We prescribe specific gemstone recommendations, mantra chanting protocols, and simple yet powerful ritualistic charities (Daan). Our approach is scientific and practical, focusing on balancing the energy vibrations around you to bring peace and prosperity.",
      longDesc: "Personalized remedial measures that combine psychological counseling with traditional Vedic rituals for holistic well-being.",
      img: "https://images.unsplash.com/photo-1502333303334-44bc9d39f185?w=800"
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
        <section className="h-screen flex flex-col justify-center items-center px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-10"
          >
            <h1 className="text-6xl md:text-8xl font-black mb-4">
              Celestial <span className="text-orange-600 italic">Wisdom</span>
            </h1>
            <p className="text-gray-500 tracking-[0.3em] uppercase text-sm font-bold">
              Ancient Vedic Science for Modern Life
            </p>
          </motion.div>

          <Swiper
            modules={[Autoplay, EffectCoverflow, Pagination]}
            effect="coverflow"
            centeredSlides
            slidesPerView="auto"
            loop
            autoplay={{ delay: 3500 }}
            pagination={{ clickable: true }}
            coverflowEffect={{
              rotate: 15,
              stretch: 0,
              depth: 300,
              modifier: 1,
              slideShadows: false,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            {heroImages.map((img, i) => (
              <SwiperSlide key={i} className="!w-[85%] md:!w-[50%]">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                  <img
                    src={img}
                    alt={`Astrology Service ${i + 1}`}
                    className="w-full h-[400px] md:h-[550px] object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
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
        <section className="py-20 md:py-40 bg-slate-950 text-white rounded-t-[5rem] md:rounded-t-[12rem] mt-20 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
            <h3 className="text-4xl md:text-7xl font-bold mb-8">
              Consult the <span className="text-orange-500">Stars</span> Today
            </h3>
            
            <p className="text-gray-400 text-xl md:text-2xl mb-12 font-light">
              Let the celestial alignment guide your path towards prosperity and peace. 
              Our experts are ready to decode your destiny.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgb(249, 115, 22)" }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-orange-600 rounded-full font-black text-xl hover:bg-orange-500 transition-all cursor-pointer"
            >
              Book Your Consultation
            </motion.button>

            <div className="mt-24 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 text-xs tracking-[0.3em]">
              <p>© 2024 DIVINE ASTROLOGY CENTER</p>
              <p>TRUSTED BY 10,000+ SEEKERS</p>
            </div>
          </div>
          
          {/* Background Decorative Gradient */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-900/20 via-transparent to-transparent pointer-events-none" />
        </section>

      </main>
    </div>
  );
};

export default Astrology;
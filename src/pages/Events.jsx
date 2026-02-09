import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Stars, PerspectiveCamera, useScroll, ScrollControls } from '@react-three/drei';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';

// Import all images from your images.js file
import images from '../assets/images';
import eventVideo from "../assets/weddingevent/eventvideo.mp4";

// Swiper Styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

// --- 3D Background with Scroll Logic ---
const Scene = () => {
  const groupRef = useRef();
  const scroll = useScroll();

  useFrame(() => {
    const offset = scroll.offset;
    groupRef.current.rotation.y = offset * Math.PI * 2;
    groupRef.current.position.z = offset * -5;
  });

  const items = [
    { char: "🕉️", pos: [-10, 5, -5] },
    { char: "✨", pos: [10, -5, -10] },
    { char: "🌸", pos: [-8, -8, -2] },
    { char: "🔥", pos: [12, 8, -15] },
    { char: "🔔", pos: [5, 10, -8] },
  ];

  return (
    <group ref={groupRef}>
      {items.map((item, i) => (
        <Float key={i} speed={3} rotationIntensity={2}>
          <Text position={item.pos} fontSize={2} color="#f97316" opacity={0.2} transparent>
            {item.char}
          </Text>
        </Float>
      ))}
    </group>
  );
};

const Events = () => {
  const eventServices = [
    { 
      title: "Grand Wedding Planning", 
      desc: "When you think of a traditional wedding with us, imagine a royal celebration! We handle everything from the engagement ceremony to the final farewell. Our experts specialize in various cultural wedding styles including South Indian, North Indian, and fusion ceremonies. We coordinate auspicious timing, create exquisite mandap floral arrangements, and provide authentic cuisine that feels like home cooking. Every ritual is guided by experienced scholars to ensure divine blessings.", 
      longDesc: "Our comprehensive service includes guest management, ceremonial setups, swing decorations, and professional photography that captures the essence of your special day. We don't just plan weddings; we create timeless memories.",
      img: images.grandweddingplanning,
      number: "01"
    },
    { 
      title: "Sacred House Warming Ceremonies", 
      desc: "Building your dream home is just the beginning. Our House Warming service ensures your new home is filled with positive energy and prosperity. We organize Vastu Pooja, Ganapathi Homam, and Navagraha Shanthi with meticulous attention to traditional scriptures. From arranging sacred rituals to traditional meals for guests, we manage both spiritual and practical aspects.", 
      longDesc: "We blend contemporary decor with traditional rituals, ensuring the ceremonies look beautiful in your modern living space while maintaining authentic spiritual significance.",
      img: images.sacredhousewarming,
      number: "02"
    },
    { 
      title: "Baby Naming & Blessing Ceremonies", 
      desc: "Celebrate the newest addition to your family with grace and tradition. For Naming Ceremonies, we create beautiful cradle setups using fresh flowers and traditional decorations. For Baby Showers, we focus on the mother's comfort with traditional music, beautiful accessories, and elaborate multi-course feasts. Our team ensures these intimate family moments are stress-free and spiritually meaningful.", 
      longDesc: "Special emphasis on creating a serene environment that is safe and welcoming for both mother and newborn, with traditional music and carefully curated rituals.",
      img: images.cradleceremony,
      number: "03"
    },
    { 
      title: "Corporate & Business Inaugurations", 
      desc: "Launch your new venture with the perfect balance of professional excellence and divine blessings. We specialize in office openings, factory inaugurations, and store launches. Our services include VIP guest management, professional audio-visual setups, ribbon-cutting ceremonies, and traditional blessings for equipment and workspace. We bridge corporate standards with traditional values seamlessly.", 
      longDesc: "We provide premium branding, sophisticated event setups, and high-end catering that creates lasting impressions on clients and stakeholders.",
      img: images.corporateinogaration,
      number: "04"
    }
  ];

  return (
    <div className="bg-[#fffcf9] min-h-screen text-gray-900 overflow-x-hidden">
      
      {/* --- 3D SCROLL BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 15]} />
          <Stars radius={100} depth={50} count={3000} factor={4} fade speed={2} color="#fb923c" />
          <ambientLight intensity={1.5} />
          <ScrollControls pages={5} damping={0.3}>
            <Scene />
          </ScrollControls>
        </Canvas>
      </div>

      {/* --- MAIN CONTENT --- */}
      <main className="relative z-10">
        
        {/* HERO SECTION WITH BIG VIDEO */}
        <section className="relative h-screen flex items-center justify-center px-4">
          {/* Video Container - Full Screen Background */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={eventVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Dark Overlay for Better Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
          </motion.div>

          {/* Content Overlay */}
          <div className="relative z-10 text-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <motion.h1 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-4 md:mb-6 leading-tight"
              >
                Divine <span className="text-orange-400 italic">Moments</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="text-xl md:text-2xl lg:text-3xl text-orange-100 mb-6 md:mb-8 font-light tracking-wide"
              >
                Creating timeless memories with traditional elegance and divine blessings
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.5 }}
                className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20"
              >
                <svg className="w-6 h-6 text-orange-300 animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                </svg>
                <span className="text-white font-medium tracking-widest uppercase text-sm md:text-base">
                  Scroll to explore our sacred services
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Play/Pause Button - Bottom Right */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-8 right-8 z-20 bg-white/20 backdrop-blur-sm p-3 md:p-4 rounded-full hover:bg-white/30 transition-all group"
            onClick={(e) => {
              const video = document.querySelector('video');
              if (video.paused) {
                video.play();
                e.currentTarget.innerHTML = `
                  <svg class="w-6 h-6 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                  </svg>
                `;
              } else {
                video.pause();
                e.currentTarget.innerHTML = `
                  <svg class="w-6 h-6 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                `;
              }
            }}
          >
            <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </motion.button>
        </section>

        {/* SERVICES SECTION */}
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {eventServices.map((service, index) => (
            <section key={index} className="min-h-screen flex flex-col justify-center py-16 md:py-20">
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 md:gap-16`}>
                
                {/* Image Section */}
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-3/5"
                >
                  <div className="relative group overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-2xl border-4 border-white">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-[400px] md:h-[600px] object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 to-transparent"></div>
                  </div>
                </motion.div>

                {/* Text Section */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="w-full lg:w-2/5 space-y-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-orange-600 font-bold text-5xl md:text-6xl opacity-30 italic">
                      {service.number}
                    </span>
                    <div className="h-1 w-20 bg-orange-500"></div>
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl font-black leading-tight text-gray-800">
                    {service.title}
                  </h2>
                  
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <div className="border-l-4 border-orange-200 pl-4 py-2">
                    <p className="text-base md:text-lg text-gray-500 italic">
                      {service.longDesc}
                    </p>
                  </div>
                </motion.div>
              </div>
            </section>
          ))}
        </div>

        {/* FOOTER SECTION */}
       <section className="py-10 md:py-16 bg-gray-100 text-gray-800 rounded-t-[2rem] md:rounded-t-[3rem] mt-12">
  <div className="max-w-3xl mx-auto text-center px-6">

    <h3 className="text-2xl md:text-3xl font-semibold mb-4">
      Ready to Begin Your Divine Journey?
    </h3>

    <p className="text-gray-500 text-base md:text-lg mb-6">
      Divine Moments ensures every ceremony is a masterpiece of tradition, elegance, and perfection.
    </p>

    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block px-6 py-3 bg-orange-500 rounded-full font-semibold text-white text-base hover:bg-orange-400 transition-colors shadow-md"
    >
      Contact Us Now
    </motion.button>

    <div className="mt-10 pt-4 border-t border-gray-300">
      <p className="opacity-50 text-xs tracking-[0.2em]">
        DIVINE MOMENTS EVENT MANAGEMENT
      </p>
      <p className="mt-2 opacity-50 text-xs">
        GSTIN: 29ABFFB957M1ZN | License No: DMEM/2024/001
      </p>
    </div>

  </div>
</section>


      </main>
    </div>
  );
};

export default Events;
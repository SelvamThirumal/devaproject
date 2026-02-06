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
  const heroImages = [
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1585129049162-71fa2b335956?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
  ];

  const eventServices = [
    { 
      title: "Grand Wedding Planning", 
      desc: "When you think of a traditional wedding with us, imagine a royal celebration! We handle everything from the engagement ceremony to the final farewell. Our experts specialize in various cultural wedding styles including South Indian, North Indian, and fusion ceremonies. We coordinate auspicious timing, create exquisite mandap floral arrangements, and provide authentic cuisine that feels like home cooking. Every ritual is guided by experienced scholars to ensure divine blessings.", 
      longDesc: "Our comprehensive service includes guest management, ceremonial setups, swing decorations, and professional photography that captures the essence of your special day. We don't just plan weddings; we create timeless memories.",
      img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
      number: "01"
    },
    { 
      title: "Sacred House Warming Ceremonies", 
      desc: "Building your dream home is just the beginning. Our House Warming service ensures your new home is filled with positive energy and prosperity. We organize Vastu Pooja, Ganapathi Homam, and Navagraha Shanthi with meticulous attention to traditional scriptures. From arranging sacred rituals to traditional meals for guests, we manage both spiritual and practical aspects.", 
      longDesc: "We blend contemporary decor with traditional rituals, ensuring the ceremonies look beautiful in your modern living space while maintaining authentic spiritual significance.",
      img: "https://images.unsplash.com/photo-1585129049162-71fa2b335956?q=80&w=1974&auto=format&fit=crop",
      number: "02"
    },
    { 
      title: "Baby Naming & Blessing Ceremonies", 
      desc: "Celebrate the newest addition to your family with grace and tradition. For Naming Ceremonies, we create beautiful cradle setups using fresh flowers and traditional decorations. For Baby Showers, we focus on the mother's comfort with traditional music, beautiful accessories, and elaborate multi-course feasts. Our team ensures these intimate family moments are stress-free and spiritually meaningful.", 
      longDesc: "Special emphasis on creating a serene environment that is safe and welcoming for both mother and newborn, with traditional music and carefully curated rituals.",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
      number: "03"
    },
    { 
      title: "Corporate & Business Inaugurations", 
      desc: "Launch your new venture with the perfect balance of professional excellence and divine blessings. We specialize in office openings, factory inaugurations, and store launches. Our services include VIP guest management, professional audio-visual setups, ribbon-cutting ceremonies, and traditional blessings for equipment and workspace. We bridge corporate standards with traditional values seamlessly.", 
      longDesc: "We provide premium branding, sophisticated event setups, and high-end catering that creates lasting impressions on clients and stakeholders.",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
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
        
        {/* HERO SECTION WITH SLIDER */}
        <section className="h-screen flex flex-col justify-center items-center px-4 pt-20">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-black text-center mb-10"
          >
            Divine <span className="text-orange-600 italic">Moments</span>
          </motion.h1>

          <Swiper
            modules={[Autoplay, EffectCoverflow, Pagination]}
            effect="coverflow"
            centeredSlides
            slidesPerView="auto"
            loop
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            coverflowEffect={{
              rotate: 20,
              stretch: 0,
              depth: 200,
              modifier: 1,
              slideShadows: false,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            {heroImages.map((img, i) => (
              <SwiperSlide
                key={i}
                className="!w-[80%] md:!w-[60%]"
              >
                <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src={img}
                    alt={`Event Service ${i + 1}`}
                    className="w-full h-[450px] md:h-[550px] object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <p className="mt-8 text-center text-xl text-gray-600 font-medium tracking-widest uppercase">
            Scroll to explore our sacred services
          </p>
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
        <section className="py-20 md:py-40 bg-gray-950 text-white rounded-t-[4rem] md:rounded-t-[10rem] mt-20">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h3 className="text-3xl md:text-5xl font-bold mb-6 md:mb-8">
              Ready to Begin Your Divine Journey?
            </h3>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-12">
              Divine Moments ensures every ceremony is a masterpiece of tradition, elegance, and perfection.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 md:px-10 md:py-5 bg-orange-600 rounded-full font-bold text-lg md:text-xl hover:bg-orange-500 transition-colors cursor-pointer shadow-lg"
            >
              Contact Us Now
            </motion.button>
            
            <div className="mt-16 md:mt-20 pt-8 border-t border-gray-800">
              <p className="opacity-30 text-sm tracking-[0.3em] md:tracking-[0.5em]">
                DIVINE MOMENTS EVENT MANAGEMENT
              </p>
              <p className="mt-4 opacity-30 text-sm">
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
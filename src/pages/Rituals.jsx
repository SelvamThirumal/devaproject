import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Stars, PerspectiveCamera } from '@react-three/drei';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// --- 3D Background: Zodiac Logic (Consistent with Astrology Page) ---
const ZodiacBackground = () => {
  const groupRef = useRef();
  const symbols = ["🕉️", "🔱", "🪔", "🐚", "🌸", "🏺", "🕯️", "✨"];
  
  useFrame((state) => {
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <group ref={groupRef}>
      {symbols.map((s, i) => {
        const angle = (i / symbols.length) * Math.PI * 2;
        return (
          <Float key={i} speed={1.5} position={[Math.cos(angle) * 12, Math.sin(angle * 1.5) * 4, Math.sin(angle) * 12]}>
            <Text fontSize={1.5} color="#f97316" opacity={0.15} transparent>{s}</Text>
          </Float>
        );
      })}
    </group>
  );
};

const Rituals = () => {
  const heroImages = [
    "https://images.unsplash.com/photo-1609130718589-37efd89a7442?w=800", // Homa
    "https://images.unsplash.com/photo-1542614838-3482d7c5a089?w=800", // Vastu
    "https://images.unsplash.com/photo-1544144433-d50aff500b91?w=800", // Temple
    "https://images.unsplash.com/photo-1582559930419-33512a838944?w=800"  // Pooja
  ];

  const ritualServices = [
    {
      title: "Sacred Pooja & Homa",
      desc: "Invoke the divine Agni to purify your surroundings and inner self. We specialize in Ganapathi Homa, Navagraha Homa, and Chandi Paath. Conducted by expert priests, these rituals are designed to remove obstacles and bring prosperity to your life and business.",
      img: "https://images.unsplash.com/photo-1609130718589-37efd89a7442?w=800"
    },
    {
      title: "Vastu Shastra Guidance",
      desc: "Align your living and workspace with the laws of nature. Our Vastu experts provide practical guidance on structural alignment and energy flow to ensure health, wealth, and harmony. We offer both pre-construction planning and post-construction remedies.",
      img: "https://images.unsplash.com/photo-1542614838-3482d7c5a089?w=800"
    },
    {
      title: "Temple Coordination",
      desc: "Seamlessly organize special Archana, Abhishekam, or Sevas at prominent heritage temples. We handle the logistics, priest coordination, and prasadam delivery, allowing you to focus entirely on your spiritual devotion without administrative hassles.",
      img: "https://images.unsplash.com/photo-1544144433-d50aff500b91?w=800"
    }
  ];

  return (
    <div className="bg-[#fffcf9] min-h-screen">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background Sync with other pages */}
        <div className="absolute inset-0 z-0 opacity-30">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 20]} />
            <Stars radius={100} depth={50} count={2000} factor={4} fade speed={1.5} color="#f97316" />
            <ambientLight intensity={1.5} />
            <ZodiacBackground />
          </Canvas>
        </div>

        <div className="relative z-10 w-full text-center px-4 mt-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter uppercase">
              Sacred <span className="text-orange-600">Rituals</span> & Guidance
            </h1>
          </motion.div>
          
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true}
            autoplay={{ delay: 4000 }}
            coverflowEffect={{ rotate: 20, stretch: 0, depth: 250, modifier: 1, slideShadows: false }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
            className="w-full max-w-6xl h-[450px]"
          >
            {heroImages.map((img, i) => (
              <SwiperSlide key={i} className="w-[300px] md:w-[450px]">
                <div className="p-3 bg-white rounded-[3rem] shadow-2xl border border-orange-100">
                    <img src={img} className="rounded-[2.5rem] w-full h-[400px] object-cover" alt="ritual" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* --- RITUAL CONTENT --- */}
      <div className="py-32 max-w-7xl mx-auto px-6 space-y-64">
        {ritualServices.map((item, i) => (
          <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20`}>
            <div className="w-full md:w-1/2 group">
              <div className="relative p-4 bg-white rounded-[4rem] shadow-2xl border border-orange-50 overflow-hidden">
                <img src={item.img} className="rounded-[3rem] w-full h-[500px] object-cover transition duration-700 group-hover:scale-105" alt={item.title} />
              </div>
            </div>
            
            <div className="w-full md:w-1/2 space-y-8">
              <div className="w-20 h-2 bg-orange-500 rounded-full"></div>
              <h2 className="text-5xl font-black text-slate-900 uppercase leading-tight">{item.title}</h2>
              <p className="text-slate-600 text-xl leading-relaxed font-medium">
                {item.desc}
              </p>
              <div className="pt-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-600 bg-orange-50 px-6 py-3 rounded-full border border-orange-100 shadow-sm">
                      Vedic Certified Service
                  </span>
              </div>
            </div>
          </div>
        ))}

        {/* --- INFO BOX --- */}
        <div className="p-16 bg-slate-900 text-white rounded-[5rem] shadow-2xl text-center">
          <h3 className="text-orange-500 font-black text-3xl mb-8 uppercase tracking-widest italic">Institutional Trust</h3>
          <p className="text-slate-400 text-lg leading-loose max-w-5xl mx-auto font-medium">
            Every ritual is performed with precision following ancient lineage practices. 
            All logistics managed by <b>Byte Bridge Enterprises</b>. GST: 29ABFFB957M1ZN.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Rituals;
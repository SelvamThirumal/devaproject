import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useScroll, ScrollControls, Stars, PerspectiveCamera, useTexture } from '@react-three/drei';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { motion } from 'framer-motion';

// --- Assets Import ---
import bg3DImage from '../assets/3dimg2.png';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';

// --- 3D Background: 60% Scale Immersive Image ---
const CameraShowcaseBG = () => {
  const meshRef = useRef();
  const scroll = useScroll();
  const texture = useTexture(bg3DImage);
  const { viewport } = useThree();

  useFrame((state) => {
    const scrollOffset = scroll.offset;
    
    // Position fixed in the center
    meshRef.current.position.y = 0;
    
    // Rotation based on scroll for 3D feel
    meshRef.current.rotation.y = Math.sin(scrollOffset * Math.PI) * 0.5;
    meshRef.current.rotation.x = Math.cos(state.clock.getElapsedTime() * 0.5) * 0.05;

    // Subtle scale pulsing
    const pulse = 1 + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.02;
    meshRef.current.scale.set(
      viewport.width * 0.6 * pulse, 
      viewport.height * 0.6 * pulse, 
      1
    );
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial 
        map={texture} 
        transparent={true} 
        opacity={0.8} 
      />
    </mesh>
  );
};

const Rentals = () => {
  const rentalInventory = [
    {
      title: "Canon EOS R5 8K Kit",
      price: "₹12,000 / Day",
      desc: "Mirrorless hybrid beast with 45MP and 8K video capability. Perfect for high-end cinematography.",
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "RED V-RAPTOR XL 8K",
      price: "Premium Corporate Rate",
      desc: "Cinema-grade 8K sensor with global shutter behavior. Built for feature films.",
      img: "https://images.unsplash.com/photo-1589139011550-41ed91f34c65?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Arri Alexa Mini LF",
      price: "Custom Quotation",
      desc: "Legendary ARRI color science. The gold standard for professional cinematographers.",
      img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Red Epic Camera Full Kit",
      price: "Rent Package per Day",
      desc: "Complete professional package including: Camera Body, CP2 Lens Kit, Alura Zoom Lens, Lilliput Monitor, MattBox, Flexy Reflector, 2 Lights, Monitor, Focus Puller Assistant, Camera Assistant, Tripod, Gimbal",
      img: "https://images.unsplash.com/photo-1593069567131-53a0614dde1d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Canon 5D Mark 4 Camera Kit",
      price: "Rent Package per Day",
      desc: "Professional DSLR package including: Camera Body, 16-35mm Lens, 24-105mm Lens, 70-200mm Zoom Lens, 50mm Prime Lens, MattBox, Flexy Reflector, 2 Lights, Lapel Mic, Tripod, Camera Assistant",
      img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Canon 5D Mark 3 Camera Full Kit",
      price: "₹8,500 / Day",
      desc: "Complete HD camera package including: Camera Body, CP2 Lens Kit, 70-200mm Zoom Lens, Lilliput Monitor, MattBox, Flexy Reflector, 2 Lights, Lapel Mic, Camera Assistant, Tripod",
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Black Magic 4K Camera Kit",
      price: "Professional Rate",
      desc: "High-performance 4K cinema camera setup with professional accessories for film production.",
      img: "https://images.unsplash.com/photo-1512798743216-3c3e9e56e3c9?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "DJI Phantom 4K Drone",
      price: "Aerial Package Rate",
      desc: "Professional aerial cinematography drone with 4K camera capabilities for stunning overhead shots.",
      img: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "GoPro 4K Camera Full Kit",
      price: "Adventure Package Rate",
      desc: "Complete action camera setup with all accessories for sports, adventure, and POV filming.",
      img: "https://images.unsplash.com/photo-1520170350707-b2da5994d8fd?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Canon 5D Mark 3 HD Camera Kit",
      price: "Professional HD Package",
      desc: "HD camera package including: Canon 4 Lenses, Flexy Reflector, Camera Assistant, 2 Professional Lights",
      img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Canon DSLR 65D Camera Kit",
      price: "Basic Professional Package",
      desc: "Entry-level professional package including: Canon Camera with 2 Lenses, 2 Battery Chargers",
      img: "https://images.unsplash.com/photo-1552168324-d612d77725e3?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Professional Gimbal System",
      price: "Daily Rental",
      desc: "3-axis motorized gimbal for smooth camera movements and stabilization.",
      img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "DJI Osmo Pocket Camera",
      price: "Compact Camera Rental",
      desc: "Portable 3-axis gimbal camera for stable footage on the go.",
      img: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "RED MX Cinema Camera",
      price: "Premium Cinema Rate",
      desc: "Professional cinema camera system for high-end film production.",
      img: "https://images.unsplash.com/photo-1593069567131-53a0614dde1d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const accessoriesInventory = [
    {
      title: "Professional Lighting Kit",
      price: "Various Packages",
      desc: "Complete lighting setups including LED panels, fresnels, and softboxes",
      img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w-800"
    },
    {
      title: "Camera Slider System",
      price: "Daily Rental",
      desc: "Motorized and manual sliders for smooth tracking shots",
      img: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Flexy Reflector Kit",
      price: "Accessory Rental",
      desc: "Professional reflectors for perfect lighting control",
      img: "https://images.unsplash.com/photo-1548357519-8af7f6d0f0d8?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Professional Tripod System",
      price: "Various Models",
      desc: "Heavy-duty tripods and fluid heads for stable shooting",
      img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Wireless Lapel Microphone",
      price: "Audio Package",
      desc: "Professional wireless lavalier mic systems for clear audio",
      img: "https://images.unsplash.com/photo-1599661046286-309c5a2b37c9?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Canon Professional Lenses",
      price: "Lens Rental",
      desc: "Complete range of Canon EF and RF lenses for every need",
      img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Panasonic Video Camera",
      price: "Broadcast Package",
      desc: "Professional broadcast and ENG video camera systems",
      img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="bg-orange-50 min-h-screen relative overflow-x-hidden">
      
      {/* --- 3D BACKGROUND LAYER --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={1} />
          <Stars radius={100} depth={50} count={1000} factor={4} fade speed={1} color="#f97316" />
          
          <Suspense fallback={null}>
            <ScrollControls pages={6} damping={0.2}>
              <CameraShowcaseBG />
            </ScrollControls>
          </Suspense>
        </Canvas>
      </div>

      {/* --- UI CONTENT LAYER --- */}
      <div className="relative z-10">
        {/* HERO SECTION */}
        <section className="h-screen flex flex-col items-center justify-center pt-20 px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-orange-600 font-bold tracking-[0.5em] uppercase text-lg md:text-2xl mb-4 md:mb-6">Professional Camera Gear Rentals</h1>
          </motion.div>
          
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true}
            autoplay={{ delay: 3000 }}
            coverflowEffect={{ rotate: 30, stretch: 0, depth: 300, modifier: 1, slideShadows: false }}
            modules={[EffectCoverflow, Autoplay]}
            className="w-full max-w-5xl"
          >
            {rentalInventory.slice(0, 5).map((item, i) => (
              <SwiperSlide key={i} className="w-[300px] md:w-[450px]">
                <div className="bg-white/40 backdrop-blur-xl p-3 rounded-[3rem] border border-white shadow-2xl">
                  <img src={item.img} className="rounded-[2.5rem] w-full h-[350px] object-cover" alt="inventory" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* MAIN CAMERA KITS SECTION */}
        <div className="py-40 max-w-7xl mx-auto px-6 space-y-64">
          {rentalInventory.map((kit, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              key={i} 
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-20`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative bg-white/70 backdrop-blur-3xl p-4 rounded-[4rem] border border-white shadow-2xl">
                  <img src={kit.img} className="rounded-[3.5rem] w-full h-[500px] object-cover shadow-inner" alt={kit.title} />
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-6">
                <div className="h-1.5 w-20 bg-orange-500 rounded-full"></div>
                <h2 className="text-5xl font-black text-slate-900 uppercase">{kit.title}</h2>
                <p className="text-orange-600 text-3xl font-black tracking-tighter">{kit.price}</p>
                <p className="text-slate-700 text-xl leading-relaxed font-medium">{kit.desc}</p>
                <div className="pt-8">
                  <div className="bg-white p-8 rounded-3xl shadow-xl border border-orange-100 inline-block">
                    <p className="text-[10px] mt-4 text-slate-400 font-bold tracking-[0.2em] text-center uppercase">Managed by Byte Bridge Enterprises</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ACCESSORIES SECTION */}
        <section className="py-40 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h1 className="text-orange-600 font-bold tracking-[0.5em] uppercase text-xs mb-4">Additional Equipment</h1>
            <h2 className="text-slate-900 text-6xl md:text-7xl font-black mb-8 uppercase tracking-tighter">
              Accessories & Support Gear
            </h2>
            <div className="h-1.5 w-40 bg-orange-500 rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {accessoriesInventory.map((item, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                key={i}
                className="bg-white/70 backdrop-blur-xl p-8 rounded-[3rem] border border-white shadow-2xl"
              >
                <div className="mb-6">
                  <img src={item.img} className="rounded-[2rem] w-full h-[250px] object-cover shadow-inner" alt={item.title} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-3">{item.title}</h3>
                <p className="text-orange-600 text-xl font-black mb-4">{item.price}</p>
                <p className="text-slate-700 mb-6">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PARTNER BRANDS (BEFORE FINAL GLOBAL FOOTER) */}
        <div className="py-24 text-center">
            <h4 className="text-slate-400 font-bold tracking-[0.5em] uppercase text-[10px] mb-8">Official Rental Partners</h4>
            <div className="flex flex-wrap justify-center gap-10 opacity-30 grayscale px-6">
               <span className="text-2xl font-black italic">CANON</span>
               <span className="text-2xl font-black italic">RED</span>
               <span className="text-2xl font-black italic">ARRI</span>
               <span className="text-2xl font-black italic">SONY</span>
               <span className="text-2xl font-black italic">DJI</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Rentals;
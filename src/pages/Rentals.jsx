import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useScroll, ScrollControls, Stars, PerspectiveCamera, useTexture } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Mail, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Assets
import images from '../assets/images';
import bg3DImage from '../assets/3dimg2.png';
import heroVideo from "../assets/cameravideo.mp4";

// ⭐ Universal navigation helper
const useGoTopNavigate = () => {
  const navigate = useNavigate();

  return (path) => {
    navigate(path);
    // Scroll reset
    window.scrollTo({ top: 0, left: 0 });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };
};

// --- 3D BACKGROUND ---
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

    // Subtle scale pulsing (60% of viewport)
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
      <meshBasicMaterial map={texture} transparent opacity={0.8}/>
    </mesh>
  );
};

// --- FLOATING MOBILE BAR ---
const FloatingContactButton = () => {
  const go = useGoTopNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-4 flex justify-between items-center md:hidden">
      <button 
        onClick={() => go('/contact')}
        className="flex-1 text-center flex flex-col items-center"
      >
        <Phone size={20} className="text-orange-600 mb-1" />
        <span className="text-xs font-medium text-gray-700">Call</span>
      </button>
      <button 
        onClick={() => go('/contact')}
        className="flex-1 text-center flex flex-col items-center"
      >
        <MessageSquare size={20} className="text-orange-600 mb-1" />
        <span className="text-xs font-medium text-gray-700">Chat</span>
      </button>
      <button 
        onClick={() => go('/contact')}
        className="flex-1 text-center flex flex-col items-center"
      >
        <Mail size={20} className="text-orange-600 mb-1" />
        <span className="text-xs font-medium text-gray-700">Email</span>
      </button>
      <button
        onClick={() => go('/payments')}
        className="flex-1 text-center flex flex-col items-center"
      >
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mb-1">
          <CreditCard size={18} className="text-white" />
        </div>
        <span className="text-xs font-medium text-gray-700">Payment</span>
      </button>
    </div>
  );
};

const Rentals = () => {
  const go = useGoTopNavigate();

  const rentalInventory = [
    {
      title: "3D Camera Image 1",
      price: "Custom Quotation",
      desc: "Advanced 3D imaging camera for immersive content creation.",
      img: images.img3d1
    },
    {
      title: "3D Camera Image 2",
      price: "Premium Rate",
      desc: "High-end 3D camera system for professional 3D filming.",
      img: images.img3d2
    },
    {
      title: "ARRI Camera",
      price: "Premium Corporate Rate",
      desc: "Legendary ARRI camera with exceptional color science for cinema production.",
      img: images.arricamera
    },
    {
      title: "Black Magic 8K Camera",
      price: "Professional Rate",
      desc: "Cinema-grade 8K camera with exceptional dynamic range.",
      img: images.blackmagic8k
    },
    {
      title: "Professional Camera",
      price: "₹8,500 / Day",
      desc: "Versatile professional camera for various shooting scenarios.",
      img: images.camera
    },
    {
      title: "Camera Store Display",
      price: "Exhibition Rate",
      desc: "Complete camera store setup for exhibitions and displays.",
      img: images.camerstore
    },
    {
      title: "Canon Camera",
      price: "Standard Rental",
      desc: "Reliable Canon camera for photography and videography.",
      img: images.canon
    },
    {
      title: "Canon 1 Series",
      price: "Premium Rate",
      desc: "Flagship Canon 1 series camera for professional photographers.",
      img: images.canon1
    },
    {
      title: "Canon 5D Camera",
      price: "₹10,000 / Day",
      desc: "Classic Canon 5D camera loved by photographers worldwide.",
      img: images.canon5dcamera
    },
    {
      title: "Canon 5D Full Kit",
      price: "Complete Package Rate",
      desc: "Complete Canon 5D kit with all essential accessories.",
      img: images.canon5dcamerafullkit
    },
    {
      title: "Canon Full Kit",
      price: "Professional Package",
      desc: "Comprehensive Canon camera kit with multiple lenses and accessories.",
      img: images.canonfullkit
    },
    {
      title: "Canon SLR Camera",
      price: "Basic Rental",
      desc: "Traditional Canon SLR camera for photography enthusiasts.",
      img: images.canonslrcmera
    },
    {
      title: "DJI Phantom 4K Drone",
      price: "Aerial Package Rate",
      desc: "Professional aerial cinematography drone with 4K camera capabilities.",
      img: images.djp4kdrone
    },
    {
      title: "Gimbal System",
      price: "Daily Rental",
      desc: "3-axis motorized gimbal for smooth camera stabilization.",
      img: images.gimblessystem
    },
    {
      title: "GoPro Camera",
      price: "Adventure Package Rate",
      desc: "Action camera for sports and adventure filming.",
      img: images.goprocamera
    },
    {
      title: "Professional Microphone",
      price: "Audio Package",
      desc: "High-quality microphone for professional audio recording.",
      img: images.microphone
    },
    {
      title: "Pocket Camera",
      price: "Compact Rental",
      desc: "Portable camera for on-the-go filming.",
      img: images.pocketcamera
    },
    {
      title: "RED Cinema Camera",
      price: "Premium Cinema Rate",
      desc: "Professional RED cinema camera for high-end film production.",
      img: images.redkamera
    },
    {
      title: "Camera Slider System",
      price: "Daily Rental",
      desc: "Professional slider for smooth tracking shots.",
      img: images.slidercamera
    },
    {
      title: "Sony Camera",
      price: "Professional Rate",
      desc: "Advanced Sony camera with excellent video capabilities.",
      img: images.sony
    }
  ];

  const accessoriesInventory = [
    {
      title: "Professional Lighting Kit",
      price: "Various Packages",
      desc: "Complete lighting setups including LED panels, fresnels, and softboxes",
      img: images.camera
    },
    {
      title: "Camera Slider System",
      price: "Daily Rental",
      desc: "Motorized and manual sliders for smooth tracking shots",
      img: images.slidercamera
    },
    {
      title: "Flexy Reflector Kit",
      price: "Accessory Rental",
      desc: "Professional reflectors for perfect lighting control",
      img: images.camerstore
    },
    {
      title: "Professional Tripod System",
      price: "Various Models",
      desc: "Heavy-duty tripods and fluid heads for stable shooting",
      img: images.canonfullkit
    },
    {
      title: "Wireless Lapel Microphone",
      price: "Audio Package",
      desc: "Professional wireless lavalier mic systems for clear audio",
      img: images.microphone
    },
    {
      title: "Canon Professional Lenses",
      price: "Lens Rental",
      desc: "Complete range of Canon EF and RF lenses for every need",
      img: images.canon1
    },
    {
      title: "Panasonic Video Camera",
      price: "Broadcast Package",
      desc: "Professional broadcast and ENG video camera systems",
      img: images.camera
    }
  ];

  return (
    <div className="bg-white min-h-screen relative overflow-x-hidden">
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
        <section className="relative h-screen w-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/40"></div>

          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="max-w-4xl mx-auto"
            >
              <h1 className="text-white font-bold tracking-[0.5em] uppercase text-lg md:text-3xl mb-6">
                Professional Camera Gear Rentals
              </h1>
              
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => go('/contact')}
                className="mt-8 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300"
              >
                Contact Us for Rental Inquiry
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* MAIN CAMERA KITS SECTION */}
        <div className="py-20 md:py-40 max-w-7xl mx-auto px-4 md:px-6 space-y-20 md:space-y-64">
          {rentalInventory.map((kit, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              key={i} 
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-20`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative bg-white p-4 rounded-3xl md:rounded-[4rem] border border-white shadow-2xl flex items-center justify-center h-[300px] md:h-[500px] overflow-hidden">
                  <img
                    src={kit.img}
                    className="rounded-2xl md:rounded-[3.5rem] max-h-full max-w-full object-contain shadow-inner transition-transform duration-500 hover:scale-110"
                    alt={kit.title}
                  />
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-4 md:space-y-6 bg-white/85 backdrop-blur-md p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-xl">
                <div className="h-1.5 w-20 bg-orange-500 rounded-full"></div>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase">{kit.title}</h2>
                <p className="text-orange-600 text-xl md:text-3xl font-black tracking-tighter">{kit.price}</p>
                <p className="text-slate-700 text-base md:text-xl leading-relaxed font-medium">{kit.desc}</p>
                
                <button
                  onClick={() => go('/contact')}
                  className="mt-4 bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition-colors duration-300"
                >
                  Inquire Now
                </button>
                
                <div className="pt-6 md:pt-8">
                  <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl border border-orange-100 inline-block">
                    <p className="text-[10px] mt-2 md:mt-4 text-slate-400 font-bold tracking-[0.2em] text-center uppercase">
                      Managed by Byte Bridge Enterprises
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ACCESSORIES SECTION */}
        <section className="py-20 md:py-40 max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-20"
          >
            <h1 className="text-orange-600 font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-xs mb-4">
              Additional Equipment
            </h1>
            <h2 className="text-slate-900 text-4xl md:text-7xl font-black mb-6 md:mb-8 uppercase tracking-tighter">
              Accessories & Support Gear
            </h2>
            <div className="h-1.5 w-20 md:w-40 bg-orange-500 rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
            {accessoriesInventory.map((item, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                key={i}
                className="bg-white/70 backdrop-blur-xl p-6 md:p-8 rounded-2xl md:rounded-[3rem] border border-white shadow-2xl"
              >
                <div className="mb-4 md:mb-6">
                  <img
                    src={item.img}
                    className="rounded-xl md:rounded-[2rem] w-full h-[200px] md:h-[250px] object-contain shadow-inner"
                    alt={item.title}
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 md:mb-3">{item.title}</h3>
                <p className="text-orange-600 text-lg md:text-xl font-black mb-3 md:mb-4">{item.price}</p>
                <p className="text-slate-700 text-sm md:text-base mb-4 md:mb-6">{item.desc}</p>
                
                <button
                  onClick={() => go('/contact')}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-full font-medium hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
                >
                  Contact for Details
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FINAL CONTACT & PAYMENT BUTTONS SECTION */}
        <section className="py-16 md:py-24 px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-orange-50 to-white p-8 md:p-12 rounded-3xl md:rounded-[4rem] shadow-2xl border border-orange-100"
            >
              <div className="text-center mb-10 md:mb-16">
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto">
                  Contact us for rental inquiries or proceed directly to secure payment for your selected gear.
                </p>
              </div>

              <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => go('/contact')}
                  className="group w-full md:w-auto min-w-[280px] bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-5 md:py-6 rounded-2xl md:rounded-[2rem] font-bold text-lg md:text-xl shadow-xl hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 flex items-center justify-center gap-4"
                >
                  <Phone size={28} className="group-hover:scale-110 transition-transform duration-300" />
                  <span>Contact Us for Inquiry</span>
                </motion.button>

                <div className="md:hidden text-slate-400 font-semibold">OR</div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => go('/payments')}
                  className="group w-full md:w-auto min-w-[280px] bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-5 md:py-6 rounded-2xl md:rounded-[2rem] font-bold text-lg md:text-xl shadow-xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-4"
                >
                  <CreditCard size={28} className="group-hover:scale-110 transition-transform duration-300" />
                  <span>Proceed to Payment</span>
                </motion.button>
              </div>

              <div className="mt-10 md:mt-16 text-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div className="bg-white p-6 rounded-2xl border border-orange-100">
                    <h4 className="text-slate-900 font-bold text-lg mb-3">Contact Us</h4>
                    <p className="text-slate-600 text-sm">
                      Get personalized quotes, discuss custom packages, and speak with our rental experts.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-blue-100">
                    <h4 className="text-slate-900 font-bold text-lg mb-3">Secure Payment</h4>
                    <p className="text-slate-600 text-sm">
                      Safe and secure payment gateway for instant booking confirmation.
                    </p>
                  </div>
                </div>
                
                <p className="text-slate-500 text-sm mt-8 max-w-2xl mx-auto">
                  All rentals include insurance, delivery options, and 24/7 technical support.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PARTNER BRANDS */}
        <div className="py-16 md:py-24 text-center px-4">
          <h4 className="text-slate-400 font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[10px] mb-6 md:mb-8">
            Official Rental Partners
          </h4>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 opacity-30 grayscale">
            <span className="text-xl md:text-2xl font-black italic">CANON</span>
            <span className="text-xl md:text-2xl font-black italic">RED</span>
            <span className="text-xl md:text-2xl font-black italic">ARRI</span>
            <span className="text-xl md:text-2xl font-black italic">SONY</span>
            <span className="text-xl md:text-2xl font-black italic">DJI</span>
          </div>
        </div>
      </div>

      <FloatingContactButton />
    </div>
  );
};

export default Rentals;
import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useScroll, ScrollControls, Stars, PerspectiveCamera, useTexture } from '@react-three/drei';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { motion } from 'framer-motion';

// --- Assets Import ---
import images from '../assets/images'; // Import your images.js file
import bg3DImage from '../assets/3dimg2.png';
import heroVideo from "../assets/cameravideo.mp4";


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
      img: images.camera // You can replace with appropriate image from your collection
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
      img: images.camerstore // You can replace with appropriate image
    },
    {
      title: "Professional Tripod System",
      price: "Various Models",
      desc: "Heavy-duty tripods and fluid heads for stable shooting",
      img: images.canonfullkit // You can replace with appropriate image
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
      img: images.canon1 // You can replace with appropriate image
    },
    {
      title: "Panasonic Video Camera",
      price: "Broadcast Package",
      desc: "Professional broadcast and ENG video camera systems",
      img: images.camera // You can replace with appropriate image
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
      {/* HERO VIDEO SECTION */}
<section className="relative h-screen w-full overflow-hidden">

  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute top-0 left-0 w-full h-full object-cover"
  >
    <source src={heroVideo} type="video/mp4" />
  </video>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Hero Text */}
  <div className="relative z-10 flex items-center justify-center h-full text-center px-4">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
    >
      <h1 className="text-white font-bold tracking-[0.5em] uppercase text-lg md:text-3xl mb-6">
        Professional Camera Gear Rentals
      </h1>
    </motion.div>
  </div>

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
               <div className="relative bg-white
 p-4 rounded-[4rem] border border-white shadow-2xl flex items-center justify-center h-[500px] overflow-hidden">
  <img
    src={kit.img}
    className="rounded-[3.5rem] max-h-full max-w-full object-contain shadow-inner transition-transform duration-500 hover:scale-110"
    alt={kit.title}
  />
</div>

              </div>

              <div className="w-full md:w-1/2 space-y-6 bg-white/85 backdrop-blur-md p-10 rounded-3xl shadow-xl">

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
  <img
    src={item.img}
    className="rounded-[2rem] w-full h-[250px] object-contain shadow-inner"
    alt={item.title}
  />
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
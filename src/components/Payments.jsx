import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float, RoundedBox, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// ---------- Razorpay Loader ----------
const loadRazorpay = () =>
  new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

// --- 3D REAL-TIME PAYMENT CARD MODEL ---
const FloatingCard = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.cos(t / 2) / 8;
    meshRef.current.rotation.y = Math.sin(t / 4) / 4;
    meshRef.current.position.y = Math.sin(t / 1.5) / 10;
  });

  return (
    <group>
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.8}>
        <RoundedBox ref={meshRef} args={[3.6, 2.1, 0.12]} radius={0.12} smoothness={4}>
          <meshStandardMaterial 
            color="#f97316" 
            metalness={0.8} 
            roughness={0.2} 
            emissive="#f97316" 
            emissiveIntensity={0.1}
          />
        </RoundedBox>
        
        {/* Holographic Chip detail */}
        <mesh position={[-1.1, 0.3, 0.08]}>
          <planeGeometry args={[0.5, 0.35]} />
          <meshStandardMaterial color="#fbbf24" metalness={1} roughness={0.1} />
        </mesh>

        {/* Card Number Lines (Visual effect) */}
        <mesh position={[0, -0.4, 0.08]}>
          <planeGeometry args={[2.5, 0.05]} />
          <meshBasicMaterial color="white" transparent opacity={0.3} />
        </mesh>

        {/* Contactless payment symbol */}
        <mesh position={[1.2, 0.4, 0.08]}>
          <ringGeometry args={[0.1, 0.15, 16]} />
          <meshStandardMaterial color="white" metalness={0.9} roughness={0.2} emissive="white" emissiveIntensity={0.2} />
        </mesh>
      </Float>
      <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4.5} />
    </group>
  );
};

const Payments = () => {

  // ---------- HANDLE PAYMENT ----------
  const handlePayment = async () => {
    const loaded = await loadRazorpay();
    if (!loaded) {
      alert("Razorpay SDK failed to load. Please check your connection.");
      return;
    }

    const options = {
      key: "rzp_live_SEq1TFQznYZsVP",   // Live Razorpay key
      amount: 50000,                     // ₹500
      currency: "INR",
      name: "DaivaSankalpam",
      description: "Astrology & Event Services",
      image: "https://daivasankalpam.in/logo.png", // Add your logo URL here

      handler: function (response) {
        alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
        console.log("Payment Response:", response);
        
        // Optional: Redirect to success page
        // window.location.href = `/payment-success?id=${response.razorpay_payment_id}`;
      },

      prefill: {
        name: "",
        email: "",
        contact: ""
      },

      notes: {
        address: "Byte Bridge Enterprises",
        purpose: "DaivaSankalpam Services"
      },

      theme: {
        color: "#f97316"
      },

      modal: {
        ondismiss: function() {
          console.log("Payment cancelled by user");
        }
      }
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Razorpay Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const gateways = [
    { name: "PhonePe", desc: "Cards & UPI", color: "border-purple-100" },
    { name: "Razorpay", desc: "Multi-payment Support", color: "border-blue-100" },
    { name: "Cashfree", desc: "Instant Settlements", color: "border-emerald-100" }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-0 flex flex-col overflow-x-hidden">
      
      {/* MAIN PAYMENT SECTION */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-grow">
        
        {/* LEFT: THREE.JS 3D ANIMATION */}
        <div className="h-[400px] md:h-[550px] relative cursor-grab active:cursor-grabbing">
          <div className="absolute inset-0 z-0">
            <Canvas shadows>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <ambientLight intensity={0.8} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" />
              <pointLight position={[-10, -10, -10]} intensity={1} color="#f97316" />
              <Suspense fallback={null}>
                <FloatingCard />
              </Suspense>
            </Canvas>
          </div>
          
          <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.5 }}
              className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em]"
            >
              Interactive 3D Secure Terminal
            </motion.p>
          </div>
        </div>

        {/* RIGHT: PAYMENT INTERFACE */}
        <div className="py-10">
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 rounded-[3.5rem] shadow-2xl border border-orange-50 relative overflow-hidden"
          >
            {/* Design Element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-[5rem] -z-10" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-orange-50 rounded-tr-[3rem] -z-10" />

            <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-1">
              Payment <span className="text-orange-600">Portal</span>
            </h1>
            <p className="text-slate-400 font-bold text-[11px] uppercase tracking-widest mb-10">
              Reliable & Secure Transactions
            </p>

            {/* GATEWAY OPTIONS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {gateways.map((g, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -2 }}
                  className={`p-4 rounded-2xl border-2 ${g.color} bg-white transition-all hover:border-orange-200 hover:shadow-lg`}
                >
                  <p className="font-black text-slate-800 text-[11px] uppercase leading-none">{g.name}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase mt-2 leading-none">{g.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* AMOUNT SELECTOR */}
            <div className="mb-6">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-3">
                Select Amount
              </p>
              <div className="flex flex-wrap gap-2">
                {[500, 1000, 2500, 5000].map((amt) => (
                  <button
                    key={amt}
                    className="px-4 py-2 border-2 border-slate-100 rounded-xl text-xs font-black hover:border-orange-400 hover:bg-orange-50 transition-all"
                  >
                    ₹{amt}
                  </button>
                ))}
                <button className="px-4 py-2 border-2 border-slate-100 rounded-xl text-xs font-black hover:border-orange-400">
                  Custom
                </button>
              </div>
            </div>

            {/* PAYMENT BOX */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl shadow-xl">
                <button 
                  onClick={handlePayment}
                  className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-5 rounded-2xl transition-all duration-300 tracking-[0.2em] uppercase text-sm active:scale-95 shadow-lg shadow-orange-600/20 hover:shadow-orange-600/40"
                >
                  Pay Now • ₹500
                </button>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-[11px] text-orange-400 font-black text-center uppercase tracking-tighter leading-relaxed">
                    Byte Bridge Enterprises – For DaivaSankalpam Services
                  </p>
                  <p className="text-[9px] text-white/30 font-bold text-center uppercase mt-1">
                    (Use this for all billing queries & disputes)
                  </p>
                </div>
              </div>

              {/* UPI NOTES */}
              <div className="bg-white border-2 border-dashed border-slate-100 p-6 rounded-3xl text-center">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-3 text-center">
                  Supported UPI Apps
                </p>
                <div className="flex justify-center gap-4 text-slate-900 font-black text-[10px] uppercase opacity-40">
                  <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM</span>
                </div>
                <p className="mt-4 text-[10px] text-orange-600 font-black italic">
                  * UPI QR available on direct request
                </p>
              </div>

              {/* SECURITY BADGE */}
              <div className="flex items-center justify-center gap-2 text-[8px] text-slate-400 font-black uppercase tracking-widest">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>256-bit SSL Secured</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- SITE FOOTER (GST & Legal info) --- */}
      <footer className="bg-white border-t border-orange-100 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center space-y-10">
            
            {/* LEGAL LINKS */}
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">
              <Link to="/privacy" className="hover:text-orange-600 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-orange-600 transition-colors">Terms of Service</Link>
              <Link to="/refund" className="hover:text-orange-600 transition-colors">Refund Policy</Link>
              <Link to="/disclaimer" className="hover:text-orange-600 transition-colors">Disclaimer</Link>
            </div>

            <div className="w-16 h-1 bg-orange-200 rounded-full" />

            {/* BRAND & GST */}
            <div className="space-y-3">
              <h3 className="text-slate-900 font-black text-xl tracking-tighter uppercase">
                © 2026 DAIVA <span className="text-orange-600">SANKALPAM</span>
              </h3>
              <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">
                A Brand of <span className="text-slate-800">Byte Bridge Enterprises</span>
              </p>
              <div className="inline-block bg-slate-100 px-5 py-2 rounded-xl">
                <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest">
                  GSTIN: 29ABFFB957M1ZN
                </p>
              </div>
            </div>

            <p className="max-w-2xl text-[9px] text-slate-400 font-bold uppercase leading-loose tracking-widest">
              DaivaSankalpam provides Vedic, Event, and Rental services under the corporate umbrella of Byte Bridge Enterprises. 
              All transactions are secure and subject to our standard terms. For payment support, contact billing@byebridge.in
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Payments;
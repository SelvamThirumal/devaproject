import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- 3D Background Element ---
const AbstractLegalShape = () => {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.z = t * 0.1;
  });

  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={2.5}>
        <MeshDistortMaterial
          color="#f97316"
          speed={2}
          distort={0.3}
          radius={1}
          emissive="#ea580c"
          emissiveIntensity={0.1}
          transparent
          opacity={0.6}
        />
      </Sphere>
    </Float>
  );
};

const Legal = () => {
  const legalPages = [
    {
      title: "Privacy Policy",
      path: "/privacy-policy",
      description: "How we protect your personal information and data security",
      icon: "🔒"
    },
    {
      title: "Terms & Conditions",
      path: "/terms",
      description: "Rules and guidelines for using our services",
      icon: "📋"
    },
    {
      title: "Refund Policy",
      path: "/refund",
      description: "Our refund, cancellation and payment guidelines",
      icon: "💸"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white relative overflow-hidden selection:bg-orange-500 selection:text-white">
      
      {/* THREE.JS BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <AbstractLegalShape />
          </Suspense>
        </Canvas>
      </div>

      {/* HEADER */}
      <div className="relative w-full min-h-[40vh] flex items-center justify-center bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-transparent to-amber-500/5" />
        
        <div className="relative z-10 text-center px-4 md:px-8 w-full pt-24">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tighter uppercase mb-6"
          >
            LEGAL <span className="text-orange-600">PORTAL</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 font-medium max-w-3xl mx-auto mb-10"
          >
            Transparent Policies • Secure Transactions • Trusted Services
          </motion.p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-orange-600 text-white px-8 py-3 rounded-full font-black uppercase tracking-widest text-sm">
              GSTIN: 29ABFFB957M1ZN
            </div>
            <div className="bg-slate-900 text-white px-8 py-3 rounded-full font-black uppercase tracking-widest text-sm">
              Byte Bridge Enterprises
            </div>
          </div>
        </div>
      </div>

      {/* LEGAL PAGES GRID */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <h2 className="text-4xl font-black text-slate-900 text-center mb-12">
          Our Legal Documents
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {legalPages.map((page, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link
                to={page.path}
                className="block bg-white rounded-3xl p-8 shadow-xl border border-orange-100 hover:shadow-2xl hover:border-orange-300 transition-all duration-300 hover:-translate-y-2 h-full"
              >
                <div className="text-5xl mb-6">{page.icon}</div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-orange-600 transition-colors">
                  {page.title}
                </h3>
                <p className="text-slate-600 mb-6">
                  {page.description}
                </p>
                <div className="flex items-center text-orange-600 font-bold">
                  <span>View Details</span>
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* GENERAL INFO */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-white">
          <h3 className="text-3xl font-black mb-6">General Legal Information</h3>
          <div className="space-y-6">
            <p><strong>DaivaSankalpam</strong> is a service brand operated by <strong>Byte Bridge Enterprises</strong>, a GST registered partnership firm in India.</p>
            <p>All services are provided under the legal entity Byte Bridge Enterprises.</p>
            <p>For any legal inquiries, please contact: legal@daivasankalpam.com</p>
            <div className="mt-8 p-6 bg-white/10 rounded-2xl">
              <h4 className="text-xl font-bold mb-4">Payment Processing Partner</h4>
              <p>We use <strong>Razorpay</strong> as our secure payment gateway for all online transactions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legal;
import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from "react-router-dom";
import { FileText, RefreshCw, Lock } from 'lucide-react';

// 3D Shape
const AbstractLegalShape = () => {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.z = t * 0.1;
  });

  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={2.8}>
        <MeshDistortMaterial
          color="#f97316"
          speed={2}
          distort={0.35}
          emissive="#ea580c"
          emissiveIntensity={0.15}
          transparent
          opacity={0.6}
        />
      </Sphere>
    </Float>
  );
};

export default function Legal() {

  const legalPages = [
    {
      title: "Privacy Policy",
      path: "/privacy-policy",
      description: "How we protect your personal information and data security",
      icon: <Lock className="w-12 h-12" />
    },
    {
      title: "Terms & Conditions",
      path: "/terms",
      description: "Rules and guidelines for using our services",
      icon: <FileText className="w-12 h-12" />
    },
    {
      title: "Refund Policy",
      path: "/refund",
      description: "Our refund, cancellation and payment guidelines",
      icon: <RefreshCw className="w-12 h-12" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50 relative overflow-hidden">

      {/* 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.9} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <AbstractLegalShape />
          </Suspense>
        </Canvas>
      </div>

      {/* Header */}
      <div className="relative z-10 text-center pt-36 md:pt-44 px-4 md:px-8">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6
                     bg-gradient-to-r from-orange-500 to-amber-500
                     bg-clip-text text-transparent"
        >
          LEGAL PORTAL
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto"
        >
          Transparent Policies • Secure Transactions • Trusted Services
        </motion.p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {legalPages.map((page, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -10 }}
              className="backdrop-blur-lg bg-white/70 border border-white/40
                         rounded-3xl p-8 shadow-xl flex flex-col
                         hover:shadow-2xl transition-all duration-300"
            >

              <div className="text-orange-600 mb-6 flex justify-center transform transition-transform group-hover:scale-110">
                <div className="p-4 bg-orange-100 rounded-2xl shadow-inner">
                  {page.icon}
                </div>
              </div>

              <h3 className="text-2xl font-black text-center mb-4 text-slate-800">
                {page.title}
              </h3>

              <p className="text-slate-600 text-center flex-grow">
                {page.description}
              </p>

              <Link
                to={page.path}
                className="mt-6 text-center bg-gradient-to-r from-orange-500 to-orange-600
                           text-white py-3 rounded-xl font-bold
                           shadow-lg hover:shadow-orange-400/40
                           hover:scale-105 active:scale-95
                           transition-all duration-300"
              >
                View Details
              </Link>

            </motion.div>
          ))}

        </div>
      </div>

    </div>
  );
}

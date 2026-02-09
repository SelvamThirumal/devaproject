import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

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

// --- Reusable Section Component ---
const LegalSection = ({ id, title, children, highlight = false }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className={`p-8 md:p-12 rounded-[2.5rem] border transition-all duration-500 hover:shadow-2xl mb-10 ${
      highlight 
      ? 'bg-slate-900 text-white border-slate-800 shadow-orange-500/10' 
      : 'bg-white/80 backdrop-blur-md border-orange-100 shadow-xl'
    }`}
  >
    <h2 className={`text-2xl font-black uppercase tracking-tighter mb-6 ${highlight ? 'text-orange-500' : 'text-slate-900'}`}>
      {title}
    </h2>
    <div className={`space-y-4 text-sm md:text-base leading-relaxed font-medium ${highlight ? 'text-slate-300' : 'text-slate-600'}`}>
      {children}
    </div>
  </motion.section>
);

const Legal = () => {
  const { hash } = useLocation();

  // Scroll to section logic when clicking from Footer
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col pt-32 pb-20 relative overflow-hidden selection:bg-orange-500 selection:text-white">

      
      {/* THREE.JS BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <AbstractLegalShape />
          </Suspense>
        </Canvas>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter uppercase"
          >
            Legal <span className="text-orange-600">Framework</span>
          </motion.h1>
          <p className="mt-4 text-slate-400 font-bold text-xs uppercase tracking-[0.5em]">Byte Bridge Enterprises • DaivaSankalpam</p>
        </div>

        {/* 1. LEGAL CLARITY */}
        <LegalSection title="Legal Clarity" highlight={true}>
          <p>DaivaSankalpam is a service brand operated by <strong>Byte Bridge Enterprises</strong>, a GST registered partnership firm in India.</p>
          <p>All services are provided under the legal entity Byte Bridge Enterprises.</p>
          <div className="mt-6 inline-block bg-orange-600 text-white px-6 py-2 rounded-xl text-xs font-black tracking-widest">
            GSTIN: 29ABFFB957M1ZN
          </div>
        </LegalSection>

        {/* 2. PRIVACY POLICY */}
        <LegalSection id="privacy" title="Privacy Policy">
          <p>We respect your privacy and are committed to protecting your personal information.</p>
          <p>Any information shared by you will be kept strictly confidential and will not be disclosed to any third party without your consent, except where required by law.</p>
        </LegalSection>

        {/* 3. TERMS & CONDITIONS */}
        <LegalSection id="terms" title="Terms & Conditions">
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="text-orange-500 font-bold">●</span>
              <span>All services are provided based on astrology, traditional beliefs, and customary practices.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500 font-bold">●</span>
              <span>Results may vary from person to person and are not guaranteed.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500 font-bold">●</span>
              <span>Event charges are not fixed and may differ based on event type, scale, customization, venue, date availability, and astrological requirements.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500 font-bold">●</span>
              <span>The final cost will be shared with the client prior to confirmation, and services will commence only after acceptance of the quoted amount and payment confirmation.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-orange-500 font-bold">●</span>
              <span>A refundable security deposit may be applicable for camera and equipment rentals.</span>
            </li>
          </ul>
        </LegalSection>

        {/* 4. REFUND POLICY */}
        <LegalSection id="refund" title="Refund Policy" highlight={true}>
          <p className="text-xl font-bold italic text-white mb-4">"Once a service has been initiated, payments are non-refundable."</p>
          <p>Cancellations or refunds may be considered only in exceptional circumstances, at the sole discretion of the management.</p>
        </LegalSection>

        {/* 5. DISCLAIMER */}
        <LegalSection title="Disclaimer">
          <div className="space-y-6">
            <p><strong>Astrology & Spiritual:</strong> Services are provided based on traditional beliefs, experience, and customary practices. Results may vary from person to person and are not guaranteed.</p>
            <p><strong>Event Management:</strong> While every effort is made to deliver services professionally and on time, DaivaSankalpam shall not be held responsible for delays, changes, or issues arising due to factors beyond our control.</p>
            <p><strong>Rentals:</strong> DaivaSankalpam is not responsible for any damage, loss, or misuse of rented equipment during the rental period unless explicitly agreed otherwise in writing.</p>
          </div>
        </LegalSection>

        {/* 6. RENTAL AGREEMENT */}
        <LegalSection title="1. Camera & Equipment Rental Agreement">
          <p className="font-bold text-slate-800 border-l-4 border-orange-500 pl-4 mb-4">
            This agreement is between DaivaSankalpam (a brand of Byte Bridge Enterprises) and the Client.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <li>• Subject to availability.</li>
            <li>• Use responsibly and for lawful purposes.</li>
            <li>• Client responsible for loss, theft, or damage.</li>
            <li>• Must return in the same condition.</li>
            <li>• Right to charge replacement costs in case of loss.</li>
            <li>• Security deposit required prior to handover.</li>
          </ul>
        </LegalSection>

        {/* 7. EVENT AGREEMENT */}
        <LegalSection title="2. Event Management Service Agreement" highlight={true}>
          <div className="space-y-4">
            <p>Final quotation will be shared and confirmed before commencement of services.</p>
            <p>Services will begin only after payment confirmation.</p>
            <p>We may coordinate with third-party vendors; however, we are not responsible for delays caused by external factors.</p>
            <p>Any changes requested after confirmation may result in additional charges.</p>
          </div>
        </LegalSection>

        {/* 8. DAMAGE & LIABILITY */}
        <LegalSection title="3. Damage, Liability & Security Deposit Clause">
          <div className="space-y-4 italic">
            <p>Repair or replacement costs will be recovered from the client based on actual expenses incurred.</p>
            <p>A refundable security deposit, if collected, will be returned after verification of equipment condition.</p>
            <p>DaivaSankalpam shall not be liable for unforeseen circumstances such as weather conditions, venue restrictions, or force majeure events.</p>
          </div>
        </LegalSection>

      </div>
    </div>
  );
};

export default Legal;
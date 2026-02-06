import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

// --- Three.js Background Component ---
const Contact3D = () => {
  const mesh = useRef();
  useFrame((state) => {
    mesh.current.rotation.x = state.clock.getElapsedTime() * 0.3;
  });

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
      <Sphere ref={mesh} args={[1.2, 100, 100]} scale={2.5}>
        <MeshDistortMaterial
          color="#f97316"
          speed={3}
          distort={0.4}
          radius={1}
          emissive="#ea580c"
          emissiveIntensity={0.5}
        />
      </Sphere>
    </Float>
  );
};

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! We will get back to you soon.");
  };

  return (
    <div className="bg-[#fffcf9] min-h-screen pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* --- LEFT SIDE: INFO & 3D --- */}
        <div className="relative">
          {/* Three.js Canvas */}
          <div className="absolute -top-20 -left-20 w-[400px] h-[400px] z-0 opacity-40">
            <Canvas>
              <ambientLight intensity={1} />
              <Contact3D />
            </Canvas>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            className="relative z-10 space-y-12"
          >
            <div>
              <h1 className="text-6xl font-black text-slate-900 uppercase leading-none mb-4">
                Let's Start Your <br/> <span className="text-orange-600">Divine Journey</span>
              </h1>
              <p className="text-slate-500 font-medium text-lg max-w-md">
                Reach out to us for spiritual consultations, grand event planning, or premium camera rentals.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-orange-600 p-4 rounded-2xl text-white shadow-lg shadow-orange-200">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-1">Our Office</h4>
                  <p className="text-slate-600 font-medium">8, Navilunagar Main Road, Andrahalli, Bangalore-560091</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-lg">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-1">Call Us</h4>
                  <p className="text-slate-600 font-medium">+91 7022738588</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-lg">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-1">Email</h4>
                  <p className="text-slate-600 font-medium">anjankumarbytebridge@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-200">
              <p className="text-[10px] font-black tracking-[0.4em] text-slate-400 uppercase mb-2">Legal Information</p>
              <div className="flex gap-8">
                <div>
                  <p className="text-[11px] font-bold text-slate-900">GSTIN: 29ABFFB957M1ZN</p>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-orange-600 uppercase">Managed by Byte Bridge Enterprises</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: CONTACT FORM --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-10 md:p-16 rounded-[4rem] shadow-2xl border border-orange-50"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Your Name</label>
                <input type="text" placeholder="Eg. Rahul" required className="w-full bg-slate-50 border-none p-5 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Phone Number</label>
                <input type="tel" placeholder="+91" required className="w-full bg-slate-50 border-none p-5 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Service Required</label>
              <select className="w-full bg-slate-50 border-none p-5 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none font-bold text-slate-600">
                <option>Astrology & Rituals</option>
                <option>Marriage & Events</option>
                <option>Camera Rentals</option>
                <option>General Inquiry</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
              <textarea rows="4" placeholder="How can we help you?" required className="w-full bg-slate-50 border-none p-5 rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none"></textarea>
            </div>

            <button type="submit" className="w-full bg-orange-600 hover:bg-slate-900 text-white font-black py-6 rounded-2xl transition-all shadow-xl hover:shadow-orange-200 flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
              <Send size={18} /> Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
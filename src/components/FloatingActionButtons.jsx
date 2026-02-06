import React from 'react';
import { Instagram, MessageCircle, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingActionButtons = () => {
  const actions = [
    {
      icon: <Instagram size={28} className="drop-shadow-md" />,
      color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
      link: "https://instagram.com/daivasankalpam",
      label: "Instagram",
      shadow: "shadow-[0_10px_20px_rgba(238,42,123,0.3)]"
    },
    {
      icon: <MessageCircle size={28} className="drop-shadow-md fill-white/20" />,
      // Realistic WhatsApp Green Gradient
      color: "bg-gradient-to-b from-[#25D366] to-[#128C7E]",
      link: "https://wa.me/919876543210", 
      label: "WhatsApp",
      shadow: "shadow-[0_10px_20px_rgba(37,211,102,0.4)]"
    },
    {
      icon: <PhoneCall size={26} className="drop-shadow-md" />,
      color: "bg-gradient-to-b from-slate-800 to-slate-950",
      link: "tel:+919876543210",
      label: "Call Us",
      shadow: "shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
    }
  ];

  return (
    // "fixed" pottathala scroll pannaalum screen-la right side-la appadiyae otti irukkum
    <div className="fixed bottom-10 right-6 z-[999] flex flex-col gap-5">
      {actions.map((action, index) => (
        <div key={index} className="relative group flex items-center justify-end">
          
          {/* Tooltip Label - Side-la nalla premium-ah kaatum */}
          <span className="absolute right-20 bg-white text-slate-900 text-[11px] px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 font-black shadow-xl border border-slate-100 pointer-events-none translate-x-4 group-hover:translate-x-0 uppercase tracking-widest">
            {action.label}
          </span>

          <motion.a
            href={action.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: index * 0.1 
            }}
            whileHover={{ 
              scale: 1.1, 
              rotate: index === 1 ? [0, -10, 10, 0] : 0 // WhatsApp-ku mattum chinna shake effect
            }}
            whileTap={{ scale: 0.9 }}
            className={`
              ${action.color} ${action.shadow}
              text-white w-16 h-16 rounded-[1.5rem] 
              flex items-center justify-center 
              border border-white/30 
              cursor-pointer 
              relative overflow-hidden
            `}
          >
            {/* Glossy Overlay for Realistic Look */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none" />
            
            {/* Icon */}
            <div className="z-10 relative">
              {action.icon}
            </div>

            {/* Subtle Pulse Effect for WhatsApp (Realistic attention grabber) */}
            {index === 1 && (
              <span className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-20 pointer-events-none" />
            )}
          </motion.a>
        </div>
      ))}
    </div>
  );
};

export default FloatingActionButtons;
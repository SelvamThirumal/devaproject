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
     
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width="28"
      height="28"
      fill="white"
      className="drop-shadow-md"
    >
      <path d="M16.003 2.003c-7.732 0-14 6.268-14 14 0 2.468.645 4.876 1.872 7.005L2 30l7.208-1.86A13.93 13.93 0 0 0 16.003 30c7.732 0 14-6.268 14-14s-6.268-13.997-14-13.997zm0 25.41c-2.166 0-4.28-.566-6.144-1.64l-.44-.253-4.278 1.105 1.14-4.17-.286-.43a11.385 11.385 0 0 1-1.75-6.022c0-6.317 5.134-11.452 11.458-11.452 3.056 0 5.926 1.19 8.088 3.353a11.37 11.37 0 0 1 3.356 8.099c-.003 6.317-5.137 11.45-11.444 11.45zm6.278-8.59c-.343-.172-2.028-1-2.344-1.114-.316-.114-.547-.172-.778.172-.23.343-.893 1.114-1.095 1.343-.2.23-.402.257-.745.086-.343-.172-1.45-.534-2.762-1.704-1.02-.91-1.707-2.034-1.907-2.377-.2-.343-.021-.528.15-.7.154-.153.343-.402.515-.602.172-.2.23-.343.343-.572.114-.23.057-.43-.028-.602-.086-.172-.778-1.88-1.065-2.572-.28-.673-.566-.582-.778-.593l-.66-.012c-.23 0-.602.086-.916.43-.316.343-1.202 1.174-1.202 2.86s1.23 3.315 1.4 3.544c.172.23 2.418 3.693 5.86 5.18.818.353 1.456.563 1.953.72.82.26 1.566.223 2.156.135.658-.098 2.028-.83 2.316-1.63.287-.8.287-1.486.2-1.63-.086-.143-.316-.23-.66-.402z"/>
    </svg>
  ),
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
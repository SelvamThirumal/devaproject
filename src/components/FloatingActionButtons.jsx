import React from 'react';
import { Instagram, MessageCircle, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FloatingActionButtons = () => {
  const navigate = useNavigate();
  
  // Check if device is mobile
  const isMobile = () => {
    return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  };

  const actions = [
    {
      icon: <Instagram size={28} className="drop-shadow-md" />,
      color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
      link: "https://instagram.com/daivasankalpam",
      label: "Instagram",
      shadow: "shadow-[0_10px_20px_rgba(238,42,123,0.3)]",
      onClick: null // Use default link behavior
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
      link: "https://wa.me/917022738588",
      label: "WhatsApp",
      shadow: "shadow-[0_10px_20px_rgba(37,211,102,0.4)]",
      onClick: null // Use default link behavior
    },
    {
      icon: <PhoneCall size={26} className="drop-shadow-md" />,
      color: "bg-gradient-to-b from-slate-800 to-slate-950",
      link: "tel:+917022738588",
      label: "Call Us",
      shadow: "shadow-[0_10px_20px_rgba(0,0,0,0.3)]",
      onClick: (e) => {
        // On mobile, let the tel: link work normally
        if (isMobile()) {
          return; // Let default behavior (dial pad open)
        }
        
        // On desktop, navigate to contact page
        e.preventDefault();
        navigate('/contact');
        
        // Scroll to top after navigation
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
      }
    }
  ];

  return (
    <div className="fixed bottom-6 right-4 md:bottom-10 md:right-6 z-[999] flex flex-col gap-4 md:gap-5">
      {actions.map((action, index) => (
        <div key={index} className="relative group flex items-center justify-end">
          
          {/* Tooltip Label */}
          <span className="hidden md:block absolute right-20 bg-white text-slate-900 text-[11px] px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 font-black shadow-xl border border-slate-100 pointer-events-none translate-x-4 group-hover:translate-x-0 uppercase tracking-widest">
            {action.label}
          </span>

          {/* Mobile Tooltip Label */}
          <span className="md:hidden absolute right-16 bg-white text-slate-900 text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 font-bold shadow-lg border border-slate-100 pointer-events-none translate-x-4 group-hover:translate-x-0 uppercase tracking-wider">
            {action.label}
          </span>

          <motion.a
            href={action.link}
            target={action.label === "Instagram" || action.label === "WhatsApp" ? "_blank" : undefined}
            rel={action.label === "Instagram" || action.label === "WhatsApp" ? "noopener noreferrer" : undefined}
            onClick={action.onClick}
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
              rotate: index === 1 ? [0, -5, 5, 0] : 0
            }}
            whileTap={{ scale: 0.9 }}
            className={`
              ${action.color} ${action.shadow}
              text-white w-14 h-14 md:w-16 md:h-16 
              rounded-[1.2rem] md:rounded-[1.5rem] 
              flex items-center justify-center 
              border border-white/30 
              cursor-pointer 
              relative overflow-hidden
            `}
          >
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none" />
            
            {/* Icon */}
            <div className="z-10 relative scale-90 md:scale-100">
              {action.icon}
            </div>

            {/* Subtle Pulse Effect for WhatsApp */}
            {index === 1 && (
              <span className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-20 pointer-events-none" />
            )}
          </motion.a>
        </div>
      ))}
      
      {/* Mobile Indicator (only on mobile) */}
      {isMobile() && (
        <div className="md:hidden text-center text-[8px] text-slate-500 font-bold uppercase tracking-widest mt-2">
          Tap to Call
        </div>
      )}
    </div>
  );
};

export default FloatingActionButtons;
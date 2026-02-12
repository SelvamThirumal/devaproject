import React, { useState } from 'react';
import { Instagram, PhoneCall, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ChatBot from './ChatBot';

const FloatingActionButtons = () => {
  const navigate = useNavigate();
  const [openChat, setOpenChat] = useState(false);

  const isMobile = () =>
    /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  const actions = [
    {
      icon: <Instagram size={26} className="drop-shadow-md" />,
      color:"bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
      link:"https://instagram.com/daivasankalpam",
      target:"_blank",
      pulse:false
    },

    // ✅ REAL WHATSAPP SVG
   {
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width="26"
      height="26"
      fill="white"
      className="drop-shadow-md"
    >
      <path d="M16.04 3C9.41 3 4 8.39 4 15c0 2.39.7 4.72 2.02 6.73L4 29l7.47-1.96A12.94 12.94 0 0016.04 28C22.66 28 28 22.61 28 16S22.66 3 16.04 3zm0 22.1c-2.05 0-4.05-.55-5.8-1.6l-.42-.25-4.43 1.16 1.18-4.31-.27-.44A9.97 9.97 0 016.1 15c0-5.48 4.46-9.93 9.94-9.93s9.93 4.45 9.93 9.93-4.45 10.1-9.93 10.1zm5.45-7.6c-.3-.15-1.77-.88-2.04-.98-.27-.1-.47-.15-.66.15-.2.3-.76.98-.93 1.18-.17.2-.34.22-.64.07-.3-.15-1.27-.47-2.41-1.5-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.91-2.2-.24-.58-.49-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.46s1.07 2.85 1.22 3.05c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35z"/>
    </svg>
  ),
  color: "bg-gradient-to-b from-[#25D366] to-[#128C7E]",
  link: "https://wa.me/917022738588",
  target: "_blank",
  pulse: true
},


    {
      icon:<PhoneCall size={24} className="drop-shadow-md" />,
      color:"bg-gradient-to-b from-slate-800 to-slate-950",
      link:"tel:+917022738588",
      onClick:(e)=>{
        if(isMobile()) return;
        e.preventDefault();
        navigate('/contact');
      }
    },

    {
      icon:<MessageCircle size={26} className="drop-shadow-md" />,
      color:"bg-gradient-to-b from-orange-400 to-orange-600",
      link:"#",
      onClick:(e)=>{
        e.preventDefault();
        setOpenChat(prev=>!prev);
      }
    }
  ];

  return (
    <>
      {/* Floating Icons */}
      <div className="fixed bottom-6 right-4 md:bottom-10 md:right-6 z-[999] flex flex-col gap-4">

        {actions.map((a,i)=>(
          <motion.a
            key={i}
            href={a.link}
            target={a.target}
            onClick={a.onClick}
            initial={{opacity:0,scale:0.6,y:20}}
            animate={{opacity:1,scale:1,y:0}}
            transition={{delay:i*0.08}}
            whileHover={{scale:1.12}}
            whileTap={{scale:0.9}}
            className={`${a.color}
              w-14 h-14 md:w-16 md:h-16
              rounded-[1.2rem] md:rounded-[1.5rem]
              flex items-center justify-center
              text-white border border-white/30
              shadow-[0_10px_25px_rgba(0,0,0,0.25)]
              relative overflow-hidden`}
          >

            {/* Gloss */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20"/>

            {a.icon}

            {/* Pulse */}
            {a.pulse && (
              <span className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-20"/>
            )}
          </motion.a>
        ))}

      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {openChat && (
          <motion.div
            initial={{opacity:0}}
            animate={{opacity:1}}
            exit={{opacity:0}}
            onClick={()=>setOpenChat(false)}
            className="fixed inset-0 bg-black/20 z-[997] md:hidden"
          />
        )}
      </AnimatePresence>

      {/* ⭐ CHAT POPUP FINAL POSITION */}
      <AnimatePresence>
      {openChat && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.85 }}
          transition={{ type: "spring", stiffness: 220 }}
          className="
            fixed

            /* ✅ POSITION — moved down */
            bottom-10 md:bottom-11

            /* MOBILE PERFECT */
            left-2 right-2

            /* DESKTOP ORIGINAL */
            md:left-auto
            md:right-0
            md:translate-x-[-115px]

            z-[998]
          "
        >
          <ChatBot />
        </motion.div>
      )}
    </AnimatePresence>

    </>
  );
};

export default FloatingActionButtons;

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
          viewBox="0 0 24 24"
          width="26"
          height="26"
          fill="white"
          className="drop-shadow-md"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0012.05 0C5.5 0 .16 5.35.16 11.95c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.78 11.78 0 005.82 1.48h.01c6.55 0 11.89-5.35 11.89-11.95 0-3.18-1.24-6.16-3.43-8.42z"/>
        </svg>
      ),
      color:"bg-gradient-to-b from-[#25D366] to-[#128C7E]",
      link:"https://wa.me/917022738588",
      target:"_blank",
      pulse:true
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
            initial={{opacity:0,y:40,scale:0.85}}
            animate={{opacity:1,y:0,scale:1}}
            exit={{opacity:0,y:40,scale:0.85}}
            transition={{type:"spring",stiffness:220}}
            className="
              fixed
              bottom-44 md:bottom-48

              /* MOBILE PERFECT */
              left-2 right-2

              /* DESKTOP ORIGINAL */
              md:left-auto
              md:right-0
              md:translate-x-[-115px]

              z-[998]
            "
          >
            <ChatBot/>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
};

export default FloatingActionButtons;

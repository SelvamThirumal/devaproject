import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import images from '../assets/images';
import homeVideo from '../assets/homevideo.mp4';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUserGraduate, 
  faCamera, 
  faLightbulb, 
  faHandsPraying,
  faOm,
  faChampagneGlasses,
  faVideo,
  faStar,
  faQuoteLeft
} from '@fortawesome/free-solid-svg-icons';

export default function Home() {
  // 2. Three Main Service Pages Data
  const services = [
    { 
      title: "Vedic Astrology Services", 
      path: "/astrology", 
      icon: faOm, 
      desc: "Comprehensive Vedic astrology consultations including Janma Kundali analysis, 36 Guna Milan for marriage compatibility, business Muhurtha selection, sacred Homas, and Vastu Shastra consultations. Our expert astrologers provide detailed life predictions and personalized spiritual guidance.",
      img: images.PersonalizedJanmaKundli
    },
    { 
      title: "Event Management Services", 
      path: "/events", 
      icon: faChampagneGlasses, 
      desc: "Complete event planning and execution for weddings, engagements, house warming ceremonies, corporate events, and social gatherings. We handle everything from venue selection and decoration to catering and guest management with divine spiritual elements.",
      img: images.grandweddingplanning
    },
    { 
      title: "Professional Camera Rentals", 
      path: "/rentals", 
      icon: faVideo, 
      desc: "Premium camera equipment rentals including RED cameras, Arri Alexa systems, Canon cinema kits, drones, lighting, and support gear. Perfect for filmmakers, photographers, and production companies seeking industry-leading technology.",
      img: images.camera
    }
  ];

  // 3. Additional Features/Highlights
  const highlights = [
    { title: "Expert Team", desc: "Qualified Vedic astrologers & professional event planners", icon: faUserGraduate },
    { title: "Premium Equipment", desc: "Latest cinema cameras & production gear", icon: faCamera },
    { title: "Custom Solutions", desc: "Tailored services for every unique requirement", icon: faLightbulb },
    { title: "Spiritual Guidance", desc: "Traditional rituals with modern execution", icon: faHandsPraying },
  ];

  // 5. Customer Reviews
  const reviews = [
    {
      name: "Rajesh Kumar",
      role: "Business Owner",
      text: "The astrology consultation was life-changing! Accurate predictions and practical remedies helped me overcome financial challenges.",
      rating: 5,
      service: "Astrology"
    },
    {
      name: "Priya Sharma",
      role: "Bride",
      text: "Our wedding was a dream come true! Perfect planning with all traditional rituals. The team handled everything flawlessly.",
      rating: 5,
      service: "Event Management"
    },
    {
      name: "Arun Film Productions",
      role: "Production House",
      text: "Best camera rentals in Chennai! RED Komodo package with lenses saved our shoot. Professional equipment and support.",
      rating: 5,
      service: "Camera Rentals"
    },
    {
      name: "Meena R.",
      role: "Housewife",
      text: "Griha Pravesh ceremony was beautifully organized. From puja arrangements to catering, everything was perfect. Thank you!",
      rating: 5,
      service: "Event Management"
    },
    {
      name: "Dr. Sanjay Patel",
      role: "Doctor",
      text: "Kundali matching for my daughter's marriage was detailed and accurate. 36 Gun Milan analysis gave us confidence in our decision.",
      rating: 5,
      service: "Astrology"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-orange-50 via-amber-50 to-yellow-50 min-h-screen text-slate-900 font-sans selection:bg-orange-600 overflow-x-hidden">
      
      {/* --- HERO SECTION WITH VIDEO --- */}
      <section className="h-screen relative overflow-hidden">
        <div className="absolute inset-0">
          <video
            src={homeVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-10" />
        </div>
        
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white p-6">
          <motion.span 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 1 }}
            className="text-orange-300 font-bold tracking-[0.3em] uppercase mb-4 text-lg md:text-xl"
          >
            Premium Spiritual & Professional Services
          </motion.span>
          
          <motion.h2 
            initial={{ y: 30, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 1, delay: 0.2 }} 
            className="text-6xl md:text-9xl lg:text-[10rem] font-black mb-8 leading-[0.9] tracking-tighter"
          >
            DAIVA <br />SANKALPAM
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-2xl md:text-3xl font-medium mb-10 max-w-3xl text-orange-100"
          >
            Bridging Ancient Wisdom with Modern Excellence
          </motion.p>
          
          {/* BUTTONS GROUP - LARGER */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col md:flex-row gap-6 mt-8"
          >
            <Link 
              to="/rentals" 
              className="bg-orange-600 hover:bg-orange-500 px-12 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all duration-300 shadow-2xl hover:scale-105"
            >
              Explore Services
            </Link>
            <Link 
              to="/about" 
              className="bg-white/20 backdrop-blur-lg border-2 border-white/40 hover:bg-white/40 px-12 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all duration-300 shadow-2xl hover:scale-105"
            >
              About Us
            </Link>
          </motion.div>
        </div>
      </section>

    

      {/* --- SERVICES SECTION (Covers 3 Main Pages) - ENHANCED --- */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-orange-600 font-bold text-sm tracking-[0.4em] uppercase mb-4">Our Core Services</h2>
          <h3 className="text-5xl md:text-7xl font-black mb-6">Premium Solutions for <span className="text-orange-500">Every Need</span></h3>
          <div className="h-2 w-40 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full mx-auto"></div>
        </div>
        
       <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {services.map((item, i) => (
            <motion.div 
              whileHover={{ y: -15, scale: 1.02 }} 
              key={i} 
              className="bg-gradient-to-b from-white to-orange-50 rounded-[2rem] overflow-hidden shadow-xl border border-orange-100 flex flex-col group"

            >
              <div className="relative overflow-hidden">
                <img src={item.img} className="h-52 w-full object-cover
 transform transition duration-700 group-hover:scale-110" alt={item.title} />
                 
              </div>
             <div className="p-6 flex-grow">

                <div className="text-5xl mb-6 text-orange-600">
                  <FontAwesomeIcon icon={item.icon} />
                </div>
                <h4 className="text-2xl font-black mb-4 uppercase tracking-tight"
>{item.title}</h4>
                <p className="text-slate-600 mb-6 leading-relaxed text-base"
>{item.desc}</p>
                <Link 
                  to={item.path} 
                  className="text-orange-600 font-black tracking-widest uppercase text-base border-b-2 border-orange-600 pb-2 hover:text-orange-700 transition-colors inline-flex items-center gap-2"
                >
                  Learn More 
                  <span className="text-xl">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
        {/* --- HIGHLIGHTS SECTION --- */}
      <section className="py-20 px-6 bg-gradient-to-r from-orange-100/50 to-yellow-100/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-orange-100 text-center hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="text-5xl mb-4 text-orange-600">
                  <FontAwesomeIcon icon={item.icon} />
                </div>
                <h4 className="text-2xl font-black text-slate-800 mb-3">{item.title}</h4>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ABOUT US SECTION - ENHANCED --- */}
      <section className="py-32 bg-gradient-to-r from-orange-100/70 to-yellow-100/70 border-y border-orange-200">
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h3 className="text-orange-600 font-bold tracking-[0.4em] uppercase mb-4 text-sm">About Our Brand</h3>
            <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">
              Bridging Ancient <span className="text-orange-500">Wisdom</span><br/>With Modern <span className="text-orange-500">Excellence</span>
            </h2>
            <p className="text-slate-700 text-xl leading-loose mb-8">
              <b className="text-orange-600">DaivaSankalpam</b> is a premium spiritual and professional services brand managed by <b>Byte Bridge Enterprises</b>. 
              We uniquely combine Vedic spiritual guidance with state-of-the-art production technology to serve diverse needs.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              Our mission is to provide comprehensive solutions that honor traditional values while embracing contemporary 
              innovation. From analyzing celestial patterns to capturing cinematic masterpieces, we ensure every service 
              meets the highest standards of quality and authenticity.
            </p>
            <div className="flex gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-black text-orange-600">10+</div>
                <div className="text-slate-600 font-medium">Years Experience</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-black text-orange-600">500+</div>
                <div className="text-slate-600 font-medium">Happy Clients</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-black text-orange-600">100%</div>
                <div className="text-slate-600 font-medium">Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="relative group">
               <div className="absolute -inset-8 bg-gradient-to-r from-orange-400/20 to-yellow-400/20 rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-70 transition duration-1000"></div>
               <div className="relative w-full h-[600px] bg-white rounded-[4rem] shadow-2xl p-6 rotate-2 group-hover:rotate-0 transition-transform duration-500">
                  <img 
                    src={images.corporateinogaration} 
                    className="w-full h-full object-cover rounded-[3rem] shadow-inner" 
                    alt="about us" 
                  />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- CUSTOMER REVIEWS SECTION --- */}
      

      {/* --- CONTACT FORM SECTION - ENHANCED --- */}
      <section className="py-32 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-orange-600 font-bold tracking-[0.4em] uppercase mb-4 text-sm">Get In Touch</h2>
          <h3 className="text-5xl md:text-6xl font-black mb-6">Let's Create Something <span className="text-orange-500">Extraordinary</span></h3>
          <p className="text-slate-600 text-xl max-w-3xl mx-auto">
            Whether you need spiritual guidance, event planning, or professional equipment, we're here to help.
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-white to-orange-50 p-12 rounded-[4rem] shadow-2xl border border-orange-100">
          <form className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-slate-700 font-bold mb-3">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-3">Email Address</label>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all"
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-slate-700 font-bold mb-3">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="Enter your phone number" 
                  className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-3">Service Required</label>
                <select className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all">
                  <option>Select a service</option>
                  <option>Vedic Astrology</option>
                  <option>Event Management</option>
                  <option>Camera Rentals</option>
                  <option>Other Inquiry</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-slate-700 font-bold mb-3">Message</label>
              <textarea 
                rows="6" 
                placeholder="Tell us about your project or inquiry in detail..." 
                className="w-full p-5 bg-white rounded-3xl border-2 border-orange-100 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all resize-none"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-orange-600 to-orange-500 py-6 rounded-3xl text-white font-black uppercase tracking-widest text-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] shadow-xl"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
      <section className="py-32 px-6 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-orange-600 font-bold text-sm tracking-[0.4em] uppercase mb-4">Client Testimonials</h2>
            <h3 className="text-5xl md:text-6xl font-black mb-6">What Our <span className="text-orange-500">Clients Say</span></h3>
            <p className="text-slate-600 text-xl max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 hover:shadow-2xl transition-shadow duration-300 flex flex-col"
              >
                {/* Quote Icon */}
                <div className="text-orange-500 text-4xl mb-4">
                  <FontAwesomeIcon icon={faQuoteLeft} />
                </div>
                
                {/* Review Text */}
                <p className="text-slate-700 mb-6 flex-grow italic">"{review.text}"</p>
                
                {/* Rating Stars */}
                <div className="flex mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-500 text-sm mr-1" />
                  ))}
                </div>
                
                {/* Service Badge */}
                <div className="mb-4">
                  <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full">
                    {review.service}
                  </span>
                </div>
                
                {/* Client Info */}
                <div>
                  <h4 className="font-black text-lg text-slate-800">{review.name}</h4>
                  <p className="text-slate-600 text-sm">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

         
        </div>
      </section>

      {/* FOOTER - ENHANCED */}
      
    </div>
  );
}
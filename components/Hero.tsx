
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, ShieldCheck, Star, MapPin } from 'lucide-react';
import { RotatingBadge } from './ui/RotatingBadge';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#F4F4F0] text-[#1A1A1A]">
      
      {/* Decorative Borders/Lines for UI Structure */}
      <div className="absolute top-0 left-0 w-full h-px bg-neutral-300 z-50" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-neutral-300 z-50" />
      <div className="absolute top-0 left-0 w-px h-full bg-neutral-300 z-50" />
      <div className="absolute top-0 right-0 w-px h-full bg-neutral-300 z-50" />

      {/* Decorative "Notches" adapted for Full Screen */}
      <div className="absolute top-0 left-1/4 w-px h-8 bg-black/20 z-40" />
      <div className="absolute top-0 right-1/4 w-px h-8 bg-black/20 z-40" />
      <div className="absolute bottom-0 left-1/4 w-px h-8 bg-black/20 z-40" />
      <div className="absolute bottom-0 right-1/4 w-px h-8 bg-black/20 z-40" />

      {/* --- Top Section: Header Elements --- */}
      {/* Increased padding-top to ensure separation from any top-floating elements */}
      <div className="absolute top-0 left-0 w-full h-[25vh] z-30 flex flex-col justify-between px-6 md:px-12 py-8 pointer-events-none">
        
        <div className="flex justify-between items-start">
            {/* Left Corner: Badge - Fixed Position to ensure it doesn't move */}
            <div className="flex flex-col space-y-2 pointer-events-auto transform translate-y-2">
              <RotatingBadge />
            </div>

            {/* Right Corner: Decorative Info */}
            <div className="flex space-x-8 items-center pt-2">
              {/* Navbar is now centered floating, so this area is free for decorative elements */}
            </div>
        </div>

        {/* Sub-header grid row */}
        <div className="w-full flex justify-between items-end pb-4 border-b border-black/5">
            <div className="flex gap-16 text-[10px] font-sans-tech tracking-widest uppercase text-neutral-500">
              <div className="flex items-center gap-2">
                <MapPin size={12} className="text-black"/>
                <span className="text-black font-bold">Global</span>
              </div>
              <div className="hidden md:block">
                <span className="text-black font-bold mr-2">Est.</span>
                2024
              </div>
            </div>
            
            <div className="text-center hidden md:block">
              <div className="flex items-center gap-2">
                  <Star className="w-3 h-3 fill-black" />
                  <span className="text-[10px] uppercase tracking-widest">Award Winning Estate</span>
                  <Star className="w-3 h-3 fill-black" />
              </div>
            </div>

            <div className="text-right text-[10px] font-sans-tech tracking-widest uppercase text-neutral-500">
              <span className="text-black font-bold mr-2">Curated By</span>
              Amanat Group
            </div>
        </div>
      </div>

      {/* --- Middle Section: The Full Screen Image --- */}
      <div className="absolute inset-0 w-full h-full z-10 overflow-hidden">
          {/* Grid Lines Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none grid grid-cols-4 md:grid-cols-6 h-full w-full opacity-30">
              {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-full border-r border-white/30 last:border-none" />
              ))}
          </div>

          {/* Parallax Image */}
          <motion.div 
              style={{ y, scale }}
              className="w-full h-[120%] relative"
          >
              <img 
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2971&auto=format&fit=crop" 
                alt="Luxury Landscape"
                className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
          </motion.div>

          {/* Center Floating Text */}
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="overflow-hidden"
                >
                  <h1 className="font-serif-display italic text-6xl md:text-9xl text-[#F4F4F0] mix-blend-overlay opacity-90 tracking-tight">
                    Sanctuary
                  </h1>
                </motion.div>
                <motion.p
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.8 }}
                   className="mt-4 text-white/80 font-sans-tech text-xs tracking-[0.5em] uppercase"
                >
                  Where Future Meets Heritage
                </motion.p>
          </div>
          
          {/* Corner Decorative Icons */}
          <div className="absolute bottom-32 left-8 z-30 text-white/80 flex flex-col gap-4">
              <Globe size={24} strokeWidth={1} className="animate-pulse" />
          </div>
            <div className="absolute bottom-32 right-8 z-30 text-white/80 flex flex-col gap-4">
              <ShieldCheck size={24} strokeWidth={1} />
          </div>
      </div>

      {/* --- Bottom Section: Big Typography Footer --- */}
      <div className="absolute bottom-0 left-0 w-full h-[22vh] z-30 bg-[#F4F4F0] border-t border-neutral-300 flex flex-col justify-end px-4 md:px-12 overflow-hidden shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
          {/* Decorative Barcode */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F4F4F0] px-6 py-2 border border-neutral-200 rounded-full">
              <div className="flex gap-[3px] h-4 items-end">
                  {[...Array(24)].map((_, i) => (
                      <div key={i} className={`w-[1px] bg-black ${i % 2 === 0 ? 'h-full' : 'h-1/2'}`} />
                  ))}
              </div>
          </div>

          <div className="flex justify-between items-end w-full h-full pb-2">
              <div className="hidden md:flex flex-col justify-end gap-2 mb-4 text-[10px] font-sans-tech uppercase font-bold text-neutral-400">
                    <span className="text-black">01 — Introduction</span>
                    <span>02 — Portfolio</span>
                    <span>03 — Services</span>
              </div>

              <div className="flex-1 text-center relative h-full flex items-end justify-center">
                  <motion.div 
                    initial={{ y: "100%" }}
                    whileInView={{ y: "5%" }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10"
                  >
                      <h1 className="text-[13vw] leading-[0.75] font-serif-display font-medium tracking-tighter text-[#1A1A1A] select-none">
                          AMANAT
                      </h1>
                  </motion.div>
                  
                  {/* Floating decorative lines */}
                  <div className="absolute top-0 left-[25%] w-px h-full bg-neutral-300 -z-0" />
                  <div className="absolute top-0 right-[25%] w-px h-full bg-neutral-300 -z-0" />
              </div>

              <div className="hidden md:flex flex-col justify-end gap-2 mb-4 text-[10px] font-sans-tech uppercase font-bold text-right text-neutral-400">
                    <span className="text-black">Scroll</span>
                    <span>For More</span>
                    <span>Details</span>
              </div>
          </div>
          
          <div className="w-full flex justify-between border-t border-neutral-300 py-2">
                <span className="text-[9px] uppercase tracking-widest text-neutral-500">Amanat Real Estate Group © 2024</span>
                <span className="text-[9px] uppercase tracking-widest text-neutral-500">Privacy Policy</span>
          </div>
      </div>

    </section>
  );
};

export default Hero;

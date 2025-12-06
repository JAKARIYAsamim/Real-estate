import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { ArrowUpRight } from 'lucide-react';

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]); // Back image moves up
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -50]); // Front image moves up faster
  const opacityText = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={containerRef} className="relative w-full py-32 bg-[#EBEBE6] overflow-hidden">
        {/* Decorative Background Watermark */}
        <div className="absolute top-20 right-[-5%] pointer-events-none select-none z-0">
            <h1 className="text-[25vw] font-serif-display leading-none text-[#1A1A1A] opacity-[0.02]">LEGACY</h1>
        </div>

        <div className="relative z-10">
          <SectionHeading number="01" title="The Philosophy" subtitle="Who We Are" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                
                {/* Left Side: Editorial Image Composition */}
                <div className="lg:col-span-7 relative min-h-[600px] flex items-center justify-center lg:justify-start">
                     
                     {/* Decorative Line */}
                     <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/5 -z-10 hidden lg:block" />

                     {/* Main Back Image */}
                     <motion.div 
                        style={{ y: y1 }}
                        className="absolute right-0 lg:right-12 top-0 w-[80%] lg:w-[70%] h-[400px] lg:h-[500px] overflow-hidden z-10 bg-neutral-200"
                     >
                        <img 
                            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop" 
                            alt="Minimalist Architecture" 
                            className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000 ease-out"
                        />
                     </motion.div>

                     {/* Front Overlapping Image */}
                     <motion.div 
                        style={{ y: y2 }}
                        className="absolute left-0 lg:left-0 bottom-10 lg:bottom-20 w-[60%] lg:w-[45%] h-[250px] lg:h-[350px] overflow-hidden z-20 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-[6px] border-[#EBEBE6]"
                     >
                        <img 
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop" 
                            alt="Interior Detail" 
                            className="w-full h-full object-cover"
                        />
                        {/* Floating Badge inside image */}
                         <div className="absolute bottom-0 right-0 bg-white p-4 md:p-6 backdrop-blur-md bg-white/90 border-t border-l border-white/20">
                            <p className="font-serif-display text-xl md:text-3xl">24</p>
                            <p className="text-[8px] md:text-[10px] uppercase tracking-widest mt-1">Global Awards</p>
                        </div>
                     </motion.div>
                </div>

                {/* Right Side: Editorial Text */}
                <div className="lg:col-span-5 relative z-30 pt-12 lg:pt-0">
                    <motion.div style={{ opacity: opacityText }}>
                        <h3 className="font-serif-display text-4xl md:text-5xl leading-[1.1] mb-8">
                            Redefining the art of <br/>
                            <span className="italic text-neutral-500 font-light">modern sanctuary.</span>
                        </h3>
                        
                        <div className="flex items-center gap-4 mb-8">
                           <div className="w-16 h-px bg-black" />
                           <span className="text-[10px] uppercase tracking-widest font-bold">Since 2024</span>
                        </div>

                        <p className="font-sans-tech text-sm leading-8 text-neutral-600 mb-6 text-justify lg:pr-8">
                            Amanat was founded on a singular premise: that a home is not merely a physical structure, but a curator of memories and a testament to achievement. We operate at the intersection of high finance, architectural innovation, and personalized concierge service. 
                        </p>
                        
                        <p className="font-sans-tech text-sm leading-8 text-neutral-600 mb-12 text-justify lg:pr-8">
                             Our portfolio is strictly limited to properties that meet our "Golden Ratio" of location, design, and history. We don't just list homes; we craft narratives that resonate with the world's most discerning buyers.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mb-12 border-t border-black/10 pt-8">
                             <div>
                                 <h4 className="font-serif-display text-3xl">$2.5B+</h4>
                                 <p className="text-[9px] uppercase tracking-widest text-neutral-500 mt-2">Asset Value Managed</p>
                             </div>
                             <div>
                                 <h4 className="font-serif-display text-3xl">Global</h4>
                                 <p className="text-[9px] uppercase tracking-widest text-neutral-500 mt-2">Presence in 8 Cities</p>
                             </div>
                        </div>

                        <button className="group relative overflow-hidden px-8 py-4 bg-transparent border border-black text-[#1A1A1A] text-xs font-bold uppercase tracking-[0.2em] transition-all hover:bg-black hover:text-white">
                            <span className="relative z-10 flex items-center gap-3">
                                Read Our Manifesto 
                                <ArrowUpRight size={14} />
                            </span>
                        </button>
                    </motion.div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default About;
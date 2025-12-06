import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoSection: React.FC = () => {
  return (
    <section className="relative w-full h-[80vh] bg-black overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-40">
             <img 
               src="https://images.unsplash.com/photo-1623298317883-6b70254edf31?q=80&w=2600&auto=format&fit=crop" 
               className="w-full h-full object-cover" 
               alt="Cinematic Background" 
            />
        </div>
        
        <div className="relative z-10 text-center text-[#F4F4F0] px-6">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="font-sans-tech text-xs uppercase tracking-[0.4em] mb-6"
            >
                Cinematic Experience
            </motion.p>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-serif-display text-5xl md:text-7xl mb-12"
            >
                The Art of Living
            </motion.h2>

            <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-24 h-24 rounded-full border border-white/30 backdrop-blur-sm flex items-center justify-center mx-auto hover:bg-white hover:text-black transition-all duration-500 group"
            >
                <Play className="ml-1 fill-current" />
            </motion.button>
        </div>
        
        {/* Decorative scan lines */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,11,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] opacity-20" />
    </section>
  );
};

export default VideoSection;
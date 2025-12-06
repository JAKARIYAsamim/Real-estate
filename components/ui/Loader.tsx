
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoaderProps {
  onLoadingComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onLoadingComplete }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds loading
    const steps = 20;
    const intervalTime = duration / steps;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Random increment for organic feel
        const increment = Math.floor(Math.random() * 10) + 1;
        return Math.min(prev + increment, 100);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count === 100) {
      // Small delay before unmounting to show 100%
      const timeout = setTimeout(() => {
        onLoadingComplete();
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [count, onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#121212] text-[#F4F4F0] p-6 md:p-12 cursor-wait"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Top Header */}
      <div className="flex justify-between items-start opacity-50">
        <span className="font-sans-tech text-[10px] uppercase tracking-widest">Amanat™</span>
        <span className="font-sans-tech text-[10px] uppercase tracking-widest">Est. 2024</span>
      </div>

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center">
         <div className="overflow-hidden mb-4">
             <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
                className="font-serif-display text-4xl md:text-6xl tracking-widest text-center"
             >
                AMANAT
             </motion.h1>
         </div>
         <p className="font-sans-tech text-[10px] uppercase tracking-[0.5em] text-neutral-500 animate-pulse">
            Initializing Experience
         </p>
      </div>

      {/* Bottom Footer / Progress */}
      <div className="flex justify-between items-end">
         <div className="hidden md:block w-1/3">
             <div className="w-full h-[1px] bg-white/20 relative overflow-hidden">
                 <motion.div 
                    className="absolute top-0 left-0 h-full bg-white"
                    initial={{ width: "0%" }}
                    animate={{ width: `${count}%` }}
                 />
             </div>
         </div>

         <div className="font-sans-tech text-6xl md:text-8xl font-light tracking-tighter tabular-nums leading-none">
             {count}
             <span className="text-sm align-top ml-2 opacity-50">%</span>
         </div>
      </div>
    </motion.div>
  );
};

export default Loader;

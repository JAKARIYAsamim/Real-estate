import React from 'react';
import { motion } from 'framer-motion';

export const RotatingBadge: React.FC = () => {
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 w-full h-full"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            id="circlePath"
            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            fill="transparent"
          />
          <text className="text-[10px] uppercase font-sans-tech tracking-widest font-bold fill-current">
            <textPath href="#circlePath" startOffset="0%">
              • Amanat • Real Estate • Global •
            </textPath>
          </text>
        </svg>
      </motion.div>
      <div className="w-2 h-2 bg-black rounded-full" />
    </div>
  );
};
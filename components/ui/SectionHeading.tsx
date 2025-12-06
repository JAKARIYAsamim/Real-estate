import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ number, title, subtitle, dark = false }) => {
  return (
    <div className={`flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 px-6 md:px-12 border-b ${dark ? 'border-white/20' : 'border-black/10'} pb-6`}>
      <div className="flex flex-col">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`font-sans-tech text-xs tracking-widest uppercase mb-2 ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}
        >
          {number} — {subtitle || "Section"}
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className={`font-serif-display text-4xl md:text-6xl ${dark ? 'text-[#F4F4F0]' : 'text-[#1A1A1A]'}`}
        >
          {title}
        </motion.h2>
      </div>
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        className="hidden md:block w-32 h-px bg-current origin-left"
      />
    </div>
  );
};
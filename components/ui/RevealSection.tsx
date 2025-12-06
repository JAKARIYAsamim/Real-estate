
import React from 'react';
import { motion } from 'framer-motion';

interface RevealSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export const RevealSection: React.FC<RevealSectionProps> = ({ children, id, className = "" }) => {
  return (
    <section id={id} className={`relative ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ 
          duration: 1.2, 
          ease: [0.22, 1, 0.36, 1] // Cinematic "smooth" ease
        }}
      >
        {children}
      </motion.div>
    </section>
  );
};

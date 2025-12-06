import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A1A1A] text-[#F4F4F0] pt-24 pb-12 px-6 md:px-12 overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24 border-b border-white/10 pb-12">
            <div>
                <h5 className="font-bold uppercase tracking-widest text-xs mb-6 text-neutral-500">Sitemap</h5>
                <ul className="space-y-4 font-sans-tech text-sm text-neutral-300">
                    <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Properties</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Agents</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
                </ul>
            </div>
            <div>
                <h5 className="font-bold uppercase tracking-widest text-xs mb-6 text-neutral-500">Social</h5>
                <ul className="space-y-4 font-sans-tech text-sm text-neutral-300">
                    <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                </ul>
            </div>
            <div className="col-span-2">
                <h5 className="font-bold uppercase tracking-widest text-xs mb-6 text-neutral-500">Newsletter</h5>
                <div className="flex border-b border-white/30 pb-2">
                    <input type="email" placeholder="Enter your email" className="bg-transparent w-full focus:outline-none placeholder-neutral-600" />
                    <button className="uppercase text-xs font-bold tracking-widest hover:text-neutral-300">Subscribe</button>
                </div>
            </div>
        </div>

        <div className="relative">
            <motion.h1 
                initial={{ y: "20%" }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-[18vw] leading-none font-serif-display text-center opacity-10 select-none pointer-events-none"
            >
                AMANAT
            </motion.h1>
            <div className="absolute bottom-2 w-full flex justify-between text-[10px] uppercase tracking-widest text-neutral-500">
                <span>© 2024 Amanat Group</span>
                <span>Designed for Excellence</span>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
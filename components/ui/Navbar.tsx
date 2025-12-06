
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Home } from 'lucide-react';

const navLinks = [
  { label: 'Residences', href: '#properties' },
  { label: 'Services', href: '#services' },
  { label: 'Stories', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Acclaim', href: '#testimonials' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* --- Desktop Floating Capsule --- */}
      <motion.nav
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className="fixed top-8 left-1/2 z-[100] hidden lg:flex items-center gap-2 p-1.5 rounded-full bg-[#EBEBE6]/80 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] ring-1 ring-black/5"
      >
        {/* Home / Logo Icon */}
        <a 
          href="#" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center hover:bg-white transition-colors border border-black/5"
        >
          <span className="font-cinzel font-bold text-xs tracking-tighter">A</span>
        </a>

        {/* Links */}
        <div className="flex items-center px-4 gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-neutral-600 hover:text-black hover:bg-white/60 transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-4 bg-black/10 mx-1" />

        {/* CTA */}
        <a 
          href="#contact"
          onClick={(e) => handleScrollTo(e, '#contact')}
          className="group relative px-6 py-2.5 bg-[#1A1A1A] text-[#F4F4F0] rounded-full overflow-hidden flex items-center gap-2"
        >
          <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest group-hover:pr-4 transition-all duration-300">
            Inquire
          </span>
          <motion.div 
            className="absolute right-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-10"
          >
            <ArrowUpRight size={12} />
          </motion.div>
          {/* Shine effect */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
        </a>
      </motion.nav>


      {/* --- Mobile Layout --- */}
      <div className="lg:hidden fixed top-0 left-0 w-full z-[100] px-6 py-6 flex justify-end pointer-events-none">
          {/* Mobile Menu Button - Floating Top Right */}
          <button 
            className="pointer-events-auto w-12 h-12 rounded-full bg-[#EBEBE6]/90 backdrop-blur-md border border-black/5 shadow-xl flex items-center justify-center text-[#1A1A1A]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] bg-[#EBEBE6] flex flex-col justify-center items-center"
          >
            <div className="absolute top-6 left-6">
                <span className="font-cinzel text-xl font-bold">AMANAT</span>
            </div>

            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + (i * 0.05), duration: 0.5 }}
                  className="font-serif-display text-4xl text-[#1A1A1A] hover:italic transition-all"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.4 }}
                 className="mt-8"
              >
                  <a
                    href="#contact"
                    onClick={(e) => handleScrollTo(e, '#contact')}
                    className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] border border-black px-10 py-5 hover:bg-black hover:text-white transition-colors rounded-full"
                  >
                    Private Consultation <ArrowUpRight size={14} />
                  </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

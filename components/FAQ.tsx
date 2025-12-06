
import React, { useState } from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const protocols = [
    { 
        id: "01",
        q: "How do I schedule a private viewing?", 
        a: "To maintain privacy and exclusivity, all viewings are by appointment only. We require a pre-qualification process or a referral from an existing client to schedule a physical tour of our off-market listings." 
    },
    { 
        id: "02",
        q: "Do you handle international transactions?", 
        a: "Yes, 40% of our clientele is international. We have a dedicated in-house legal and financial team specialized in cross-border real estate acquisitions, Golden Visas, and tax optimization structures." 
    },
    { 
        id: "03",
        q: "What is your listing criteria?", 
        a: "We are curators, not just brokers. We accept properties that demonstrate architectural significance, unique history, or exceptional location value. Each listing is vetted to ensure it meets the 'Amanat Standard'." 
    },
    { 
        id: "04",
        q: "Can I purchase with cryptocurrency?", 
        a: "We facilitate digital asset transactions for select properties. Our partners handle the conversion and compliance to ensure a seamless fiat closing for the seller." 
    },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full py-32 bg-[#0A0A0A] text-[#F4F4F0] relative overflow-hidden">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute -left-20 top-40 w-96 h-96 bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12">
             <div className="flex flex-col md:flex-row justify-between items-end mb-24">
                <div>
                    <span className="text-neutral-500 text-xs uppercase tracking-widest font-bold mb-2 block">08 — Information</span>
                    <h2 className="font-serif-display text-5xl md:text-7xl text-white">The Protocol</h2>
                </div>
                <div className="hidden md:block max-w-sm text-right">
                    <p className="font-sans-tech text-xs text-neutral-400 leading-relaxed uppercase tracking-widest">
                        Essential details for the<br/>discerning investor.
                    </p>
                </div>
             </div>

             <div className="border-t border-white/20">
                 {protocols.map((item, i) => (
                     <div key={i} className="group border-b border-white/10">
                         <button 
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            className="w-full flex justify-between items-start py-10 text-left relative overflow-hidden"
                         >
                             {/* Hover Background */}
                             <div className="absolute inset-0 bg-white/[0.02] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]" />

                             <div className="flex items-baseline gap-8 md:gap-16 relative z-10">
                                 <span className="font-sans-tech text-xs font-bold text-neutral-500 group-hover:text-white transition-colors">
                                     /{item.id}
                                 </span>
                                 <span className={`font-serif-display text-2xl md:text-4xl transition-all duration-500 ${openIndex === i ? 'text-white translate-x-4' : 'text-neutral-300 group-hover:text-white group-hover:translate-x-4'}`}>
                                     {item.q}
                                 </span>
                             </div>
                             
                             <div className="relative z-10 pt-2 pr-4">
                                 <motion.div
                                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                                    transition={{ duration: 0.4 }}
                                 >
                                    <ArrowDownLeft className={`w-6 h-6 md:w-8 md:h-8 transition-colors ${openIndex === i ? 'text-white' : 'text-neutral-600'}`} />
                                 </motion.div>
                             </div>
                         </button>
                         
                         <AnimatePresence>
                             {openIndex === i && (
                                 <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="overflow-hidden"
                                 >
                                     <div className="pl-16 md:pl-32 pb-10 pr-6 md:pr-32 grid grid-cols-1 md:grid-cols-2">
                                         <p className="font-sans-tech text-sm md:text-base text-neutral-400 leading-8">
                                             {item.a}
                                         </p>
                                         <div className="hidden md:flex justify-end items-end">
                                             <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white border border-white/20 px-4 py-2 rounded-full cursor-pointer hover:bg-white hover:text-black transition-colors">
                                                 Read Policy Docs <ArrowUpRight size={12} />
                                             </div>
                                         </div>
                                     </div>
                                 </motion.div>
                             )}
                         </AnimatePresence>
                     </div>
                 ))}
             </div>
        </div>
    </section>
  );
};

export default FAQ;

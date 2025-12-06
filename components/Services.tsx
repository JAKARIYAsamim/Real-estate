
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const services = [
    { 
        id: "01", 
        title: "Private Sales", 
        desc: "Access an exclusive portfolio of off-market properties. We connect discreet sellers with qualified buyers, ensuring complete confidentiality and a seamless transaction process for assets that never hit the public market.",
        tags: ["Off-Market Access", "NDA Protected", "Global Network"],
        image: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=2600&auto=format&fit=crop"
    },
    { 
        id: "02", 
        title: "Architectural Design", 
        desc: "Collaborate with world-renowned architects and interior designers. We facilitate partnerships to restore heritage estates or conceive futuristic masterpieces, managing the vision from blueprint to reality.",
        tags: ["Concept Development", "Heritage Restoration", "Interior Curation"],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2600&auto=format&fit=crop"
    },
    { 
        id: "03", 
        title: "Asset Management", 
        desc: "White-glove stewardship for your global real estate portfolio. From tenant relations and maintenance to financial reporting, our concierge team ensures your properties appreciate in value while you sleep.",
        tags: ["Concierge Services", "Tenant Relations", "Maintenance"],
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2600&auto=format&fit=crop"
    },
    { 
        id: "04", 
        title: "Investment Advisory", 
        desc: "Data-driven insights for high-yield acquisitions. We analyze emerging market trends, zoning laws, and economic indicators to identify opportunities that align with your long-term wealth strategy.",
        tags: ["Market Analysis", "ROI Strategy", "Risk Assessment"],
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2600&auto=format&fit=crop"
    },
];

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section className="relative w-full bg-[#0A0A0A] text-[#F4F4F0] py-24 md:py-32 overflow-hidden">
        
        {/* Clean, Subtle Gradient Background instead of Noise */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/[0.03] blur-[150px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-neutral-800/[0.05] blur-[120px] rounded-full pointer-events-none translate-y-1/2 -translate-x-1/2" />

        <SectionHeading number="03" title="Bespoke Services" subtitle="Expertise" dark />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                
                {/* Left Column: Interactive List */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                    {services.map((service) => (
                        <div 
                            key={service.id}
                            onMouseEnter={() => setActiveService(service)}
                            className={`group relative border-t border-white/10 py-10 cursor-pointer transition-all duration-500 ${activeService.id === service.id ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                        >
                            <div className="flex justify-between items-start">
                                <span className="font-sans-tech text-xs font-bold uppercase tracking-widest text-neutral-500 mt-2">
                                    {service.id}
                                </span>
                                <div className="flex-1 ml-8">
                                    <h3 className={`font-serif-display text-3xl md:text-5xl transition-all duration-500 ${activeService.id === service.id ? 'translate-x-4' : 'translate-x-0'}`}>
                                        {service.title}
                                    </h3>
                                    
                                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeService.id === service.id ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0 mt-0'}`}>
                                        <p className="font-sans-tech text-sm leading-7 text-neutral-400 max-w-md">
                                            {service.desc}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-2 mt-6">
                                            {service.tags.map((tag, i) => (
                                                <span key={i} className="px-3 py-1 border border-white/20 rounded-full text-[10px] uppercase tracking-wider text-neutral-300">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center gap-2 mt-8 text-xs font-bold uppercase tracking-widest text-white">
                                            <div className="w-8 h-px bg-white" />
                                            Explore
                                        </div>
                                    </div>
                                </div>
                                <ArrowUpRight className={`transition-transform duration-500 ${activeService.id === service.id ? 'rotate-45 text-white' : 'text-neutral-500'}`} />
                            </div>
                        </div>
                    ))}
                    <div className="border-t border-white/10" />
                </div>

                {/* Right Column: Sticky Image Preview */}
                <div className="hidden lg:block w-full lg:w-1/2 relative">
                    <div className="sticky top-32 h-[600px] w-full">
                        <div className="relative w-full h-full overflow-hidden border border-white/10">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeService.id}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.7, ease: "easeOut" }}
                                    className="absolute inset-0 w-full h-full"
                                >
                                    <img 
                                        src={activeService.image} 
                                        alt={activeService.title} 
                                        className="w-full h-full object-cover filter brightness-[0.8]" 
                                    />
                                    <div className="absolute inset-0 bg-black/20" />
                                </motion.div>
                            </AnimatePresence>
                            
                            {/* Decorative Overlay Elements */}
                            <div className="absolute bottom-8 left-8 z-10 bg-black/50 backdrop-blur-md border border-white/10 p-4">
                                <p className="font-sans-tech text-[10px] uppercase tracking-widest text-neutral-400">Featured Service</p>
                                <p className="font-serif-display text-xl text-white mt-1">{activeService.title}</p>
                            </div>

                            <div className="absolute top-8 right-8 z-10">
                                <ArrowRight className="text-white w-8 h-8 opacity-80" />
                            </div>
                        </div>
                        
                        {/* Abstract Background Decoration */}
                        <div className="absolute -z-10 top-4 -right-4 w-full h-full border border-white/5" />
                    </div>
                </div>

            </div>
        </div>
    </section>
  );
};

export default Services;

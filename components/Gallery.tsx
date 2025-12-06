
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { ArrowUpRight, Plus } from 'lucide-react';

const stories = [
    {
        id: "01",
        title: "Light & Shadow",
        category: "Atmosphere",
        desc: "How natural light sculpts the volume of a space throughout the day.",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200&auto=format&fit=crop"
    },
    {
        id: "02",
        title: "Raw Materials",
        category: "Texture",
        desc: "The honest expression of stone, wood, and concrete in modern design.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop"
    },
    {
        id: "03",
        title: "Biophilic Flow",
        category: "Nature",
        desc: "Seamless integration of living greenery within the architectural grid.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
    },
    {
        id: "04",
        title: "Urban Silence",
        category: "Sanctuary",
        desc: "Creating quiet, contemplative voids amidst the chaos of the metropolis.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop"
    },
    {
        id: "05",
        title: "Liquid Architecture",
        category: "Elements",
        desc: "Water features that act as mirrors, doubling the perception of space.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop"
    },
];

const Gallery: React.FC = () => {
  const [activeId, setActiveId] = useState("01");

  return (
    <section className="w-full bg-[#050505] text-[#F4F4F0] py-24 relative overflow-hidden">
        
        <div className="container mx-auto px-6 md:px-12 mb-12">
             <SectionHeading number="04" title="Atmosphere" subtitle="Visual Narratives" dark />
        </div>

        {/* Accordion Container */}
        <div className="w-full h-[70vh] flex flex-col md:flex-row border-t border-b border-white/10">
            {stories.map((story) => (
                <motion.div
                    key={story.id}
                    layout
                    onClick={() => setActiveId(story.id)}
                    onMouseEnter={() => setActiveId(story.id)}
                    initial={false}
                    animate={{ 
                        flex: activeId === story.id ? 3 : 1,
                        opacity: activeId === story.id ? 1 : 0.6
                    }}
                    transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }} // Custom luxury easing
                    className="relative h-full border-b md:border-b-0 md:border-r border-white/10 cursor-pointer overflow-hidden group min-h-[100px] md:min-h-auto"
                >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <motion.img 
                            src={story.image} 
                            alt={story.title}
                            animate={{ scale: activeId === story.id ? 1 : 1.2 }}
                            transition={{ duration: 1.2 }}
                            className="w-full h-full object-cover filter brightness-[0.6] group-hover:brightness-[0.8] transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    </div>

                    {/* Content - Active State */}
                    <AnimatePresence mode="wait">
                        {activeId === story.id && (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ delay: 0.2, duration: 0.5 }}
                                className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col justify-end h-full z-20"
                            >
                                <div className="max-w-md">
                                    <div className="flex items-center gap-4 mb-6">
                                        <span className="px-3 py-1 border border-white/30 rounded-full text-[10px] uppercase tracking-widest backdrop-blur-md">
                                            {story.category}
                                        </span>
                                        <span className="text-[10px] uppercase tracking-widest text-white/60">
                                            Collection {story.id}
                                        </span>
                                    </div>
                                    
                                    <h3 className="font-serif-display text-4xl md:text-5xl mb-6 leading-tight">
                                        {story.title}
                                    </h3>
                                    
                                    <p className="font-sans-tech text-sm text-white/70 leading-relaxed mb-8 hidden md:block">
                                        {story.desc}
                                    </p>

                                    <button className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:gap-6 transition-all group/btn">
                                        View Gallery <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Content - Inactive State (Vertical Text) */}
                    <AnimatePresence>
                        {activeId !== story.id && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 flex items-center justify-center md:hidden"
                            >
                                <h3 className="font-serif-display text-2xl tracking-widest uppercase opacity-80">{story.category}</h3>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {activeId !== story.id && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none"
                            >
                                <div className="-rotate-90 whitespace-nowrap">
                                    <div className="flex items-center gap-4">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">{story.id}</span>
                                        <h3 className="font-serif-display text-3xl tracking-widest uppercase opacity-80">{story.category}</h3>
                                    </div>
                                </div>
                                <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                                        <Plus className="w-4 h-4 text-white/50" />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </motion.div>
            ))}
        </div>
    </section>
  );
};

export default Gallery;

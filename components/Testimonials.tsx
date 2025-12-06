
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Star, Trophy, ArrowUpRight } from 'lucide-react';

const awards = [
    { year: "2024", org: "International Property Awards", title: "Best Luxury Agency", location: "London, UK" },
    { year: "2023", org: "Architectural Digest", title: "Design Excellence Top 100", location: "New York, USA" },
    { year: "2023", org: "Luxury Lifestyle Awards", title: "Global Real Estate Winner", location: "Dubai, UAE" },
    { year: "2022", org: "Forbes Global Properties", title: "Marketing Campaign of the Year", location: "Paris, France" },
    { year: "2021", org: "Sotheby's International", title: "Record Breaking Sale ($120M)", location: "Hong Kong" }
];

const press = [
    "Vogue Living", "Wallpaper*", "The New York Times", "Monocle", "Hypebeast", "Architectural Digest", "Elle Decor", "Bloomberg"
];

const Testimonials: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-32 bg-[#121212] text-[#F4F4F0] relative overflow-hidden">
        
        {/* Abstract Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] blur-[100px] rounded-full pointer-events-none" />

        <SectionHeading number="06" title="Acclaim" subtitle="Recognition & Press" dark />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                
                {/* Left: Introduction & Floating Element */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                    <div>
                        <p className="font-sans-tech text-sm text-neutral-400 leading-relaxed text-justify mb-8">
                            Our commitment to excellence has been recognized by the world's most prestigious institutions. We don't just participate in the market; we set the standard for what a modern luxury brokerage should be.
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                                <Trophy size={20} className="text-white" />
                            </div>
                            <div>
                                <p className="font-serif-display text-2xl">24</p>
                                <p className="text-[10px] uppercase tracking-widest text-neutral-500">Intl. Awards</p>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Spinning Star */}
                    <div className="hidden lg:flex items-center justify-center mt-24 opacity-50">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <svg width="150" height="150" viewBox="0 0 100 100" className="fill-current text-neutral-600">
                                <path d="M50 0 L53 40 L93 50 L53 60 L50 100 L47 60 L7 50 L47 40 Z" />
                            </svg>
                        </motion.div>
                    </div>
                </div>

                {/* Right: Awards List */}
                <div className="lg:col-span-8">
                    <div className="flex flex-col">
                        {/* Header Row */}
                        <div className="grid grid-cols-12 border-b border-white/20 pb-4 mb-4 text-[10px] uppercase tracking-widest text-neutral-500 font-bold">
                            <div className="col-span-2">Year</div>
                            <div className="col-span-4 md:col-span-5">Organization</div>
                            <div className="col-span-6 md:col-span-5 text-right md:text-left">Distinction</div>
                        </div>

                        {/* Rows */}
                        {awards.map((award, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                className={`grid grid-cols-12 py-8 border-b border-white/10 items-center cursor-default transition-all duration-300 group ${hoveredIndex !== null && hoveredIndex !== index ? 'opacity-30' : 'opacity-100'}`}
                            >
                                <div className="col-span-2 font-sans-tech text-xs text-neutral-400 group-hover:text-white transition-colors">
                                    {award.year}
                                </div>
                                <div className="col-span-4 md:col-span-5 font-serif-display text-xl md:text-2xl group-hover:translate-x-2 transition-transform duration-300">
                                    {award.org}
                                </div>
                                <div className="col-span-6 md:col-span-5 flex justify-end md:justify-between items-center text-right md:text-left">
                                    <span className="font-sans-tech text-xs uppercase tracking-wider text-neutral-300 hidden md:block">{award.title}</span>
                                    <span className="font-sans-tech text-xs uppercase tracking-wider text-neutral-300 md:hidden block">{award.location}</span>
                                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300 text-white" size={18} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Press Marquee */}
            <div className="mt-32 border-t border-white/10 pt-12">
                <p className="text-center text-[10px] uppercase tracking-widest text-neutral-500 mb-8">As Featured In</p>
                
                <div className="relative flex overflow-hidden w-full mask-linear-fade">
                     <motion.div 
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                        className="flex gap-16 md:gap-32 whitespace-nowrap"
                     >
                        {[...press, ...press].map((item, i) => (
                            <span key={i} className="text-2xl md:text-4xl font-serif-display text-neutral-600 italic hover:text-white transition-colors cursor-default">
                                {item}
                            </span>
                        ))}
                     </motion.div>
                </div>
            </div>

        </div>
    </section>
  );
};

export default Testimonials;

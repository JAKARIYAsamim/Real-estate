
import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const team = [
    { 
        name: "Sarah Jenkins", 
        role: "Founder & Principal", 
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
        quote: "Luxury is not a price point; it is an experience of absolute ease.",
        stats: ["$1.2B Sales", "15 Years Exp"]
    },
    { 
        name: "David Chen", 
        role: "Head of Architecture", 
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
        quote: "We don't sell homes. We curate backdrops for your life's best moments.",
        stats: ["Award Winning", "LEED AP"]
    },
    { 
        name: "Elena Vos", 
        role: "Design Director", 
        img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
        quote: "Every space has a rhythm. My job is to find it and make it sing.",
        stats: ["Ex-Vogue", "Paris / NY"]
    },
];

const Team: React.FC = () => {
  return (
    <section className="w-full py-32 bg-[#F4F4F0] relative overflow-hidden">
        {/* Decorative background vertical lines */}
        <div className="absolute inset-0 container mx-auto px-6 md:px-12 pointer-events-none">
            <div className="grid grid-cols-1 md:grid-cols-3 h-full border-x border-black/5">
                <div className="hidden md:block border-r border-black/5 h-full" />
                <div className="hidden md:block border-r border-black/5 h-full" />
            </div>
        </div>

        <SectionHeading number="05" title="The Curators" subtitle="Leadership" />
        
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-20 relative z-10">
            {team.map((member, i) => (
                <div key={i} className="group relative cursor-default">
                    
                    {/* Image Area */}
                    <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-neutral-200">
                        {/* Image */}
                        <img 
                            src={member.img} 
                            alt={member.name} 
                            className="w-full h-full object-cover filter grayscale contrast-[1.1] group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" 
                        />
                        
                        {/* Overlay Gradient (Darkens on hover for text readability) */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />

                        {/* Hover Content - Quote */}
                        <div className="absolute inset-0 flex items-center justify-center p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]">
                            <p className="text-[#F4F4F0] font-serif-display text-xl md:text-2xl text-center italic leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                                "{member.quote}"
                            </p>
                        </div>

                        {/* Corner Tags (Stats) */}
                        <div className="absolute top-4 right-4 flex flex-col items-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0 delay-200">
                             {member.stats.map((stat, idx) => (
                                 <span key={idx} className="bg-[#F4F4F0] text-black text-[9px] uppercase tracking-widest px-3 py-1 font-bold shadow-lg">
                                     {stat}
                                 </span>
                             ))}
                        </div>
                    </div>

                    {/* Text Area */}
                    <div className="flex justify-between items-end border-b border-black/10 pb-6 group-hover:border-black transition-colors duration-500">
                        <div>
                            <h4 className="font-serif-display text-3xl md:text-4xl text-[#1A1A1A] group-hover:italic transition-all duration-300">
                                {member.name}
                            </h4>
                            <p className="font-sans-tech text-xs uppercase tracking-[0.2em] text-neutral-500 mt-2 group-hover:text-black transition-colors">
                                {member.role}
                            </p>
                        </div>
                        
                        {/* Social Actions */}
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                            <a href="#" className="w-8 h-8 flex items-center justify-center border border-black/20 hover:bg-black hover:text-white transition-colors rounded-full">
                                <Linkedin size={14} />
                            </a>
                            <a href="#" className="w-8 h-8 flex items-center justify-center border border-black/20 hover:bg-black hover:text-white transition-colors rounded-full">
                                <Mail size={14} />
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* Bottom CTA */}
        <div className="container mx-auto px-6 md:px-12 mt-24 flex justify-center">
             <a href="#" className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity">
                See Full Team Directory 
                <ArrowUpRight size={14} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
             </a>
        </div>
    </section>
  );
};

export default Team;

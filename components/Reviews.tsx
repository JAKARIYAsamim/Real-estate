
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { Quote, Star, CheckCircle2, MapPin } from 'lucide-react';

const reviews = [
  {
    id: 1,
    initials: "AV",
    name: "Alexander V.",
    role: "Tech Entrepreneur",
    deal: "Penthouse Collection",
    location: "Tribeca, NY",
    price: "$14.5M",
    content: "The level of discretion and market intelligence Amanat provides is unparalleled. They secured a property that wasn't even on the market, perfectly matching my portfolio needs.",
    rotation: -2,
    date: "Oct 2023"
  },
  {
    id: 2,
    initials: "IC",
    name: "Isabella Chen",
    role: "Pritzker Prize Architect",
    deal: "Heritage Restoration",
    location: "Kyoto, Japan",
    price: "¥850M",
    content: "As an architect, I am critical of space. Amanat showed me homes that were structurally and aesthetically flawless. Their curation is impeccable and their standards are exacting.",
    rotation: 2,
    date: "Jan 2024"
  },
  {
    id: 3,
    initials: "MT",
    name: "Marcus Thorne",
    role: "Real Estate Developer",
    deal: "Commercial Asset",
    location: "London, UK",
    price: "£22.0M",
    content: "Seamless transaction for our international portfolio. The team's legal expertise in cross-border acquisitions saved us months of delay. A masterclass in efficiency.",
    rotation: -1,
    date: "Dec 2023"
  },
  {
    id: 4,
    initials: "SJ",
    name: "Sarah Jenkins",
    role: "Art Collector",
    deal: "Modernist Villa",
    location: "Palm Springs, CA",
    price: "$8.2M",
    content: "I needed a home with specific wall space and lighting for my collection. Amanat didn't just find a house; they found a gallery that I can live in.",
    rotation: 3,
    date: "Feb 2024"
  },
  {
    id: 5,
    initials: "DR",
    name: "David Ross",
    role: "Formula 1 Driver",
    deal: "Coastal Retreat",
    location: "Monaco",
    price: "€18.5M",
    content: "Privacy was my number one concern. The team handled everything with absolute confidentiality. I was moved in before the press even knew the property was sold.",
    rotation: -3,
    date: "Nov 2023"
  }
];

const Reviews: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="w-full py-32 bg-[#F4F4F0] text-[#1A1A1A] overflow-hidden relative">
      
      {/* Background Grid Pattern for "Drafting Table" feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }} 
      />

      <SectionHeading number="07" title="Client Voices" subtitle="The Black Book" />
      
      <div className="container mx-auto px-6 md:px-12 mb-12">
          <p className="max-w-2xl font-sans-tech text-sm text-neutral-500 leading-relaxed">
              Our reputation is built on the quiet satisfaction of the world's most discerning individuals. 
              Here is what they say when the deal is closed.
          </p>
      </div>

      {/* Draggable Area */}
      <div ref={containerRef} className="w-full overflow-hidden cursor-grab active:cursor-grabbing pl-6 md:pl-12 py-12">
        <motion.div 
            drag="x"
            dragConstraints={{ right: 0, left: -1400 }} // Adjust based on content width
            className="flex gap-8 md:gap-16 w-max pr-24"
        >
          {reviews.map((review) => (
            <motion.div 
              key={review.id}
              initial={{ rotate: review.rotation }}
              whileHover={{ rotate: 0, scale: 1.02, y: -10, zIndex: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-[85vw] md:w-[450px] bg-white p-8 md:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-black/5 flex flex-col justify-between min-h-[500px]"
            >
               {/* Paper Texture Overlay */}
               <div className="absolute inset-0 opacity-50 pointer-events-none mix-blend-multiply bg-[#fafafa]" 
                    style={{ filter: 'url(#paper-noise)' }} 
               />
               
               {/* Top Meta: Verified Stamp */}
               <div className="flex justify-between items-start border-b border-black/5 pb-6 mb-8 relative z-10">
                   <div className="flex flex-col">
                       <span className="font-sans-tech text-[9px] uppercase tracking-widest text-neutral-400">Transaction</span>
                       <span className="font-serif-display text-lg font-bold mt-1">{review.deal}</span>
                   </div>
                   <div className="flex items-center gap-2 px-3 py-1 bg-green-50/50 border border-green-900/10 rounded-full">
                       <CheckCircle2 size={12} className="text-green-800" />
                       <span className="font-sans-tech text-[9px] uppercase tracking-widest text-green-800 font-bold">Verified</span>
                   </div>
               </div>

               {/* Quote Content */}
               <div className="relative z-10 mb-8">
                   <Quote className="w-8 h-8 text-neutral-200 mb-4" />
                   <p className="font-serif-display text-2xl md:text-3xl leading-relaxed text-neutral-800">
                       "{review.content}"
                   </p>
               </div>

               {/* Bottom: Client & Deal Data */}
               <div className="mt-auto relative z-10 bg-[#F9F9F7] -mx-8 -mb-12 md:-mx-12 md:-mb-12 p-8 border-t border-black/5">
                   <div className="flex items-center gap-4 mb-6">
                       <div className="w-10 h-10 bg-[#1A1A1A] text-white rounded-full flex items-center justify-center font-serif-display text-lg">
                           {review.initials}
                       </div>
                       <div>
                           <p className="font-bold text-sm uppercase tracking-wider">{review.name}</p>
                           <p className="text-[10px] text-neutral-500 uppercase tracking-widest">{review.role}</p>
                       </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/5">
                       <div>
                           <p className="text-[9px] text-neutral-400 uppercase tracking-widest mb-1">Location</p>
                           <div className="flex items-center gap-1 font-sans-tech text-xs font-bold">
                               <MapPin size={10} /> {review.location}
                           </div>
                       </div>
                       <div>
                           <p className="text-[9px] text-neutral-400 uppercase tracking-widest mb-1">Deal Value</p>
                           <p className="font-sans-tech text-xs font-bold">{review.price}</p>
                       </div>
                   </div>
               </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;

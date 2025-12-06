
import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { ArrowUpRight, ArrowRight, ArrowLeft, MapPin, BedDouble, Bath, Square } from 'lucide-react';

const categories = ["All", "Penthouses", "Estates", "Historic", "Modern"];

const properties = [
  {
    id: 1,
    title: "The Glass Horizon",
    location: "Beverly Hills, CA",
    price: "$12,500,000",
    image: "https://images.unsplash.com/photo-1600596542815-2495db98dada?q=80&w=2600&auto=format&fit=crop",
    beds: 5,
    baths: 6,
    sqft: "6,200",
    tag: "Exclusive"
  },
  {
    id: 2,
    title: "Villa Serenite",
    location: "Côte d'Azur, France",
    price: "€8,750,000",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2600&auto=format&fit=crop",
    beds: 6,
    baths: 7,
    sqft: "5,800",
    tag: "New Listing"
  },
  {
    id: 3,
    title: "Skyline Penthouse",
    location: "New York, NY",
    price: "$22,000,000",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2600&auto=format&fit=crop",
    beds: 3,
    baths: 3.5,
    sqft: "4,100",
    tag: "Pending"
  },
  {
    id: 4,
    title: "Kyoto Retreat",
    location: "Kyoto, Japan",
    price: "¥450,000,000",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2600&auto=format&fit=crop",
    beds: 4,
    baths: 4,
    sqft: "3,200",
    tag: "Rare Find"
  },
  {
    id: 5,
    title: "Desert Mirage",
    location: "Palm Springs, CA",
    price: "$5,200,000",
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2600&auto=format&fit=crop",
    beds: 4,
    baths: 5,
    sqft: "4,500",
    tag: "Architectural"
  }
];

const Properties: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });
  const x = useMotionValue(0);

  useEffect(() => {
    const calculateConstraints = () => {
      if (trackRef.current && containerRef.current) {
        const trackWidth = trackRef.current.scrollWidth;
        const containerWidth = containerRef.current.offsetWidth;
        // We want to drag to the left until the right edge of the track meets the right edge of the container
        // Max scroll (left value) should be negative (containerWidth - trackWidth)
        const maxScroll = Math.min(containerWidth - trackWidth, 0);
        setConstraints({ left: maxScroll, right: 0 });
      }
    };

    calculateConstraints();
    // Re-calculate on window resize to handle responsiveness
    window.addEventListener('resize', calculateConstraints);
    
    // Safety check for image loading pushing layout
    const timeout = setTimeout(calculateConstraints, 1000);

    return () => {
        window.removeEventListener('resize', calculateConstraints);
        clearTimeout(timeout);
    };
  }, []);

  const slideLeft = () => {
    const current = x.get();
    // Move to the right (positive direction)
    // Clamp to 0 (start)
    const newX = Math.min(current + 400, 0); 
    animate(x, newX, { type: "spring", stiffness: 300, damping: 30 });
  };

  const slideRight = () => {
    const current = x.get();
    // Move to the left (negative direction)
    // Clamp to max scroll (constraints.left)
    const newX = Math.max(current - 400, constraints.left); 
    animate(x, newX, { type: "spring", stiffness: 300, damping: 30 });
  };

  return (
    <section className="relative bg-[#F4F4F0] text-[#1A1A1A] py-24 md:py-32 overflow-hidden">
      
      {/* Header Layout */}
      <div className="container mx-auto px-6 md:px-12 mb-12 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
                 <SectionHeading number="02" title="The Collection" subtitle="Curated Residences" />
            </div>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6 md:mb-0">
                {categories.map(cat => (
                    <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all border border-black/10 hover:border-black ${activeCategory === cat ? 'bg-black text-white' : 'bg-transparent text-neutral-500'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* Slider Container - Masking Parent */}
      <div 
        ref={containerRef}
        className="w-full overflow-hidden pl-6 md:pl-12 cursor-grab active:cursor-grabbing"
      >
        <motion.div 
            ref={trackRef}
            drag="x"
            dragConstraints={constraints}
            style={{ x }}
            className="flex gap-6 md:gap-8 w-max pr-12 md:pr-24"
        >
            {properties.map((prop, index) => (
                <div 
                    key={prop.id} 
                    className="relative w-[85vw] md:w-[28vw] group select-none"
                >
                    {/* Image */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200 mb-6">
                        <img 
                            src={prop.image} 
                            alt={prop.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                            draggable="false"
                        />
                        <div className="absolute top-4 left-4 z-10">
                            <span className="bg-[#F4F4F0] text-black px-3 py-1 text-[9px] uppercase tracking-widest font-bold border border-black/5 shadow-sm">
                                {prop.tag}
                            </span>
                        </div>
                        {/* Hover Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-col border-l border-black/10 pl-6 transition-all duration-300 group-hover:border-black">
                        <div className="flex justify-between items-baseline mb-2">
                             <h3 className="font-serif-display text-2xl md:text-3xl">{prop.title}</h3>
                             <p className="font-sans-tech text-lg font-medium">{prop.price}</p>
                        </div>
                        
                        <div className="flex items-center gap-1 text-neutral-500 text-[10px] uppercase tracking-widest font-sans-tech mb-4">
                            <MapPin size={12} /> {prop.location}
                        </div>

                        <div className="grid grid-cols-3 gap-4 border-t border-black/5 pt-4">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] uppercase text-neutral-400">Beds</span>
                                <div className="flex items-center gap-2">
                                    <BedDouble size={14} />
                                    <span className="text-sm font-bold">{prop.beds}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] uppercase text-neutral-400">Baths</span>
                                <div className="flex items-center gap-2">
                                    <Bath size={14} />
                                    <span className="text-sm font-bold">{prop.baths}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] uppercase text-neutral-400">Sqft</span>
                                <div className="flex items-center gap-2">
                                    <Square size={14} />
                                    <span className="text-sm font-bold">{prop.sqft}</span>
                                </div>
                            </div>
                        </div>
                        
                        <button className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:gap-4 transition-all">
                            View Residence <ArrowUpRight size={14} />
                        </button>
                    </div>
                </div>
            ))}

            {/* View All End Card */}
            <div className="w-[85vw] md:w-[20vw] aspect-[3/4] bg-[#1A1A1A] text-[#F4F4F0] flex flex-col justify-center items-center p-8 text-center group cursor-pointer hover:bg-black transition-colors">
                <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <ArrowRight size={24} />
                </div>
                <h3 className="font-serif-display text-3xl">View All Listings</h3>
                <p className="mt-4 text-[10px] uppercase tracking-widest text-neutral-500">Discover 45+ Properties</p>
            </div>

        </motion.div>
      </div>

      {/* Navigation Controls */}
      <div className="container mx-auto px-6 md:px-12 mt-12 md:mt-16 flex items-center justify-between">
          <div className="flex gap-2">
               <button onClick={slideLeft} className="w-12 h-12 border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                   <ArrowLeft size={18} />
               </button>
               <button onClick={slideRight} className="w-12 h-12 border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                   <ArrowRight size={18} />
               </button>
          </div>

          <div className="hidden md:flex items-center gap-4 w-64">
              <span className="text-[10px] font-bold">01</span>
              <div className="flex-1 h-[2px] bg-black/10 relative overflow-hidden">
                  <motion.div 
                     className="absolute top-0 left-0 h-full bg-black"
                     style={{ 
                        // Visual progress bar estimate
                        width: "30%", 
                        left: "0%"
                     }}
                     animate={{
                         // Simple progress approximation based on x value vs constraint
                         // x goes from 0 to constraints.left (negative)
                         // 0% -> 0
                         // 100% -> constraints.left
                         left: `${Math.abs(constraints.left) > 0 ? (Math.abs(x.get()) / Math.abs(constraints.left)) * 70 : 0}%` 
                     }}
                  />
              </div>
              <span className="text-[10px] font-bold">0{properties.length}</span>
          </div>
      </div>

    </section>
  );
};

export default Properties;

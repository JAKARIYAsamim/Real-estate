
import React from 'react';
import { ArrowRight, MapPin, Clock, Phone } from 'lucide-react';

const offices = [
    { city: "New York", address: "1001 Fifth Avenue", time: "09:42 AM", status: "Open" },
    { city: "London", address: "14 Curzon Street, Mayfair", time: "02:42 PM", status: "Open" },
    { city: "Dubai", address: "DIFC, Gate Village 03", time: "06:42 PM", status: "Closing" },
];

const Contact: React.FC = () => {
  return (
    <section className="w-full bg-[#EBEBE6] border-t border-black/10 text-[#1A1A1A]">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
            
            {/* Left Column: Global Presence */}
            <div className="p-8 md:p-24 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-between relative bg-[#EBEBE6]">
                <div>
                    <span className="font-sans-tech text-xs uppercase tracking-widest text-neutral-500 font-bold mb-8 block">09 — Global Presence</span>
                    <h2 className="font-serif-display text-5xl md:text-7xl mb-12">
                        Private<br />Consultation
                    </h2>
                    
                    <p className="font-sans-tech text-sm leading-7 text-neutral-600 max-w-md mb-16">
                        We invite you to discuss your property requirements with our senior partners. 
                        Please complete the form to request a confidential consultation.
                    </p>
                </div>

                <div className="space-y-12">
                    {offices.map((office, i) => (
                        <div key={i} className="group cursor-default">
                            <div className="flex justify-between items-baseline mb-2">
                                <h3 className="font-serif-display text-2xl group-hover:italic transition-all">{office.city}</h3>
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${office.status === 'Open' ? 'bg-green-500 animate-pulse' : 'bg-orange-400'}`} />
                                    <span className="font-sans-tech text-[10px] uppercase tracking-widest text-neutral-500">{office.time}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1 pl-4 border-l border-black/10 group-hover:border-black transition-colors">
                                <p className="font-sans-tech text-xs text-neutral-500 uppercase tracking-wider">{office.address}</p>
                                <p className="font-sans-tech text-xs text-neutral-400 uppercase tracking-widest font-bold mt-1">{office.status}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Decorative Map BG */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-center bg-cover" />
            </div>

            {/* Right Column: Contract Form */}
            <div className="p-8 md:p-24 bg-white relative">
                 <div className="max-w-xl mx-auto h-full flex flex-col justify-center">
                    <div className="mb-12 flex justify-between items-end">
                        <span className="font-sans-tech text-[10px] uppercase tracking-widest border border-black/20 px-2 py-1">Secure Channel</span>
                        <Phone size={20} className="text-neutral-400" />
                    </div>

                    <form className="space-y-12">
                        <div className="group">
                            <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 mb-4 group-focus-within:text-black transition-colors">
                                01 / Full Name
                            </label>
                            <input 
                                type="text" 
                                className="w-full bg-transparent border-b border-neutral-200 py-4 font-serif-display text-2xl focus:outline-none focus:border-black transition-colors placeholder:text-neutral-200"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="group">
                                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 mb-4 group-focus-within:text-black transition-colors">
                                    02 / Email Address
                                </label>
                                <input 
                                    type="email" 
                                    className="w-full bg-transparent border-b border-neutral-200 py-4 font-sans-tech text-lg focus:outline-none focus:border-black transition-colors"
                                    placeholder="name@company.com"
                                />
                            </div>
                            <div className="group">
                                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 mb-4 group-focus-within:text-black transition-colors">
                                    03 / Inquiry Type
                                </label>
                                <select className="w-full bg-transparent border-b border-neutral-200 py-4 font-sans-tech text-lg focus:outline-none focus:border-black transition-colors">
                                    <option>Acquisition</option>
                                    <option>Divestment</option>
                                    <option>Advisory</option>
                                    <option>Press</option>
                                </select>
                            </div>
                        </div>

                        <div className="group">
                            <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 mb-4 group-focus-within:text-black transition-colors">
                                04 / Context (Optional)
                            </label>
                            <textarea 
                                rows={3}
                                className="w-full bg-transparent border-b border-neutral-200 py-4 font-sans-tech text-lg focus:outline-none focus:border-black transition-colors resize-none"
                                placeholder="Specific requirements or property references..."
                            />
                        </div>

                        <div className="pt-8">
                            <button className="w-full group relative bg-[#1A1A1A] text-white py-6 overflow-hidden">
                                <span className="relative z-10 flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.3em] group-hover:gap-8 transition-all">
                                    Request Consultation <ArrowRight size={14} />
                                </span>
                                <div className="absolute inset-0 bg-neutral-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
                            </button>
                            <p className="text-center text-[9px] text-neutral-400 uppercase tracking-widest mt-4">
                                Protected by SSL. Your information is strictly confidential.
                            </p>
                        </div>
                    </form>
                 </div>
            </div>
        </div>
    </section>
  );
};

export default Contact;

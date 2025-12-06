
import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Properties from './components/Properties';
import VideoSection from './components/VideoSection';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/ui/Loader';
import Cursor from './components/ui/Cursor';
import { Navbar } from './components/ui/Navbar';
import { RevealSection } from './components/ui/RevealSection';

function App() {
  const [loading, setLoading] = useState(true);

  // Prevent scroll while loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [loading]);

  return (
    <main className="relative w-full min-h-screen bg-[#EBEBE6] overflow-x-hidden selection:bg-black selection:text-white cursor-none">
      
      {/* Custom Cursor */}
      <Cursor />

      {/* Loading Screen */}
      <AnimatePresence>
        {loading && <Loader onLoadingComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Global Navigation */}
      <Navbar />

      {/* Noise Texture Overlay */}
      <div 
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
      
      {/* Main Content with Cinematic Reveals and IDs */}
      <Hero />
      
      <RevealSection id="about">
        <About />
      </RevealSection>
      
      <RevealSection id="properties">
        <Properties />
      </RevealSection>
      
      <RevealSection>
        <VideoSection />
      </RevealSection>
      
      <RevealSection id="services">
        <Services />
      </RevealSection>
      
      <RevealSection id="gallery">
        <Gallery />
      </RevealSection>
      
      <RevealSection id="team">
        <Team />
      </RevealSection>
      
      <RevealSection id="testimonials">
        <Testimonials />
      </RevealSection>
      
      <RevealSection>
        <Reviews />
      </RevealSection>
      
      <RevealSection id="faq">
        <FAQ />
      </RevealSection>
      
      <RevealSection id="contact">
        <Contact />
      </RevealSection>
      
      <Footer />
    </main>
  );
}

export default App;

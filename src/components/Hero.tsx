import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Hero = ({ onNavigate }: { onNavigate?: (page: 'landing' | 'auth' | 'dashboard') => void }) => {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center pt-20 relative z-10 w-full px-6 lg:px-12">
      <div className="max-w-4xl mix-blend-difference flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="inline-block mb-8 px-5 py-2 rounded-full border border-white/20 backdrop-blur-md text-xs md:text-sm font-semibold text-brand-neon uppercase tracking-widest bg-brand-neon/10"
        >
          Skill-to-Startup Pipeline V2.0
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Ignite Your 
          <br />
          <span className="italic font-serif font-light text-brand-neon/90 tracking-normal drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">Potential.</span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto mb-16 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          The ultimate ecosystem designed to fluidly transition you from acquiring cutting-edge skills to launching disruptive startups. Build, iterate, dominate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full"
        >
          <MagneticButton>
            <button onClick={() => onNavigate && onNavigate('auth')} className="group relative flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-brand-neon text-white font-semibold text-lg overflow-hidden transition-all shadow-[0_0_30px_rgba(168,85,247,0.4)] w-full sm:w-auto cursor-none hover:scale-105">
              <span className="relative z-10 tracking-wide">Start Building</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            </button>
          </MagneticButton>
          
          <MagneticButton>
            <button className="text-sm font-medium uppercase tracking-widest text-gray-400 hover:text-white transition-colors flex items-center gap-3 py-2 cursor-none">
              <span className="p-3 rounded-full border border-gray-600 group-hover:bg-white group-hover:text-black transition-all">▶</span> Play Manifesto
            </button>
          </MagneticButton>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-bold rotate-90 mb-10 transform origin-center">Scroll</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-brand-accent to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;

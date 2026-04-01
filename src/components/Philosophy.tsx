import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Philosophy = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);
  const y = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [100, 0, -100]);

  return (
    <section ref={targetRef} id="philosophy" className="min-h-screen w-full relative z-10 flex items-center justify-center py-32">
      <motion.div 
        style={{ opacity, y }}
        className="max-w-4xl px-6 text-center"
      >
        <h2 className="text-sm uppercase tracking-[0.4em] text-brand-neon font-semibold mb-12">The Shift</h2>
        <p className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-white mb-8 mix-blend-difference">
          We don't just teach <span className="italic font-serif text-gray-500">skills.</span> We architect <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-neon">founders.</span>
        </p>
        <p className="text-lg md:text-2xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
          The gap between learning a technology and building a profitable company is monumental. EntreSkill Hub forces you across that chasm through sheer velocity, liquid teaming, and immediate execution.
        </p>
      </motion.div>
    </section>
  );
};

export default Philosophy;

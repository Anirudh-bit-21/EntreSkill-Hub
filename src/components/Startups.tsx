import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const startups = [
  { id: 1, name: 'Nebula Nexus', category: 'Web3 / DeFi', status: 'Funded', desc: 'A decentralized exchange protocol for infinite liquidity.' },
  { id: 2, name: 'IntelliShare', category: 'AI / SaaS', status: 'Scaling', desc: 'AI-driven knowledge management system tailored for research labs.' },
  { id: 3, name: 'CyberVoid', category: 'Cybersecurity', status: 'MVP', desc: 'Predictive threat modeling using state-of-the-art transformer networks.' },
  { id: 4, name: 'Quantum Core', category: 'Deep Tech', status: 'Beta', desc: 'Optimizing supply chains through quantum annealing heuristics.' }
];

const Startups = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["20%", "-40%"]);

  return (
    <section ref={targetRef} id="startups" className="min-h-[150vh] w-full relative z-10 overflow-hidden py-32">
      <div className="sticky top-1/4">
        <div className="px-6 md:px-12 mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Architected Here.</h2>
          <p className="text-gray-400 text-lg md:text-xl font-light">The next generation of unicorns, built by EntreSkill alumni.</p>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-12 w-max cursor-grab active:cursor-grabbing">
          {startups.map((startup) => (
            <div 
              key={startup.id}
              className="group w-[300px] md:w-[450px] aspect-[4/5] bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 flex flex-col justify-between hover:border-brand-accent/50 transition-colors relative overflow-hidden"
            >
              {/* Internal Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-brand-neon/0 via-transparent to-brand-neon/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div>
                <div className="flex justify-between items-start mb-6 w-full">
                  <span className="text-xs font-mono text-brand-neon px-3 py-1 bg-brand-neon/10 rounded-full border border-brand-neon/20">
                    {startup.category}
                  </span>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    {startup.status}
                  </span>
                </div>
                <h3 className="text-3xl font-bold mb-4">{startup.name}</h3>
                <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed">
                  {startup.desc}
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  ↗
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Startups;

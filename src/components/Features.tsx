import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Terminal, Users, Rocket, Zap } from 'lucide-react';

const featuresList = [
  {
    icon: Terminal,
    title: "Deep Tech Skills",
    desc: "Master AI, Web3, and complex full-stack architectures through immersive, hands-on modules."
  },
  {
    icon: Users,
    title: "Liquid Teaming",
    desc: "Algorithmic matchmaking finds the perfect co-founders based on complementary traits and ambitions."
  },
  {
    icon: Zap,
    title: "Hyper-Velocity MVP",
    desc: "Utilize our proprietary frameworks to transition from ideation to initial deployment in days, not months."
  },
  {
    icon: Rocket,
    title: "Venture Launchpad",
    desc: "Direct access to seed capital, industry mentors, and a highly active community of early adopters."
  }
];

const Features = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section ref={ref} id="features" className="min-h-screen py-32 w-full relative z-10 flex flex-col items-center">
      <div className="text-center mb-24 max-w-3xl">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 1 }}
        >
          The Engine of Innovation.
        </motion.h2>
        <motion.p
          className="text-gray-400 text-lg md:text-xl font-light"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          EntreSkill Hub provides an unparalleled environment where raw talent gets synthesized into scalable, real-world startups.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
      >
        {featuresList.map((feature, idx) => (
          <motion.div 
            key={idx}
            variants={cardVariants}
            className="group relative bg-[#111] p-10 rounded-3xl border border-white/5 overflow-hidden transition-all hover:border-brand-accent/50 hover:bg-[#161616]"
          >
            {/* Hover Glow Effect */}
            <div className="absolute top-0 right-0 p-32 bg-brand-accent/20 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

            <div className="relative z-10">
              <feature.icon className="w-12 h-12 text-gray-500 mb-6 group-hover:text-brand-neon transition-colors" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-brand-accent transition-colors">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">{feature.desc}</p>
            </div>
            
            {/* Top border highlight pseudo */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-neon/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Features;

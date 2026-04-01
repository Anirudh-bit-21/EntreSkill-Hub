import React from 'react';
import MagneticButton from './MagneticButton';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#050505] text-white pt-32 pb-8 px-6 lg:px-12 relative z-20 mt-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <div className="w-full flex flex-col lg:flex-row justify-between pb-24 border-b border-white/10 gap-16">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-6">Ready to disrupt?</h2>
            <p className="text-gray-400 font-light mb-8">
              Join a curated community of highly driven individuals. Access deep tech courses, liquid teaming, and venture capital.
            </p>
            <div className="flex gap-4 w-full">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-full px-6 py-3 flex-grow focus:outline-none focus:border-brand-accent transition-colors cursor-none"
              />
              <button className="bg-white text-black font-semibold rounded-full px-8 py-3 hover:bg-brand-neon hover:text-white transition-all cursor-none">
                Join
              </button>
            </div>
          </div>

          <div className="flex gap-16">
            <div className="flex flex-col gap-4">
              <span className="font-semibold text-gray-500 uppercase tracking-widest text-xs mb-2">Platform</span>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Curriculum</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Startups</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Mentors</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-semibold text-gray-500 uppercase tracking-widest text-xs mb-2">Socials</span>
              <MagneticButton>
                <a href="#" className="flex items-center gap-1 text-gray-300 hover:text-brand-neon transition-colors cursor-none">
                  Twitter <ArrowUpRight className="w-3 h-3" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="#" className="flex items-center gap-1 text-gray-300 hover:text-brand-neon transition-colors cursor-none">
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="#" className="flex items-center gap-1 text-gray-300 hover:text-brand-neon transition-colors cursor-none">
                  Discord <ArrowUpRight className="w-3 h-3" />
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Massive Text Effect */}
        <div className="w-full pt-16 pb-8 overflow-hidden flex justify-center items-center select-none pointer-events-none">
          <h1 className="text-[12vw] sm:text-[15vw] font-bold leading-none tracking-tighter text-white/5">
            ENTRESKILL
          </h1>
        </div>
        
        <div className="w-full flex justify-between items-center text-xs text-gray-600 font-mono mt-8">
          <span>© 2026 EntreSkill Hub. All rights reserved.</span>
          <span>Designed & Built with AI.</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

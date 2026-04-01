import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';

const links = ['Philosophy', 'Features', 'Startups'];

const Navbar = ({ onNavigate }: { onNavigate?: (page: 'landing' | 'auth' | 'dashboard') => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const el = document.getElementById(sectionId.toLowerCase());
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-[80] px-6 py-4 flex items-center justify-between pointer-events-none transition-all duration-300 ${scrolled ? 'bg-black/20 backdrop-blur-xl border-b border-white/5' : ''}`}
    >
      {/* Brand */}
      <MagneticButton className="pointer-events-auto">
        <div className="flex items-center gap-3 cursor-none" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-accent to-brand-neon flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
            <Code2 className="text-white w-5 h-5" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tighter hidden sm:block text-white">Entre<span className="text-brand-neon">Skill</span></span>
        </div>
      </MagneticButton>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 pointer-events-auto">
        {links.map((item) => (
          <li key={item}>
            <a 
              href={`#${item.toLowerCase()}`} 
              onClick={(e) => scrollToSection(e, item)}
              className="text-xs font-semibold text-gray-300 hover:text-white transition-colors uppercase tracking-[0.2em] cursor-none relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-neon transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
        ))}
      </ul>

      {/* CTA action */}
      <div className="hidden md:block pointer-events-auto">
        <MagneticButton>
          <button onClick={() => onNavigate && onNavigate('auth')} className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-brand-neon hover:text-white transition-all duration-300 cursor-none">
            Launch App
          </button>
        </MagneticButton>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden pointer-events-auto cursor-none -mr-2">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-3 text-white">
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-3xl border-b border-white/10 pointer-events-auto md:hidden"
          >
            <ul className="flex flex-col p-6 gap-6">
              {links.map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    onClick={(e) => scrollToSection(e, item)}
                    className="text-lg font-bold text-gray-300 hover:text-brand-neon transition-colors uppercase tracking-widest cursor-none block"
                  >
                    {item}
                  </a>
                </li>
              ))}
              <div className="w-full h-[1px] bg-white/10 my-2"></div>
              <button 
                onClick={() => {
                  if (onNavigate) onNavigate('auth');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-4 rounded-xl bg-brand-neon text-white font-semibold cursor-none text-center"
              >
                Launch App
              </button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AuthPage = ({ navigate }: { navigate: (page: 'landing' | 'auth' | 'dashboard') => void }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      login(name, email);
      navigate('dashboard');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center -mt-20 z-20 px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md p-10 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.15)]"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-accent to-brand-neon flex items-center justify-center mb-4">
            <Code2 className="text-white w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Access Portal</h2>
          <p className="text-gray-400 text-sm font-light text-center">Login to your EntreSkill dashboard to continue building.</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold px-2">Alias / Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-neon transition-colors"
              placeholder="e.g. Satoshi"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-gray-500 font-semibold px-2">Secure Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-neon transition-colors"
              placeholder="founder@startup.com"
              required
            />
          </div>

          <button 
            type="submit"
            className="group relative mt-4 flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-brand-neon text-white font-bold transition-all hover:scale-[1.02] overflow-hidden"
          >
            <span className="relative z-10">Authenticate</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <button onClick={() => navigate('landing')} className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest">
            ← Return to Surface
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;

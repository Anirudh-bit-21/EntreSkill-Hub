import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { mockData } from '../data/mockData';
import { Terminal, Users, LogOut, Code2, Rocket } from 'lucide-react';

const Dashboard = ({ navigate }: { navigate: (page: 'landing' | 'auth' | 'dashboard') => void }) => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'modules' | 'matchmaking'>('modules');

  if (!user) {
    navigate('auth');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('landing');
  };

  return (
    <div className="relative min-h-screen w-full flex bg-black z-20">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-64 border-r border-white/5 bg-[#050505] hidden md:flex flex-col justify-between py-8 px-6 backdrop-blur-3xl sticky top-0 h-screen"
      >
        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-8 rounded-full bg-brand-neon flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              <Code2 className="text-white w-4 h-4" />
            </div>
            <span className="font-bold tracking-tight text-white">EntreSkill</span>
          </div>

          <nav className="flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('modules')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'modules' ? 'bg-white/10 text-white' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'}`}
            >
              <Terminal className="w-4 h-4" /> My Modules
            </button>
            <button 
              onClick={() => setActiveTab('matchmaking')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'matchmaking' ? 'bg-brand-neon/20 text-brand-neon border border-brand-neon/30' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'}`}
            >
              <Users className="w-4 h-4" /> Matchmaking
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-white/5 hover:text-gray-300 transition-all font-medium text-sm">
              <Rocket className="w-4 h-4" /> My Ventures
            </button>
          </nav>
        </div>

        <div>
          <div className="flex flex-col gap-1 mb-6 px-4">
            <span className="text-xs uppercase text-gray-600 font-semibold tracking-widest">Logged in as</span>
            <span className="text-sm font-bold text-white truncate">{user.name}</span>
            <span className="text-xs text-brand-neon capitalize tracking-wider font-mono bg-brand-neon/10 px-2 py-0.5 rounded-sm inline-block w-max mt-1">{user.role}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 w-full transition-all font-medium text-sm"
          >
            <LogOut className="w-4 h-4" /> Disconnect
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 px-8 py-10 h-screen overflow-y-auto w-full">
        {/* Mobile Nav Top Bar */}
        <div className="flex md:hidden justify-between items-center mb-8 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Code2 className="text-brand-neon w-6 h-6" />
            <span className="font-bold text-white">EntreSkill</span>
          </div>
          <button onClick={handleLogout} className="text-xs uppercase text-gray-500 tracking-widest">Exit</button>
        </div>

        <header className="mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight mb-2"
          >
            Welcome back, {user.name.split(' ')[0]}.
          </motion.h1>
          <p className="text-gray-400 font-light">Your skill-to-startup pipeline is waiting.</p>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'modules' && (
            <motion.div 
              key="modules"
              initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3 }}
            >
              <h2 className="text-sm uppercase tracking-widest text-brand-neon font-bold mb-6">Active Modules</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockData.skills.map((skill) => (
                  <div key={skill.id} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all group">
                    <div className="flex justify-between items-start mb-8">
                      <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center border border-white/10 group-hover:border-brand-accent transition-colors">
                        <Terminal className="text-gray-400 w-5 h-5 group-hover:text-brand-neon transition-colors" />
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full border font-mono ${skill.progress === 100 ? 'text-green-400 border-green-400/30 bg-green-400/10' : skill.progress === 0 ? 'text-gray-500 border-gray-600 bg-gray-600/10' : 'text-brand-neon border-brand-neon/30 bg-brand-neon/10'}`}>
                        {skill.progress}%
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{skill.title}</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-6">{skill.status}</p>
                    
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full ${skill.progress === 100 ? 'bg-green-400' : 'bg-brand-neon'}`} style={{ width: `${skill.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'matchmaking' && (
            <motion.div 
              key="matchmaking"
              initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3 }}
            >
              <h2 className="text-sm uppercase tracking-widest text-brand-neon font-bold mb-6">Startup Alchemy</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Startups Looking for people */}
                <div>
                  <h3 className="text-white font-medium mb-4">Ventures Seeking Talent</h3>
                  <div className="flex flex-col gap-4">
                    {mockData.startups.map((startup) => (
                      <div key={startup.id} className="p-5 bg-gradient-to-tr from-[#111] to-[#0a0a0a] rounded-2xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-brand-neon/50 cursor-pointer transition-colors">
                        <div>
                          <h4 className="font-semibold text-white text-lg">{startup.name}</h4>
                          <div className="flex gap-2 mt-2">
                            {startup.lookingFor.map(role => (
                              <span key={role} className="text-[10px] uppercase font-mono tracking-widest px-2 py-1 bg-white/5 text-gray-300 rounded border border-white/10">{role}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-brand-neon font-bold text-2xl">{startup.matchPercentage}%</span>
                          <span className="text-xs text-gray-500 uppercase">Match Score</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CoFounders looking */}
                <div>
                  <h3 className="text-white font-medium mb-4">Potential Co-Founders</h3>
                  <div className="flex flex-col gap-4">
                    {mockData.teammates.map((teammate) => (
                      <div key={teammate.id} className="p-5 bg-gradient-to-tr from-[#111] to-[#0a0a0a] rounded-2xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-brand-neon/50 cursor-pointer transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-bold">{teammate.name[0]}</div>
                          <div>
                            <h4 className="font-semibold text-white">{teammate.name}</h4>
                            <p className="text-xs text-brand-accent">{teammate.role}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-brand-neon font-bold text-xl">{teammate.matchPercentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Dashboard;

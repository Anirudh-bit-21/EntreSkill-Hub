import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Philosophy from '../components/Philosophy';
import Startups from '../components/Startups';
import Footer from '../components/Footer';
import Loader from '../components/Loader';

const LandingPage = ({ navigate }: { navigate: (page: 'landing' | 'auth' | 'dashboard') => void }) => {
  return (
    <>
      {/* 3D Preloader */}
      <Loader onLoaded={() => {}} />

      {/* Main Content Overlay */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <Navbar onNavigate={navigate} />
        
        <main className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto">
          <Hero onNavigate={navigate} />
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-brand-neon to-transparent"></div>
          <Philosophy />
          <Features />
          <Startups />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default LandingPage;

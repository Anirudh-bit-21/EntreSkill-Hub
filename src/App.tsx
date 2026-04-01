import React, { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import FluidCanvas from './components/FluidCanvas';
import { AuthProvider } from './context/AuthContext';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';

function AppContent() {
  // Using explicit state routing instead of react-router since npm install was cancelled
  const [currentPage, setCurrentPage] = useState<'landing' | 'auth' | 'dashboard'>('landing');

  return (
    <>
      <CustomCursor />
      
      {/* 3D Background only visible on landing/auth */}
      {currentPage !== 'dashboard' && (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-60 mix-blend-screen">
          <FluidCanvas />
        </div>
      )}

      {/* State-based Router */}
      {currentPage === 'landing' && <LandingPage navigate={setCurrentPage} />}
      {currentPage === 'auth' && <AuthPage navigate={setCurrentPage} />}
      {currentPage === 'dashboard' && <Dashboard navigate={setCurrentPage} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <div className="relative min-h-screen bg-black overflow-hidden w-full text-white">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App;

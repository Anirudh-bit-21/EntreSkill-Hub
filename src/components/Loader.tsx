import React from 'react';
import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onLoaded }: { onLoaded: () => void }) => {
  const { progress } = useProgress();
  const [loadingComplete, setLoadingComplete] = React.useState(false);

  React.useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setLoadingComplete(true);
        onLoaded();
      }, 800);
    }
  }, [progress, onLoaded]);

  return (
    <AnimatePresence>
      {!loadingComplete && (
        <motion.div 
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-dark/90 backdrop-blur-2xl"
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-64 relative mb-6">
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-brand-neon"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "linear" }}
              />
            </div>
          </div>
          <div className="flex justify-between w-64 text-sm font-light text-gray-400 tracking-widest uppercase">
            <span>Loading Environment</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;

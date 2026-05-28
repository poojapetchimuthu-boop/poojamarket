import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf } from 'lucide-react';

const Loader = ({ finishLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            finishLoading();
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [finishLoading]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-brand-green-50 via-white to-orange-50 dark:from-brand-darkBg dark:via-slate-950 dark:to-brand-darkBg"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="text-center px-4 max-w-sm w-full">
        {/* Animated Leaf Logo */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut"
          }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-xl shadow-brand-green-100 dark:bg-slate-900 dark:shadow-none"
        >
          <Leaf className="h-10 w-10 text-brand-forest animate-pulse" />
        </motion.div>

        {/* Text Logo */}
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 font-display text-2xl font-extrabold tracking-tight text-brand-forest dark:text-brand-green-400"
        >
          Pooja Fruits & Vegetables
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.5 }}
          className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium"
        >
          Harvesting Freshness Daily...
        </motion.p>

        {/* Loading Bar */}
        <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <motion.div 
            className="h-full bg-gradient-to-r from-brand-forest via-brand-green-400 to-brand-orange"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;

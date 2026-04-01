'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative w-24 h-24">
        {/* Outer rotating circle */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-600 border-r-cyan-600"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />

        {/* Middle rotating circle */}
        <motion.div
          className="absolute inset-2 rounded-full border-4 border-transparent border-b-purple-600 border-l-cyan-600"
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        {/* Inner circle */}
        <motion.div
          className="absolute inset-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Loading text */}
      <motion.p
        className="absolute bottom-20 text-purple-400 font-semibold tracking-widest"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        LOADING
      </motion.p>
    </motion.div>
  );
}

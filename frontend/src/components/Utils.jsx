import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 5;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
    >
      <div className="flex items-center gap-3 select-none mb-8">
        <svg className="h-8 w-8 text-brand-red animate-pulse" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L4 7v10l8 5 8-5V7L12 2zm0 3.2l5.5 3.4v6.8L12 18.8l-5.5-3.4V8.6L12 5.2z" />
        </svg>
        <div>
          <h1 className="font-futuristic text-xl font-black tracking-[0.3em] text-white">MARLBORO</h1>
          <span className="text-[10px] block font-futuristic tracking-[0.4em] text-zinc-500 font-bold">INDIA COLLECTION</span>
        </div>
      </div>
      <div className="w-64 h-1 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-brand-red"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-zinc-600 font-futuristic text-xs tracking-[0.2em] mt-4">{progress}%</span>
    </motion.div>
  );
}

export function AwarenessTransition({ isActive, onPeak, onComplete }) {
  useEffect(() => {
    if (isActive) {
      setTimeout(() => {
        if(onPeak) onPeak();
      }, 500);
      setTimeout(() => {
        if(onComplete) onComplete();
      }, 1000);
    }
  }, [isActive, onPeak, onComplete]);

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[90] bg-black pointer-events-none"
    />
  );
}

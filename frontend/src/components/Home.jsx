import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon, ShieldAlert, ChevronLeft, ChevronRight } from 'lucide-react';

import ThreeCanvas, { VARIANTS } from './ThreeCanvas';
import BrandShowcase from './BrandShowcase';
import Calculator from './Calculator';
import AudioEngine from './AudioEngine';
import Awareness from './Awareness';
import { LoadingScreen, AwarenessTransition } from './Utils';

export default function Home() {
  const [activeVariant, setActiveVariant] = useState(VARIANTS[0]);
  const [pageState, setPageState] = useState("showcase");
  const [targetPageState, setTargetPageState] = useState("showcase");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const topSliderRef = useRef(null);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleTransitionToAwareness = () => {
    setTargetPageState("awareness");
    setIsTransitioning(true);
  };

  const handleTransitionToShowcase = () => {
    setTargetPageState("showcase");
    setIsTransitioning(true);
  };

  const handleTransitionPeak = () => {
    setPageState(targetPageState);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
  };

  const handleTopSliderScroll = (direction) => {
    if (topSliderRef.current) {
      const { scrollLeft } = topSliderRef.current;
      const scrollTo = direction === "left" ? scrollLeft - 200 : scrollLeft + 200;
      topSliderRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 bg-[var(--background)] text-[var(--foreground)]">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      {!isLoading && (
        <>
          <AudioEngine />
          {pageState === "showcase" && (
            <button
              onClick={toggleTheme}
              className="fixed top-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-black/40 text-zinc-800 dark:text-white backdrop-blur-md transition-all duration-300 hover:border-brand-red/40 hover:bg-zinc-100 dark:hover:bg-black/60 active:scale-95 shadow-md"
            >
              {isDarkMode ? <Sun className="h-4 w-4 text-zinc-300" /> : <Moon className="h-4 w-4 text-zinc-800" />}
            </button>
          )}
        </>
      )}
      {!isLoading && (
        <div className="relative w-full flex flex-col gap-24">
          <header className="fixed top-0 left-0 w-full z-40 px-8 py-6 border-b border-zinc-200 dark:border-white/5 bg-white/85 dark:bg-black/70 backdrop-blur-xl transition-all duration-500">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3 select-none">
                <svg className="h-5 w-5 text-brand-red animate-pulse" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L4 7v10l8 5 8-5V7L12 2zm0 3.2l5.5 3.4v6.8L12 18.8l-5.5-3.4V8.6L12 5.2z" />
                </svg>
                <div>
                  <h1 className="font-futuristic text-[11px] font-black tracking-[0.3em] text-zinc-900 dark:text-white">MARLBORO</h1>
                  <span className="text-[6px] block font-futuristic tracking-[0.4em] text-zinc-500 font-bold">INDIA COLLECTION</span>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3 py-1 text-[8px] font-futuristic text-brand-red tracking-[0.1em] animate-pulse">
                <ShieldAlert className="h-3 w-3" />
                <span>TOBACCO CAUSES CANCER - QUIT TODAY</span>
              </div>
            </div>
          </header>
          <AnimatePresence mode="wait">
            {pageState === "showcase" ? (
              <motion.div key="showcase-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full flex flex-col gap-24 pt-20">
                {/* Top Slider Pack Selector */}
                <div className="w-full bg-zinc-100/50 dark:bg-black/20 border-b border-zinc-200 dark:border-white/5 py-4 mt-4 relative z-30 overflow-hidden select-none transition-colors duration-500">
                  <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
                    <button onClick={() => handleTopSliderScroll("left")} className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-zinc-400 hover:text-brand-red transition-all duration-300">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div ref={topSliderRef} className="flex gap-4 overflow-x-auto no-scrollbar py-2 w-full snap-x scroll-smooth">
                      {VARIANTS.map((v) => {
                        const isSel = v.id === activeVariant.id;
                        return (
                          <button key={v.id} onClick={() => setActiveVariant(v)} className={`flex items-center gap-3 shrink-0 rounded-2xl border px-4 py-2.5 transition-all duration-500 text-left snap-start ${isSel ? "border-brand-red bg-brand-red/10 dark:bg-brand-red/10 shadow-[0_0_15px_rgba(195,15,22,0.1)] dark:shadow-[0_0_15px_rgba(195,15,22,0.15)]" : "border-zinc-200 dark:border-white/5 bg-white dark:bg-black/40 hover:border-zinc-300 dark:hover:border-white/15"}`}>
                            <div className="h-5 w-5 rounded-md overflow-hidden flex items-center justify-center border border-zinc-200/50 dark:border-white/10" style={{ backgroundColor: v.primaryColor }}>
                              <span className="text-[7px] font-bold text-white uppercase">{v.id.slice(0,2)}</span>
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-zinc-900 dark:text-white leading-none">{v.name}</p>
                              <span className="text-[7px] text-zinc-500 dark:text-zinc-500 font-futuristic tracking-[0.1em] block mt-0.5 uppercase">{v.sub}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <button onClick={() => handleTopSliderScroll("right")} className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-zinc-400 hover:text-brand-red transition-all duration-300">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {/* Hero View */}
                <div className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden border-b border-zinc-200 dark:border-white/5">
                  <ThreeCanvas activeVariant={activeVariant} />
                  <div className="absolute inset-x-0 bottom-[12%] z-10 text-center px-6 pointer-events-none select-none">
                    <span className="text-[9px] font-futuristic tracking-[0.4em] text-brand-red glow-red-text mb-3 block uppercase font-bold">LUXURY BLEND</span>
                    <h2 className="text-4xl sm:text-7xl font-extralight tracking-tight text-zinc-900 dark:text-white uppercase leading-none drop-shadow-sm dark:drop-shadow-xl">
                      {activeVariant.name.split(" ")[0]}
                      <span className="font-bold text-brand-red block tracking-widest text-3xl sm:text-5xl mt-2.5 glow-red-text">
                        {activeVariant.name.split(" ").slice(1).join(" ")}
                      </span>
                    </h2>
                    <p className="max-w-md mx-auto text-xs text-zinc-650 dark:text-zinc-400 font-light mt-6 leading-relaxed">{activeVariant.desc}</p>
                  </div>
                </div>

                {/* Brand Selection Cards Section */}
                <div className="relative w-full border-b border-zinc-200 dark:border-white/5 py-24 bg-gradient-to-b from-[#f7f7f9] to-[#eaeaea] dark:from-[#050505] to-[#080809] transition-colors duration-500">
                  <BrandShowcase activeVariant={activeVariant} onChangeVariant={setActiveVariant} />
                </div>

                {/* Customizable Biological & Cost Calculator */}
                <div className="relative w-full border-b border-zinc-200 dark:border-white/5 py-24 bg-gradient-to-b from-[#eaeaea] to-[#f7f7f9] dark:from-[#080809] to-[#050505] transition-colors duration-500">
                  <Calculator activeVariant={activeVariant} onTransitionClick={handleTransitionToAwareness} />
                </div>
                <footer className="w-full border-t border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-black py-16 px-8 relative z-10 transition-colors duration-500">
                  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-2.5">
                      <svg className="h-5 w-5 text-zinc-400 dark:text-zinc-700" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L4 7v10l8 5 8-5V7L12 2z" />
                      </svg>
                      <p className="text-[9px] font-futuristic tracking-[0.25em] text-zinc-500 dark:text-zinc-700 uppercase font-semibold">MARLBORO INDIA MINIMAL SHOWCASE CONCEPT — 2026.</p>
                    </div>
                    <p className="text-[8px] font-futuristic tracking-[0.2em] text-brand-red max-w-sm text-center md:text-right leading-relaxed animate-pulse uppercase font-bold">STATUTORY WARNING: SMOKING CAUSES LUNG DISEASES AND CARDIOVASCULAR DAMAGES.</p>
                  </div>
                </footer>
              </motion.div>
            ) : (
              <motion.div key="awareness-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full pt-16">
                <Awareness onBackClick={handleTransitionToShowcase} />
              </motion.div>
            )}
          </AnimatePresence>
          <AwarenessTransition isActive={isTransitioning} onPeak={handleTransitionPeak} onComplete={handleTransitionComplete} />
        </div>
      )}
    </main>
  );
}

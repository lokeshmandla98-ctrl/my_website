import React, { useRef } from "react";
import { VARIANTS } from "./ThreeCanvas";
import { ChevronLeft, ChevronRight, Award, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function BrandShowcase({ activeVariant, onChangeVariant }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - 320 : scrollLeft + 320;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full max-w-7xl px-6 py-12 mx-auto z-10 select-none">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row mb-16">
        <div>
          <span className="text-[10px] font-futuristic tracking-[0.4em] text-brand-red glow-red-text font-black uppercase">SELECT BLEND</span>
          <h2 className="text-4xl font-extralight tracking-tight text-zinc-900 dark:text-white mt-2 uppercase">MARLBORO <span className="font-bold text-brand-red">INDIA</span> PORTFOLIO</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 max-w-xl font-light">
            Click on any premium card below to load the high-fidelity rotating 3D simulation, examine technical specs, and inspect warning parameters.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => scroll("left")} className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 dark:border-white/5 bg-white dark:bg-black/40 text-zinc-700 dark:text-white hover:bg-zinc-100 dark:hover:bg-black/80">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => scroll("right")} className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 dark:border-white/5 bg-white dark:bg-black/40 text-zinc-700 dark:text-white hover:bg-zinc-100 dark:hover:bg-black/80">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex w-full gap-8 overflow-x-auto pb-12 pt-4 no-scrollbar snap-x scroll-smooth">
        {VARIANTS.map((variant) => {
          const isActive = variant.id === activeVariant.id;
          const primaryBg = variant.id === "gold" ? "#ffffff" : variant.primaryColor;
          const chevronColor = variant.id === "gold" ? "#e6c35c" : variant.primaryColor;

          return (
            <motion.div key={variant.id} className="snap-start shrink-0 w-[310px] cursor-pointer" whileHover={{ y: -10 }} onClick={() => onChangeVariant(variant)}>
              <div className={`glass relative h-[530px] rounded-3xl p-6 transition-all duration-500 overflow-hidden flex flex-col justify-between ${isActive ? "border-brand-red/60 bg-white dark:bg-black/80 shadow-[0_15px_40px_rgba(195,15,22,0.12)]" : "border-zinc-200 dark:border-white/5 bg-white/70 dark:bg-black/40"}`}>
                <div className="absolute top-0 left-0 w-full h-[6px]" style={{ backgroundColor: variant.primaryColor }} />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9px] font-futuristic tracking-[0.2em] text-zinc-500 font-bold">{variant.sub.toUpperCase()}</span>
                    {isActive && <span className="rounded-full bg-brand-red/10 border border-brand-red/20 px-2.5 py-0.5 text-[8px] font-futuristic text-brand-red font-black">3D ACTIVE</span>}
                  </div>
                  <h3 className="text-2xl font-extralight tracking-tight text-zinc-900 dark:text-white">
                    {variant.name.split(" ")[0]}
                    <span className="font-black block text-xl mt-0.5" style={{ color: isActive ? variant.primaryColor : "inherit" }}>{variant.name.split(" ").slice(1).join(" ")}</span>
                  </h3>
                </div>

                {/* 2D Pack Picture Miniature Illustration inside card */}
                <div className="h-44 w-full relative flex items-center justify-center my-4 overflow-hidden rounded-2xl bg-zinc-50 dark:bg-white/[0.01] border border-zinc-200 dark:border-white/5">
                  <motion.div className="w-20 h-28 rounded-md relative shadow-lg overflow-hidden flex flex-col justify-between" style={{ backgroundColor: primaryBg, border: "1px solid rgba(0,0,0,0.15)" }} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
                    <div className="h-1.5 w-full" style={{ backgroundColor: variant.foilColor }} />
                    <div className="absolute top-1.5 left-0 w-full h-12" style={{ backgroundColor: chevronColor }}>
                      <div className="absolute bottom-[-10px] left-0 w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent" style={{ borderTop: `10px solid ${chevronColor}` }} />
                    </div>
                    <div className="z-10 text-center mt-3">
                      <span className="text-[10px] font-serif block scale-75 font-extrabold" style={{ color: variant.id === "gold" ? "#1a1a1a" : "#fff" }}>Marlboro</span>
                    </div>
                    <div className="bg-black text-[4px] text-white p-1 text-center font-bold m-1 rounded-sm">SMOKING KILLS</div>
                  </motion.div>
                  <motion.div className="w-1.5 h-24 rounded-full bg-white relative ml-4 shadow-md" animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}>
                    <div className="h-2 w-full bg-gradient-to-t from-brand-red to-orange-500 rounded-t-full" />
                    <div className="h-6 w-full rounded-b-full absolute bottom-0" style={{ backgroundColor: variant.id === "gold" || variant.id === "advance" ? "#eaeaea" : "#df9058" }} />
                  </motion.div>
                </div>

                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light line-clamp-2 h-8">{variant.desc}</p>

                <div className="grid grid-cols-2 gap-3 border-t border-b border-zinc-200 dark:border-white/5 py-3.5 my-3">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-zinc-400" />
                    <div>
                      <p className="text-[8px] font-futuristic text-zinc-500">TAR</p>
                      <p className="text-xs font-bold text-zinc-800 dark:text-white mt-0.5">{variant.tar}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-zinc-400" />
                    <div>
                      <p className="text-[8px] font-futuristic text-zinc-500">NICOTINE</p>
                      <p className="text-xs font-bold text-zinc-800 dark:text-white mt-0.5">{variant.nicotine}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-1">
                  <div>
                    <span className="text-[8px] block text-zinc-500 tracking-wider">INDIA MRP</span>
                    <span className="text-2xl font-light tracking-tight text-zinc-900 dark:text-white">₹<span className="font-extrabold">{variant.price}</span></span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: variant.primaryColor }} />
                    <span className="text-[9px] font-futuristic text-zinc-550 dark:text-zinc-400 font-bold uppercase">{variant.id}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { TrendingUp, Sparkles, Plus, Minus, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function Calculator({ activeVariant, onTransitionClick }) {
  const [dailyCount, setDailyCount] = useState(5);
  const [inputVal, setInputVal] = useState("5");
  const [timeframe, setTimeframe] = useState("monthly");

  const cigarettePrice = activeVariant.price / 20;

  const minutesLostDaily = dailyCount * 11;
  const minutesLostWeekly = minutesLostDaily * 7;
  const minutesLostMonthly = minutesLostDaily * 30.43;
  const minutesLostYearly = minutesLostDaily * 365;

  const rupeesSpentDaily = dailyCount * cigarettePrice;
  const rupeesSpentWeekly = rupeesSpentDaily * 7;
  const rupeesSpentMonthly = rupeesSpentDaily * 30.43;
  const rupeesSpentYearly = rupeesSpentDaily * 365;

  const tarMg = parseFloat(activeVariant.tar) || 8;
  const nicotineMg = parseFloat(activeVariant.nicotine) || 0.6;
  const totalTarDaily = dailyCount * tarMg;
  const totalNicotineDaily = dailyCount * nicotineMg;

  const formatLifeLost = (totalMinutes) => {
    if (totalMinutes < 60) return `${Math.round(totalMinutes)} minutes`;
    const totalHours = totalMinutes / 60;
    if (totalHours < 24) return `${Math.round(totalHours)} hours`;
    const totalDays = totalHours / 24;
    if (totalDays < 30.43) return `${Math.floor(totalDays)} days`;
    const totalMonths = totalDays / 30.43;
    if (totalMonths < 12) return `${Math.floor(totalMonths)} months`;
    const years = Math.floor(totalDays / 365);
    const remainingMonths = Math.round((totalDays % 365) / 30.43);
    return `${years} years ${remainingMonths > 0 ? `& ${remainingMonths} mos` : ""}`;
  };

  const getIndianComparison = () => {
    const yearly = rupeesSpentYearly;
    if (yearly < 5000) return { item: "30+ cups of gourmet Starbucks Coffee" };
    if (yearly < 15000) return { item: "1 year of Cult.fit Gym Membership" };
    if (yearly < 50000) return { item: "A luxurious 4-day weekend in Goa" };
    if (yearly < 100000) return { item: "Latest flagship Apple iPhone Pro" };
    return { item: "Brand new Royal Enfield Hunter 350 motorcycle" };
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputVal(val);
    const parsed = parseInt(val);
    if (!isNaN(parsed) && parsed >= 0) setDailyCount(Math.min(parsed, 100));
    else if (val === "") setDailyCount(0);
  };

  const incrementCount = () => {
    const next = Math.min(dailyCount + 1, 100);
    setDailyCount(next);
    setInputVal(next.toString());
  };

  const decrementCount = () => {
    const next = Math.max(dailyCount - 1, 0);
    setDailyCount(next);
    setInputVal(next.toString());
  };

  const setPreset = (amount) => {
    setDailyCount(amount);
    setInputVal(amount.toString());
  };

  return (
    <div className="relative w-full max-w-7xl px-6 py-24 mx-auto z-10 font-sans select-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Control Panel */}
        <div className="lg:col-span-5 flex flex-col gap-10">
          <div>
            <span className="text-[10px] font-futuristic tracking-[0.4em] text-brand-red glow-red-text font-black uppercase">IMPACT ANALYZER</span>
            <h2 className="text-4xl font-extralight tracking-tight text-zinc-900 dark:text-white mt-2 uppercase">BIOLOGICAL & <span className="font-bold text-brand-red">COST DECAY</span></h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 max-w-md leading-relaxed font-light">
              Customize your smoking parameters. View the cumulative cost on your physical lifespan and personal finance calculated for India.
            </p>
          </div>

          <div className="glass-premium rounded-3xl p-8 border-zinc-200/50 dark:border-white/5 bg-white/90 dark:bg-black/80 relative overflow-hidden flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-futuristic tracking-[0.2em] text-zinc-500 dark:text-zinc-400 uppercase font-semibold">DAILY CIGARETTE COUNTER</span>
              <div className="flex items-center justify-between gap-4 bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/5 rounded-2xl p-4">
                <button onClick={decrementCount} className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-200/60 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:bg-brand-red hover:text-white transition-all duration-300">
                  <Minus className="h-5 w-5" />
                </button>
                <div className="flex flex-col items-center">
                  <input type="number" value={inputVal} onChange={handleInputChange} className="w-24 bg-transparent text-center text-4xl font-black text-zinc-900 dark:text-white outline-none focus:text-brand-red transition-colors" />
                  <span className="text-[8px] font-futuristic tracking-widest text-zinc-500 mt-1">STICK{dailyCount !== 1 ? "S" : ""} PER DAY</span>
                </div>
                <button onClick={incrementCount} className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-200/60 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:bg-brand-red hover:text-white transition-all duration-300">
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {[3, 5, 10, 20, 40].map((num) => (
                <button key={num} onClick={() => setPreset(num)} className={`px-4 py-2 rounded-xl text-[10px] font-futuristic tracking-wider transition-all duration-300 ${dailyCount === num ? "bg-brand-red text-white glow-red" : "bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-white/5"}`}>
                  {num === 20 ? "1 FULL PACK" : num === 10 ? "HALF PACK" : `${num} STICKS`}
                </button>
              ))}
            </div>

            <div className="bg-zinc-50 dark:bg-white/[0.01] border border-zinc-200 dark:border-white/5 rounded-2xl p-4 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: activeVariant.primaryColor }} />
                <span className="text-zinc-700 dark:text-zinc-300 font-light">{activeVariant.name}</span>
              </div>
              <span className="text-zinc-500 font-medium">₹{cigarettePrice.toFixed(2)} per cigarette</span>
            </div>
          </div>
        </div>

        {/* Right Dashboard Ledger */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass rounded-3xl p-8 border-zinc-200/50 dark:border-white/5 bg-white/70 dark:bg-black/60 relative overflow-hidden flex flex-col justify-between h-[270px]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[9px] font-futuristic tracking-[0.2em] text-zinc-500 font-black">BIOLOGICAL TIMING</span>
                <span className="rounded-full bg-red-950/20 border border-red-500/20 px-3 py-1 text-[8px] font-futuristic text-red-400 font-bold uppercase">DECAY METRIC</span>
              </div>
              <h3 className="text-sm font-light text-zinc-500 dark:text-zinc-400">Total Estimated Lifespan Lost</h3>
              <p className="text-4xl font-extralight text-zinc-900 dark:text-white mt-6 tracking-tight uppercase">{formatLifeLost(minutesLostYearly)}</p>
            </div>
            <div className="border-t border-zinc-200/60 dark:border-white/5 pt-4 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[8px] font-futuristic tracking-wider text-zinc-500 block uppercase">DAILY TOLL</span>
                <span className="text-sm font-bold text-zinc-800 dark:text-white mt-1 block">{minutesLostDaily} mins</span>
              </div>
              <div>
                <span className="text-[8px] font-futuristic tracking-wider text-zinc-500 block uppercase">MONTHLY TOLL</span>
                <span className="text-sm font-bold text-zinc-800 dark:text-white mt-1 block">{Math.round(minutesLostMonthly / 60)} hrs</span>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-8 border-zinc-200/50 dark:border-white/5 bg-white/70 dark:bg-black/60 relative overflow-hidden flex flex-col justify-between h-[270px]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[9px] font-futuristic tracking-[0.2em] text-zinc-500 font-black">FINANCIAL TOLL</span>
                <div className="flex bg-zinc-100 dark:bg-white/5 rounded-lg p-0.5 border border-zinc-200 dark:border-white/10 text-[8px] font-futuristic">
                  {["weekly", "monthly", "yearly"].map((t) => (
                    <button key={t} onClick={() => setTimeframe(t)} className={`px-2.5 py-0.5 rounded-md font-bold transition-all duration-300 ${timeframe === t ? "bg-brand-red text-white" : "text-zinc-500"}`}>
                      {t.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <h3 className="text-sm font-light text-zinc-500 dark:text-zinc-400">Indian Rupee Expenditure</h3>
              <p className="text-4xl font-extralight text-zinc-900 dark:text-white mt-6 tracking-tight">₹<span className="font-extrabold text-brand-red glow-red-text">{Math.round(timeframe === "weekly" ? rupeesSpentWeekly : timeframe === "monthly" ? rupeesSpentMonthly : rupeesSpentYearly).toLocaleString("en-IN")}</span></p>
            </div>
            <div className="border-t border-zinc-200/60 dark:border-white/5 pt-4 flex flex-col gap-1">
              <span className="text-[8px] font-futuristic tracking-wider text-zinc-500 block uppercase">YEARLY EQUIVALENCE VALUE</span>
              <p className="text-xs font-semibold text-zinc-800 dark:text-white flex items-center gap-1.5 mt-0.5">
                <TrendingUp className="h-3.5 w-3.5 text-brand-red" />
                {getIndianComparison().item}
              </p>
            </div>
          </div>

          <div className="glass rounded-3xl p-8 border-zinc-200/50 dark:border-white/5 bg-white/70 dark:bg-black/60 md:col-span-2 relative overflow-hidden flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-brand-red animate-pulse" />
                <span className="text-[9px] font-futuristic tracking-[0.2em] text-zinc-500 font-black">TOXIN ACCUMULATION METRICS</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-650 dark:text-zinc-300 font-light">Tar Ingestion (1 Year)</span>
                  <span className="text-amber-500 font-extrabold">{((totalTarDaily * 365) / 1000).toFixed(2)} g</span>
                </div>
                <div className="w-full h-2 bg-zinc-100 dark:bg-white/5 rounded-full overflow-hidden border border-zinc-200">
                  <motion.div className="h-full bg-gradient-to-r from-amber-600 to-amber-400" initial={{ width: 0 }} animate={{ width: `${Math.min((totalTarDaily * 365) / 150, 100)}%` }} />
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-650 dark:text-zinc-300 font-light">Nicotine Influx (1 Year)</span>
                  <span className="text-brand-red font-extrabold">{((totalNicotineDaily * 365) / 1000).toFixed(2)} g</span>
                </div>
                <div className="w-full h-2 bg-zinc-100 dark:bg-white/5 rounded-full overflow-hidden border border-zinc-200">
                  <motion.div className="h-full bg-gradient-to-r from-brand-red to-orange-500" initial={{ width: 0 }} animate={{ width: `${Math.min((totalNicotineDaily * 365) / 12, 100)}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="mt-28 flex flex-col items-center justify-center relative">
        <button onClick={onTransitionClick} className="relative group flex items-center gap-3 overflow-hidden rounded-full border border-brand-red/40 bg-black px-12 py-5.5 font-futuristic text-xs tracking-[0.3em] text-white glow-red hover:border-brand-red transition-all duration-300">
          <Sparkles className="h-4 w-4 text-brand-red" />
          <span>SEE THE REALITY</span>
        </button>
      </div>
    </div>
  );
}

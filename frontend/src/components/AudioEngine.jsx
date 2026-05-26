import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioEngine() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef(null);
  const gainNodeRef = useRef(null);
  const oscillatorsRef = useRef([]);
  const lfoRef = useRef(null);

  const startAmbient = () => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContextClass();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 3);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, ctx.currentTime);
      filter.Q.setValueAtTime(3, ctx.currentTime);
      filter.connect(masterGain);

      const frequencies = [36.71, 55.00, 73.42, 110.00];
      const waves = ["sawtooth", "triangle", "triangle", "sine"];

      oscillatorsRef.current = frequencies.map((freq, index) => {
        const osc = ctx.createOscillator();
        osc.type = waves[index];
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(index === 0 ? 0.4 : 0.25, ctx.currentTime);
        osc.connect(subGain);
        subGain.connect(filter);
        osc.start();
        return osc;
      });

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
      lfoGain.gain.setValueAtTime(80, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      lfoRef.current = lfo;

      setIsPlaying(true);
    } catch (e) {
      console.error(e);
    }
  };

  const stopAmbient = () => {
    if (gainNodeRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current;
      gainNodeRef.current.gain.cancelScheduledValues(ctx.currentTime);
      gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, ctx.currentTime);
      gainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
      setTimeout(() => {
        if (!isPlaying) {
          oscillatorsRef.current.forEach((osc) => {
            try { osc.stop(); osc.disconnect(); } catch (err) {}
          });
          oscillatorsRef.current = [];
          if (lfoRef.current) {
            try { lfoRef.current.stop(); lfoRef.current.disconnect(); } catch (err) {}
            lfoRef.current = null;
          }
        }
      }, 1600);
      setIsPlaying(false);
    }
  };

  const toggleAudio = () => {
    if (isPlaying) stopAmbient();
    else startAmbient();
  };

  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((o) => { try { o.stop(); } catch (err) {} });
      if (lfoRef.current) { try { lfoRef.current.stop(); } catch (err) {} }
    };
  }, []);

  return (
    <button onClick={toggleAudio} className="fixed top-6 right-24 z-50 flex items-center justify-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs font-futuristic text-white backdrop-blur-md transition-all hover:bg-black/60 active:scale-95">
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 text-brand-red animate-pulse" />
          <span className="hidden sm:inline">AMBIENT ON</span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-zinc-400" />
          <span className="hidden sm:inline">AMBIENT OFF</span>
        </>
      )}
    </button>
  );
}

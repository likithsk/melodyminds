import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Mic, Volume2, Star } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import confetti from 'canvas-confetti';

const ANIMALS = [
  { id: 'cow', name: 'Cow', img: '🐮', sound: 'Moo Moo!', color: 'bg-orange-100' },
  { id: 'lion', name: 'Lion', img: '🦁', sound: 'Roarrr!', color: 'bg-yellow-100' },
  { id: 'monkey', name: 'Monkey', img: '🐵', sound: 'Oo Oo Aa Aa!', color: 'bg-amber-100' },
];

export default function AnimalSoundFun({ onBack, remainingSeconds }: { onBack: () => void; remainingSeconds: number }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [volume, setVolume] = useState(0);
  const [stars, setStars] = useState(0);
  const timerLabel = `${Math.floor(remainingSeconds / 60)}:${(remainingSeconds % 60).toString().padStart(2, '0')}`;

  const animal = ANIMALS[currentIdx];

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setVolume(Math.random() * 100);
      }, 100);
    } else {
      setVolume(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const playSound = (type: 'success') => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'success') {
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch (e) {
      console.error("Audio error", e);
    }
  };

  const playAnimalSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);

      if (animal.name === 'Cow') {
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(130, ctx.currentTime + 0.3);
      } else if (animal.name === 'Lion') {
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.5);
      } else {
        osc.frequency.setValueAtTime(420, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(360, ctx.currentTime + 0.2);
      }

      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      console.error("Animal sound error", e);
    }
  };

  const handleRelease = () => {
    setIsRecording(false);
    setStars(3);
    playSound('success');
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => {
      setStars(0);
      setCurrentIdx((prev) => (prev + 1) % ANIMALS.length);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-emerald-50/30 pt-32 pb-20 px-6 flex flex-col items-center">
      <button 
        onClick={onBack}
        className="absolute top-32 left-6 p-3 bg-white rounded-2xl shadow-md text-slate-600 hover:text-emerald-500 transition-colors"
      >
        <ArrowLeft size={24} />
      </button>

      <div className="max-w-2xl w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-600 font-bold text-sm mb-8">
          <Mic size={16} />
          <span>Vocal Practice</span>
        </div>
        <div className="mb-6 text-sm font-bold text-slate-500">Game time left: {timerLabel}</div>
        
        <h1 className="text-4xl font-heading font-extrabold text-slate-900 mb-4">
          Animal <span className="text-emerald-500">Sound Fun</span>
        </h1>
        <p className="text-slate-500 mb-12">Listen to the animal and mimic its sound!</p>

        <div className="flex justify-center mb-12">
          <motion.div
            key={animal.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={cn(
              "w-64 h-64 rounded-[3rem] shadow-2xl flex flex-col items-center justify-center gap-4 border-8 border-white",
              animal.color
            )}
          >
            <span className="text-8xl">{animal.img}</span>
            <span className="text-3xl font-black text-slate-800">{animal.name}</span>
            <span className="text-2xl font-black text-slate-700 uppercase tracking-widest">{animal.sound}</span>
          </motion.div>
        </div>

        <button
          onClick={playAnimalSound}
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-emerald-600 shadow-md hover:bg-emerald-50"
        >
          <Volume2 size={18} />
          <span>Play {animal.name} Sound</span>
        </button>

        {/* Volume Bar */}
        <div className="max-w-xs mx-auto h-8 bg-white rounded-full border-4 border-slate-100 overflow-hidden mb-12">
          <motion.div 
            animate={{ width: `${volume}%` }}
            className="h-full bg-emerald-400"
          />
        </div>

        <div className="flex flex-col items-center gap-8">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onMouseDown={() => setIsRecording(true)}
            onMouseUp={handleRelease}
            onTouchStart={() => setIsRecording(true)}
            onTouchEnd={handleRelease}
            className={cn(
              "w-24 h-24 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300",
              isRecording ? "bg-coral scale-110" : "bg-emerald-500"
            )}
          >
            <Mic size={40} />
          </motion.button>
          <p className="font-bold text-slate-400 uppercase tracking-widest text-sm">
            {isRecording ? "Listening..." : "Hold to Speak"}
          </p>
        </div>

        <AnimatePresence>
          {stars > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-12 flex justify-center gap-4"
            >
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                >
                  <Star size={48} fill="#FBBF24" className="text-yellow" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

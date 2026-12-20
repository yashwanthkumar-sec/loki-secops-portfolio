import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CHARACTERS } from '../data/characterData';

export function CharacterSlider() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % CHARACTERS.length);
  const prev = () => setIndex((prev) => (prev - 1 + CHARACTERS.length) % CHARACTERS.length);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0B0B0C] font-mono">
      {/* Background Images */}
      <AnimatePresence mode="wait">
        <motion.img
          key={CHARACTERS[index].id}
          src={CHARACTERS[index].image}
          alt={CHARACTERS[index].name}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 h-full w-full object-cover grayscale contrast-125"
        />
      </AnimatePresence>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 lg:p-24 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={CHARACTERS[index].id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-[#E61E32] font-bold text-xs uppercase tracking-widest mb-4">
              {CHARACTERS[index].role}
            </p>
            <h1 className="text-white text-5xl md:text-8xl font-display font-bold uppercase tracking-tighter mb-4">
              {CHARACTERS[index].name}
            </h1>
            <p className="text-white/60 font-medium text-lg uppercase tracking-widest mb-6">
              {CHARACTERS[index].tagline}
            </p>
            <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-xl">
              {CHARACTERS[index].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="absolute top-8 right-8 z-20 flex gap-4">
        <button onClick={prev} className="p-4 border border-white/20 text-white hover:bg-white hover:text-black transition-all">
          <ArrowLeft size={20} />
        </button>
        <button onClick={next} className="p-4 border border-white/20 text-white hover:bg-white hover:text-black transition-all">
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

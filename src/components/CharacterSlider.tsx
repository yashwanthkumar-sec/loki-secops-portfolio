import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CHARACTERS } from '../data/characterData';

export function CharacterSlider() {
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentX = useRef(0);

  const next = () => setIndex((prev) => (prev + 1) % CHARACTERS.length);
  const prev = () => setIndex((prev) => (prev - 1 + CHARACTERS.length) % CHARACTERS.length);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.movementX || e.originalEvent?.movementX || 0;
    setIndex((prev) => {
      const newIdx = prev + Math.sign(delta);
      return (newIdx + CHARACTERS.length) % CHARACTERS.length;
    });
  };

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-[#0B0B0C] font-antonio"
      onMouseMove={handleMouseMove}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
    >
      {/* LEFT PANEL: Vertical Character List (Nav) */}
      <div
        className="absolute left-0 top-0 bottom-0 w-80 bg-[#111111] border-r border-white/10 flex flex-col items-center pt-8 gap-4 pointer-events-auto"
      >
        <div className="w-full flex flex-col items-center gap-2">
          {/* Counter */}
          <p
            className="text-[#E61E32] text-xs uppercase tracking-widest"
          >
            {String(index + 1).padStart(2, '0')}/{String(CHARACTERS.length).padStart(2, '0')}
          </p>
          {/* Character Names as Nav */}
          {CHARACTERS.map((c) => (
            <button
              key={c.id}
              onClick={() => setIndex(CHARACTERS.findIndex((x) => x.id === c.id))}
              className={`block text-white text-sm uppercase tracking-widest ${index === c.id ? 'text-[#E61E32] border-b-2 border-[#E61E32]' : 'hover:text-[#E61E32] transition-colors'}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL: Character Image & Detail Overlay */}
      <div className="absolute inset-0 right-0 bg-gradient-to-l from-[#0B0B0C] to-transparent">
        {/* Background Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={CHARACTERS[index].id}
            src={CHARACTERS[index].image}
            alt={CHARACTERS[index].name}
            className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 transition-opacity duration-700"
            style={{ opacity: index === 0 ? 1 : 0.6 }}
          />
        </AnimatePresence>

        {/* Text Overlay (split into top & bottom) */}
        <div className="absolute inset-0 flex flex-col justify-between px-8 py-12 md:py-20 lg:py-24 z-10 text-white">
          {/* TOP: Name / Role / Tagline */}
          <div className="flex flex-col gap-3">
            <p
              className="text-[#E61E32] text-xs uppercase tracking-widest"
            >
              {CHARACTERS[index].role}
            </p>
            <h1
              className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter"
            >
              {CHARACTERS[index].name}
            </h1>
            <p
              className="text-white/60 text-sm md:text-base uppercase tracking-widest"
            >
              {CHARACTERS[index].tagline}
            </p>
          </div>

          {/* BOTTOM: Description + Stats */}
          <div className="mt-8 text-white/80 text-sm md:text-base leading-relaxed">
            <p>{CHARACTERS[index].description}</p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-white/60 text-xs uppercase tracking-wider">
              <div>
                <span className="font-medium">Age:</span> {CHARACTERS[index].stats.age}
              </div>
              <div>
                <span className="font-medium">Location:</span> {CHARACTERS[index].stats.location}
              </div>
              <div>
                <span className="font-medium">Status:</span> {CHARACTERS[index].stats.status}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION ARROWS (right side only) */}
      <div className="absolute top-8 right-8 z-20 flex gap-2">
        <button
          onClick={prev}
          className="p-3 border border-white/15 rounded-full hover:bg-[#E61E32] hover:text-black transition-all"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          onClick={next}
          className="p-3 border border-white/15 rounded-full hover:bg-[#E61E32] hover:text-black transition-all"
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
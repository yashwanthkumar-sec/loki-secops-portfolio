import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { CHARACTER_DOSSIERS } from '../data/characterData';

interface CharacterSliderProps {
  onNavigate?: (id: string) => void;
}

export function CharacterSlider({ onNavigate }: CharacterSliderProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const total = CHARACTER_DOSSIERS.length;
  const current = CHARACTER_DOSSIERS[index];
  const nextItem = CHARACTER_DOSSIERS[(index + 1) % total];
  const prevItem = CHARACTER_DOSSIERS[(index - 1 + total) % total];

  const paginate = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir);
      setIndex((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paginate]);

  const pad = (n: number) => String(n).padStart(2, '0');
  const progressPct = ((index + 1) / total) * 100;

  return (
    <section
      id="hero"
      role="region"
      aria-label="Operator Character Gallery Dossier Slider"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (Math.abs(delta) > 45) paginate(delta < 0 ? 1 : -1);
        touchStartX.current = null;
      }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-white/10 bg-[#0B0B0C] pt-24 pb-8 text-[#EAE7DF]"
    >
      {/* Subtle Architectural Grid + Character-Specific Ambient Backlight */}
      <div aria-hidden="true" className="arch-grid-dark pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden="true"
        animate={{ background: `radial-gradient(circle at 50% 52%, ${current.glowColor} 0%, rgba(11,11,12,0) 62%)` }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Main Dossier Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
        {/* TOP BAND: Edge-to-Edge Oversized Display Title (Behind Center Visual) */}
        <div className="relative z-10 pt-2 sm:pt-4">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id + '-title'}
              custom={direction}
              initial={{ opacity: 0, y: direction > 0 ? 18 : -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction > 0 ? -18 : 18 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 select-none"
            >
              <h1 className="font-display text-[clamp(3.1rem,9.2vw,8.6rem)] font-bold uppercase leading-[0.84] tracking-[-0.025em] text-[#EAE7DF]">
                {current.codename}
              </h1>

              <span className="font-mono text-[clamp(1.75rem,3.6vw,3.4rem)] font-bold tracking-tight text-[#E61E32]">
                //
              </span>

              <span className="font-display text-[clamp(3.1rem,9.2vw,8.6rem)] font-bold uppercase leading-[0.84] tracking-[-0.025em] text-[#EAE7DF]">
                {current.alias}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* MIDDLE & LOWER STAGE: 12-Col Editorial Grid */}
        <div className="relative mt-4 grid flex-1 grid-cols-1 items-end gap-6 lg:mt-0 lg:grid-cols-12">
          {/* LEFT COLUMN: Metadata Box + Mixed-Media Portrait Plaque */}
          <div className="order-2 flex flex-row items-end justify-between gap-4 lg:order-1 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between lg:self-stretch lg:pb-4">
            {/* Upper-Left Hairline Metadata Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + '-left-meta'}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-[230px] border border-white/15 bg-[#131316]/85 px-4 py-3 backdrop-blur-sm"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  {current.leftMetaLabel}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#EAE7DF]">
                  {current.leftMetaValue}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Bottom-Left Mixed-Media Operator Portrait + Plaque */}
            <div className="hidden w-full max-w-[210px] sm:block">
              <div className="aspect-[4/4.3] w-full overflow-hidden border border-white/15 bg-[#141416]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id + '-portrait'}
                    src={current.portraitImage}
                    alt={current.portraitName}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="h-full w-full object-cover contrast-110"
                  />
                </AnimatePresence>
              </div>
              <div className="border-x border-b border-white/15 bg-[#131316]/90 px-3.5 py-2.5">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#E61E32]">
                  {current.portraitLabel}
                </p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE7DF]">
                  {current.portraitName}
                </p>
              </div>
            </div>
          </div>

          {/* CENTER STAGE: Framed Editorial Visual + Floating Quote/Progress HUD */}
          <div className="order-1 relative flex flex-col items-center justify-end lg:order-2 lg:col-span-6 lg:mt-2">
            {/* Centered Hero Visual with enhanced animations */}
            <div className="relative z-20 flex h-[310px] w-full max-w-[460px] items-center justify-center sm:h-[370px] lg:h-[415px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id + '-visual'}
                  custom={direction}
                  initial={{ opacity: 0, scale: 0.94, x: direction > 0 ? 36 : -36 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.96, x: direction > 0 ? -36 : 36 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full overflow-hidden border border-white/15 bg-[#111114] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
                >
                  <motion.img
                    src={current.image}
                    alt={current.imageAlt}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.16] transition-transform duration-700 ease-in-out hover:scale-[1.03] hover:filter brightness(1.05)"
                    style={{ transitionProperty: 'transform, filter', transitionDuration: '0.3s' }}
                  />
                  {/* Subtle edge vignette + crimson top hairline */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-black/20" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#E61E32]" />
                  {/* Pulse glow animation on visual */}
                  <motion.div
                    className="absolute inset-0 rounded-md blur-[20px] opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at 30% 30%, ${current.glowColor} 0%, transparent 50%)` }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating progress indicator overlay */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#E61E32]">
                  {pad(index + 1)}/{pad(total)}
                </span>
              </div>
            </div>

            {/* Bottom-Center Floating Quote + Progress Bar + XX/YY HUD Card */}
            <div className="relative z-30 -mt-14 w-full max-w-[500px] border border-white/18 bg-[#141416]/92 px-5 py-4 backdrop-blur-md sm:px-6 sm:py-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.id + '-quote'}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="min-h-[3.2rem] font-mono text-xs leading-relaxed text-[#EAE7DF]/90 sm:text-[13px]"
                >
                  {current.quote}
                </motion.p>
              </AnimatePresence>

              {/* Progress Track + 01/05 Counter */}
              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="h-[2px] flex-1 bg-white/15">
                  <motion.div
                    className="h-full bg-[#E61E32]"
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EAE7DF]">
                  {pad(index + 1)}/{pad(total)}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Traits Box + Stacked Directional Next/Prev Controls */}
          <div className="order-3 flex flex-col items-stretch justify-between gap-6 lg:col-span-3 lg:items-end lg:self-stretch lg:pb-4">
            {/* Upper-Right Hairline Traits Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + '-right-meta'}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.35 }}
                className="w-full border border-white/15 bg-[#131316]/85 px-4 py-3 text-left backdrop-blur-sm lg:max-w-[260px]"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EAE7DF]">
                  {current.rightTraitsLine1}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                  {current.rightTraitsLine2}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Bottom-Right Stacked Next / Prev Dossier Controls (Adhoc Studio Symmetry) */}
            <div className="flex w-full flex-col gap-2.5 lg:max-w-[270px]">
              {/* NEXT CHARACTER (Label Left + [▶] Box Right) */}
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label={`Next dossier: ${nextItem.codename} // ${nextItem.alias}`}
                className="group flex w-full items-center justify-between gap-3 border border-white/18 bg-[#151518]/90 px-3.5 py-2.5 text-left transition-colors hover:border-[#E61E32]"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500">
                    NEXT
                  </span>
                  <span className="block truncate font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE7DF] group-hover:text-white">
                    {nextItem.codename} // {nextItem.alias}
                  </span>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-[#1D1D21] text-[#EAE7DF] transition-colors group-hover:border-[#E61E32] group-hover:bg-[#E61E32] group-hover:text-white">
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
              </button>

              {/* PREVIOUS CHARACTER ([◀] Box Left + Label Right) */}
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label={`Previous dossier: ${prevItem.codename} // ${prevItem.alias}`}
                className="group flex w-full items-center justify-between gap-3 border border-white/18 bg-[#151518]/90 px-3.5 py-2.5 text-right transition-colors hover:border-white/50"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-[#1D1D21] text-[#EAE7DF] transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#0B0B0C]">
                  <Play className="h-3.5 w-3.5 rotate-180 fill-current" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500">
                    PREV
                  </span>
                  <span className="block truncate font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE7DF] group-hover:text-white">
                    {prevItem.codename} // {prevItem.alias}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Bottom Subtle Scroll Cue into Portfolio Archive */}
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            <span className="hidden sm:inline">USE ← / → KEYS OR CLICK TO CYCLE DOSSIERS</span>
            <button
              type="button"
              onClick={() => onNavigate?.(current.targetSection)}
              className="ml-auto inline-flex items-center gap-2 text-[#EAE7DF] transition-colors hover:text-[#E61E32]"
            >
              EXPLORE ARCHIVE <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
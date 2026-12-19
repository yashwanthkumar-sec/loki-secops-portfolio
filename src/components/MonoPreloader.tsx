import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface MonoPreloaderProps {
  onReveal: () => void;
  onDone: () => void;
}

export function MonoPreloader({ onReveal, onDone }: MonoPreloaderProps) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const finish = () => {
    setLeaving((prev) => {
      if (prev) return true;
      onReveal();
      window.setTimeout(onDone, 680);
      return true;
    });
  };

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      setPct(Math.round((1 - Math.pow(1 - ratio, 2.2)) * 100));
      if (ratio < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 90);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={finish}
          role="dialog"
          aria-label="Loading LOKI SECOPS"
          className="fixed inset-0 z-[130] flex cursor-pointer flex-col justify-between bg-[#0B0B0C] p-6 text-white sm:p-10"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-neutral-400">
            <span>LOKI // SECOPS ATELIER</span>
            <span>CLICK TO SKIP</span>
          </div>

          <div className="flex flex-col items-start">
            <div className="mb-4 flex items-center gap-4">
              <img
                src="./assets/loki-logo.png"
                alt="LOKI"
                className="h-12 w-12 grayscale contrast-125 object-cover"
              />
              <p className="font-display text-3xl font-bold uppercase tracking-tight sm:text-5xl">
                LOKI <span className="text-[#E61E32]">SECOPS</span>
              </p>
            </div>
            <div className="h-[2px] w-full max-w-xl bg-white/15">
              <div
                className="h-full bg-[#E61E32] transition-[width] duration-75"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              BENGALURU, IN · VAPT / SOC
            </span>
            <span className="font-display text-7xl font-bold leading-none tracking-tight sm:text-9xl">
              {String(pct).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

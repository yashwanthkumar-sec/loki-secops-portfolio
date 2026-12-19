import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { OPERATOR } from '../data/portfolioData';

export const MONO_NAV = [
  { id: 'hero', label: 'HERO' },
  { id: 'works', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'expertise', label: 'EXPERTISE' },
  { id: 'terminal', label: 'TERMINAL' },
  { id: 'contact', label: 'CONTACT' },
];

interface MonoNavProps {
  active: string;
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

export function MonoNav({ active, onNavigate, onOpenResume }: MonoNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0B0B0C]/92 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left Monogram + Stacked Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/50"
          >
            <img
              src="./assets/loki-logo.png"
              alt="LOKI logo"
              className="h-9 w-9 grayscale contrast-125 object-cover"
            />
            <span className="font-display text-sm font-bold leading-[0.95] tracking-[0.06em] uppercase">
              <span className="block text-white">{OPERATOR.brandFirst}</span>
              <span className="block text-[#E61E32]">{OPERATOR.brandSecond}</span>
            </span>
          </button>

          {/* Centered Uppercase Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {MONO_NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-white underline decoration-[#E61E32] decoration-2 underline-offset-8'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Sharp Action Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden border border-white/25 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:border-white hover:bg-white/10 sm:inline-flex"
            >
              RESUME
            </button>
            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="hidden bg-white px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B0B0C] transition hover:bg-[#E61E32] hover:text-white sm:inline-flex"
            >
              VIEW MY WORK
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-40 border-b border-white/10 bg-[#0B0B0C] p-6 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10">
              {MONO_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate(item.id);
                  }}
                  className={`py-4 text-left font-display text-2xl uppercase tracking-wide ${
                    active === item.id ? 'text-[#E61E32]' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
                className="flex-1 border border-white/30 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white"
              >
                RESUME
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate('works');
                }}
                className="flex-1 bg-white py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B0B0C]"
              >
                VIEW WORK
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

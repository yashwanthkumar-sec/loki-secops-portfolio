import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { GALLERY_CASES, type GalleryCase } from '../data/portfolioData';

interface SelectedWorksProps {
  selected: GalleryCase | null;
  onSelect: (item: GalleryCase | null) => void;
  onNavigate: (id: string) => void;
}

export function SelectedWorks({ selected, onSelect, onNavigate }: SelectedWorksProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelect(null);
    };
    if (selected) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, onSelect]);

  return (
    <section id="works" className="relative bg-white py-24 text-[#111111] lg:py-32">
      <div aria-hidden="true" className="arch-grid-light pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Split Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E61E32]">
              CASE ARCHIVE · 01 — 04
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.92] tracking-[-0.015em] sm:text-6xl lg:text-7xl">
              SELECTED LABS WITH
              <br />
              DISTINCTIVE <span className="text-[#E61E32]">RIGOR</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('expertise')}
            className="sharp-btn-dark shrink-0"
          >
            EXPLORE CAPABILITIES <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Sharp 0px-radius Asymmetric Monochrome Bento Gallery */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {GALLERY_CASES.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className={`group text-left ${item.span}`}
            >
              <div className={`relative w-full overflow-hidden bg-[#111111] ${item.aspect}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover grayscale contrast-[1.12] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/15 transition-opacity duration-500 group-hover:bg-black/0" />
                <span className="absolute left-4 top-4 bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B0B0C] transition-colors group-hover:bg-[#E61E32] group-hover:text-white">
                  {item.index} · {item.tag}
                </span>
                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-white text-[#0B0B0C] transition-all duration-300 group-hover:bg-[#E61E32] group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-black/12 pb-3">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111111] transition-colors group-hover:text-[#E61E32] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                    {item.subtitle}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  {item.year}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Sharp Monochrome Case Drawer via React Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <div
                className="fixed inset-0 z-[120] flex justify-end"
                role="dialog"
                aria-modal="true"
                aria-labelledby="mono-drawer-title"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => onSelect(null)}
                  className="absolute inset-0 bg-black/75 backdrop-blur-sm"
                />
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                  data-lenis-prevent
                  className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-white/15 bg-[#0B0B0C] text-white"
                >
                  <div className="flex items-center justify-between border-b border-white/15 px-6 py-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E61E32]">
                      CASE {selected.index} // {selected.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelect(null)}
                      aria-label="Close case drawer"
                      className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition hover:border-[#E61E32] hover:bg-[#E61E32]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
                    <div className="mb-6 aspect-[16/9] w-full overflow-hidden bg-black">
                      <img
                        src={selected.image}
                        alt={selected.title}
                        className="h-full w-full object-cover grayscale contrast-110"
                      />
                    </div>

                    <h3
                      id="mono-drawer-title"
                      className="font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl"
                    >
                      {selected.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-neutral-400">
                      {selected.subtitle}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-neutral-300">
                      {selected.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 border-y border-white/12 py-5 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E61E32]">
                          TARGETS
                        </p>
                        <p className="font-mono text-xs text-neutral-200">
                          {selected.targets.join(' · ')}
                        </p>
                      </div>
                      <div>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E61E32]">
                          TOOLS
                        </p>
                        <p className="font-mono text-xs text-neutral-200">
                          {selected.tools.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                        KEY HIGHLIGHTS
                      </p>
                      <ul className="space-y-2.5">
                        {selected.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-neutral-200">
                            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E32]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                        METHODOLOGY — RECON → ENUM → EXPLOIT → DETECTION → REMEDIATION
                      </p>
                      <div className="divide-y divide-white/12 border-y border-white/12">
                        {selected.steps.map((s, i) => (
                          <div key={s.phase} className="py-4">
                            <div className="flex items-baseline gap-3">
                              <span className="font-display text-xl text-white/30">
                                0{i + 1}.
                              </span>
                              <span className="font-display text-xl uppercase tracking-wide text-white">
                                {s.phase}
                              </span>
                            </div>
                            <p className="mt-1.5 pl-8 text-xs leading-relaxed text-neutral-300">
                              {s.desc}
                            </p>
                            {s.cmd && (
                              <pre className="ml-8 mt-2.5 overflow-x-auto border-l-2 border-[#E61E32] bg-white/[0.04] px-3 py-2 font-mono text-[11px] text-white">
                                <code>$ {s.cmd}</code>
                              </pre>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

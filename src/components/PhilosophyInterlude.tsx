import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PHILOSOPHY_TABS } from '../data/portfolioData';

interface PhilosophyInterludeProps {
  onNavigate: (id: string) => void;
}

export function PhilosophyInterlude({ onNavigate }: PhilosophyInterludeProps) {
  const [activeId, setActiveId] = useState(PHILOSOPHY_TABS[0].id);
  const current = PHILOSOPHY_TABS.find((t) => t.id === activeId) ?? PHILOSOPHY_TABS[0];

  return (
    <section className="relative bg-white pb-20 pt-8 text-[#111111] lg:pb-28">
      <div aria-hidden="true" className="arch-grid-light pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* 3-Column Editorial Split */}
        <div className="grid grid-cols-1 gap-10 border-t border-black/10 pt-14 lg:grid-cols-12">
          {/* Left Stacked Sub-Labels */}
          <div className="flex flex-col items-start gap-2.5 lg:col-span-4">
            {PHILOSOPHY_TABS.map((tab) => {
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`text-left font-display text-2xl font-bold uppercase tracking-tight transition-colors sm:text-3xl ${
                    active ? 'text-[#111111]' : 'text-neutral-300 hover:text-neutral-600'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Center Dynamic Copy */}
          <div className="min-h-[190px] lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 font-sans text-xs font-medium uppercase leading-relaxed tracking-[0.05em] text-neutral-700"
              >
                {current.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Outlined Button */}
          <div className="flex items-start lg:col-span-3 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="sharp-btn-dark"
            >
              CONTACT ME <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Full-Width Typographic Brand Interlude */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mt-20 flex flex-col items-center justify-center gap-6 overflow-hidden border-t border-black/10 pt-16 sm:flex-row sm:gap-6 lg:mt-24 lg:gap-10"
        >
          <span className="font-display text-[clamp(3.2rem,9.5vw,9.5rem)] font-bold uppercase leading-none tracking-[-0.03em] text-[#0B0B0C]">
            LOKI
          </span>
          <div className="h-32 w-32 shrink-0 overflow-hidden bg-[#0B0B0C] sm:h-36 sm:w-36 lg:h-48 lg:w-48">
            <img
              src="./assets/yashwanth-enhanced.png"
              alt="Yashwanth Kumar S (LOKI) — Cybersecurity Analyst & DefendX Founder"
              className="h-full w-full object-cover object-top grayscale contrast-[1.18] transition-all duration-500 hover:grayscale-0"
            />
          </div>
          <span className="font-display text-[clamp(3.2rem,9.5vw,9.5rem)] font-bold uppercase leading-none tracking-[-0.03em] text-[#E61E32]">
            SECOPS
          </span>
        </motion.div>
      </div>
    </section>
  );
}

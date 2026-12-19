import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CAPABILITIES, METHODOLOGY_STEPS } from '../data/portfolioData';

interface CapabilitiesProcessProps {
  onNavigate: (id: string) => void;
}

export function CapabilitiesProcess({ onNavigate }: CapabilitiesProcessProps) {
  const [openIdx, setOpenIdx] = useState<number>(1);

  return (
    <section id="expertise" className="relative bg-white py-24 text-[#111111] lg:py-32">
      <div aria-hidden="true" className="arch-grid-light pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered CORE CAPABILITIES Accordion */}
        <div className="mb-14 text-center">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
            DISCIPLINES &amp; LAB SCOPE
          </p>
          <h2 className="font-display text-5xl font-bold uppercase tracking-[-0.02em] sm:text-7xl lg:text-8xl">
            CORE <span className="text-[#E61E32]">CAPABILITIES</span>
          </h2>
        </div>

        <div className="divide-y divide-black/12 border-y border-black/12">
          {CAPABILITIES.map((cap, idx) => {
            const isOpen = idx === openIdx;
            return (
              <div key={cap.num} className="py-6 sm:py-8">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-baseline gap-6 sm:gap-14">
                    <span className="w-12 shrink-0 font-display text-3xl font-bold text-neutral-200 sm:text-5xl">
                      {cap.num}
                    </span>
                    <span
                      className={`font-display text-2xl font-bold uppercase tracking-tight transition-colors sm:text-4xl lg:text-5xl ${
                        isOpen ? 'text-[#111111]' : 'text-[#111111]/85 hover:text-[#E61E32]'
                      }`}
                    >
                      {cap.title}
                    </span>
                  </div>

                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors duration-200 sm:h-12 sm:w-12 ${
                      isOpen
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-black/15 bg-[#F5F5F3] text-neutral-500 hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    {isOpen ? (
                      <ArrowUpRight className="h-5 w-5" />
                    ) : (
                      <ArrowDownRight className="h-5 w-5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid grid-cols-1 gap-6 pl-0 sm:pl-[104px] lg:grid-cols-12">
                        <div className="flex flex-col items-start gap-4 lg:col-span-5">
                          <div className="flex flex-wrap gap-2">
                            {cap.tools.map((t) => (
                              <span
                                key={t}
                                className="border border-black/15 bg-[#F4F4F2] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-700"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => onNavigate('contact')}
                            className="sharp-btn-dark"
                          >
                            CONTACT ME <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="space-y-3 font-sans text-xs font-medium uppercase leading-relaxed tracking-[0.04em] text-neutral-600 lg:col-span-7">
                          {cap.paragraphs.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Signature Stepped Ascending Methodology Staircase Cards */}
        <div className="mt-28 lg:mt-36">
          <div className="mb-14 text-center">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E61E32]">
              EXECUTION WORKFLOW
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.015em] sm:text-6xl">
              DISCOVER THE <span className="text-[#E61E32]">METHODOLOGY</span>
              <br />
              BEHIND EVERY ASSESSMENT
            </h2>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((step, idx) => (
              <motion.article
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex flex-col justify-between border-b border-r border-black/15 bg-white"
              >
                {/* Top White Space with Faded Step Number */}
                <div className="flex justify-end p-5 pb-3">
                  <span className="font-display text-6xl font-bold leading-none text-neutral-200 sm:text-7xl">
                    {step.num}
                  </span>
                </div>

                {/* Stepped Ascending Crimson Divider + Light Grey Content Block */}
                <div className={`${step.stepOffset} flex flex-1 flex-col`}>
                  <div className="h-[3px] w-full bg-[#E61E32]" />
                  <div className="flex-1 bg-[#F3F3F1] p-6">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111111]">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E61E32]">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

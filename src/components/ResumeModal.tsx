import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { GALLERY_CASES, OPERATOR } from '../data/portfolioData';
import { downloadResumeDossier, openPrintableResume } from '../utils/resumeGenerator';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloaded: () => void;
}

export function ResumeModal({ open, onClose, onDownloaded }: ResumeModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mono-resume-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-white/15 bg-[#0B0B0C] text-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-6 py-4">
              <div>
                <h2 id="mono-resume-title" className="font-display text-xl uppercase tracking-wide">
                  VERIFIED <span className="text-[#E61E32]">RESUME</span>
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  {OPERATOR.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={openPrintableResume}
                  className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-[#0B0B0C]"
                >
                  <Printer className="h-3.5 w-3.5" /> PRINT / PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadResumeDossier();
                    onDownloaded();
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#E61E32] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-[#0B0B0C]"
                >
                  <Download className="h-3.5 w-3.5" /> DOWNLOAD
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center border border-white/25 text-white transition hover:border-[#E61E32] hover:bg-[#E61E32]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#141416] p-4 sm:p-8">
              <article className="mx-auto max-w-[780px] bg-white p-6 font-serif text-[#111111] shadow-2xl sm:p-10">
                <header className="border-b-2 border-[#111111] pb-4 text-center">
                  <div className="mx-auto mb-3 h-20 w-20 overflow-hidden bg-[#0B0B0C]">
                    <img
                      src="./assets/yashwanth-enhanced.png"
                      alt={OPERATOR.name}
                      className="h-full w-full object-cover object-top grayscale contrast-115"
                    />
                  </div>
                  <h3 className="text-2xl font-bold tracking-wide sm:text-3xl">{OPERATOR.name}</h3>
                  <p className="mt-1 font-sans text-xs font-bold uppercase tracking-[0.1em] text-[#E61E32]">
                    {OPERATOR.roles}
                  </p>
                  <p className="mt-1.5 font-sans text-[11px] text-neutral-700">
                    {OPERATOR.location} | {OPERATOR.phone} | {OPERATOR.email}
                    <br />
                    in.linkedin.com/in/yashwanthkumar-soc | tryhackme.com/p/yashwanthkumar067
                  </p>
                </header>

                <section className="mt-4">
                  <h4 className="border-b border-[#111111] pb-0.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em]">
                    Professional Summary
                  </h4>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-neutral-800">
                    {OPERATOR.summary}
                  </p>
                </section>

                <section className="mt-4">
                  <h4 className="border-b border-[#111111] pb-0.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em]">
                    Education
                  </h4>
                  <div className="mt-1.5 flex flex-wrap justify-between gap-2 text-[12px] font-bold">
                    <span>{OPERATOR.institution}</span>
                    <span className="font-normal text-neutral-700">{OPERATOR.location}</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 text-[11.5px] italic text-neutral-700">
                    <span>{OPERATOR.education}</span>
                    <span>{OPERATOR.expectedGrad}</span>
                  </div>
                </section>

                <section className="mt-4">
                  <h4 className="border-b border-[#111111] pb-0.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em]">
                    Hands-On Labs &amp; Projects
                  </h4>
                  <div className="mt-2 space-y-2.5 text-[11.5px] text-neutral-800">
                    {GALLERY_CASES.map((lab) => (
                      <div key={lab.id}>
                        <p className="font-bold text-[#111111]">
                          {lab.title}{' '}
                          <span className="font-normal italic text-neutral-600">
                            | {lab.tools.join(', ')}
                          </span>
                        </p>
                        <ul className="mt-0.5 list-disc space-y-0.5 pl-5">
                          {lab.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h4 className="border-b border-[#111111] pb-0.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em]">
                    Leadership
                  </h4>
                  <div className="mt-1.5 flex flex-wrap justify-between gap-2 text-[12px] font-bold">
                    <span>DefendX Technical &amp; Cybersecurity Club (CITNC)</span>
                    <span className="font-normal text-neutral-700">Nov 2025 – Present</span>
                  </div>
                  <p className="text-[11.5px] italic text-neutral-700">
                    Founder &amp; Lead — {OPERATOR.location}
                  </p>
                </section>
              </article>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

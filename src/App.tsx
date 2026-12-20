import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MonoPreloader } from './components/MonoPreloader';
import { MonoNav, MONO_NAV } from './components/MonoNav';
import { CharacterSlider } from './components/CharacterSlider';
import { SelectedWorks } from './components/SelectedWorks';
import { PhilosophyInterlude } from './components/PhilosophyInterlude';
import { AboutSkillsDark } from './components/AboutSkillsDark';
import { CapabilitiesProcess } from './components/CapabilitiesProcess';
import { MonoTerminal } from './components/MonoTerminal';
import { MonoContactFooter } from './components/MonoContactFooter';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';
import type { GalleryCase } from './data/portfolioData';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [active, setActive] = useState('hero');
  const [selectedCase, setSelectedCase] = useState<GalleryCase | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const timerRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (selectedCase || resumeOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, [selectedCase, resumeOpen]);

  useEffect(() => {
    const els = MONO_NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (top?.target.id) setActive(top.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopy = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(label);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(label);
        } catch {
          showToast(`Copy manually: ${value}`);
        }
        document.body.removeChild(ta);
      }
    },
    [showToast]
  );

  return (
    <div className="min-h-screen bg-[#0B0B0C]">
      {/* Thin crimson reading progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress, transformOrigin: '0% 50%' }}
        className="fixed left-0 right-0 top-0 z-[100] h-[2px] bg-[#E61E32]"
      />

      {!preloaderDone && (
        <MonoPreloader
          onReveal={() => setHeroReady(true)}
          onDone={() => setPreloaderDone(true)}
        />
      )}

      <MonoNav
        active={active}
        onNavigate={handleNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <CharacterSlider onNavigate={handleNavigate} />

        <SelectedWorks
          selected={selectedCase}
          onSelect={setSelectedCase}
          onNavigate={handleNavigate}
        />

        <PhilosophyInterlude onNavigate={handleNavigate} />

        <AboutSkillsDark />

        <CapabilitiesProcess onNavigate={handleNavigate} />

        <MonoTerminal />

        <MonoContactFooter
          onNavigate={handleNavigate}
          onCopy={handleCopy}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloaded={() => showToast('Resume HTML downloaded')}
      />

      <Toast message={toast} />
    </div>
  );
}

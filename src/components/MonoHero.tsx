import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { OPERATOR } from '../data/portfolioData';

interface MonoHeroProps {
  ready: boolean;
  onNavigate: (id: string) => void;
}

export function MonoHero({ ready, onNavigate }: MonoHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const artY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const artScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#0B0B0C] pt-20 text-white"
    >
      {/* Architectural vertical hairlines */}
      <div aria-hidden="true" className="arch-grid-dark pointer-events-none absolute inset-0" />

      {/* Centered Monochrome Charcoal Cyber-Sentinel Focal Art */}
      <motion.div
        style={{ y: artY, scale: artScale }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="./assets/mono-hero-art.png"
          alt="Monochrome charcoal cyber-sentinel sculpture with crimson glint"
          className="h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/65 via-transparent to-[#0B0B0C]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/70 via-transparent to-[#0B0B0C]/70" />
      </motion.div>

      {/* Mid Floating Editorial Elements (Left circular ↗ badge, Right compact manifesto) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-6 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col items-start justify-between gap-8 md:mb-14 md:flex-row md:items-end">
          {/* Circular Badge with Spinning Text Ring */}
          <motion.button
            type="button"
            onClick={() => onNavigate('works')}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            aria-label="Scroll to Selected Works"
            className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-white text-[#0B0B0C] transition hover:bg-[#E61E32] hover:text-white sm:h-28 sm:w-28"
          >
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full animate-spin-slow p-1"
            >
              <defs>
                <path
                  id="circleBadgePath"
                  d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2.4"
              >
                <textPath href="#circleBadgePath">
                  EXPLORE LABS · SOC · VAPT ·
                </textPath>
              </text>
            </svg>
            <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>

          {/* Compact Uppercase Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="max-w-xs text-left md:text-right"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E61E32]">
              {OPERATOR.name} · {OPERATOR.alias}
            </p>
            <p className="mt-2 font-sans text-[11px] font-medium uppercase leading-relaxed tracking-[0.06em] text-neutral-300">
              Tier-1 SOC Analyst, VAPT &amp; Junior Penetration Tester based in Bengaluru,
              India. Dissecting OWASP flaws and hardening Linux labs with quiet precision.
            </p>
          </motion.div>
        </div>

        {/* Massive Anchoring Two-Line Condensed Display Headline */}
        <h1 className="pb-6 font-display text-[clamp(3.3rem,11.2vw,10.8rem)] font-bold uppercase leading-[0.87] tracking-[-0.02em] sm:pb-10">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '105%' }}
              animate={ready ? { y: '0%' } : { y: '105%' }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="block text-center text-white"
            >
              DEFENDING <span className="text-[#E61E32]">SYSTEMS</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '105%' }}
              animate={ready ? { y: '0%' } : { y: '105%' }}
              transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="block text-center text-white"
            >
              <span className="text-[#E61E32]">BEYOND</span> BREACHES
            </motion.span>
          </span>
        </h1>
      </div>
    </section>
  );
}

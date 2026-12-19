import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS, SKILL_ROWS, type SkillGroup } from '../data/portfolioData';

export function AboutSkillsDark() {
  const [group, setGroup] = useState<SkillGroup>('ALL');

  const rows = useMemo(
    () => (group === 'ALL' ? SKILL_ROWS : SKILL_ROWS.filter((r) => r.group === group)),
    [group]
  );

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0B0B0C] py-24 text-white lg:py-32"
    >
      <div aria-hidden="true" className="arch-grid-dark pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Crimson-accented Headline + Hairline Skill List */}
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E61E32]">
              ABOUT &amp; VERIFIED SKILLS
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.015em] sm:text-5xl lg:text-6xl">
              DISSECTING THREATS
              <br />
              THROUGH <span className="text-[#E61E32]">OFFENSE</span>
              <br />
              AND <span className="text-[#E61E32]">DEFENSE</span>
            </h2>

            <p className="mt-5 max-w-md text-xs uppercase leading-relaxed tracking-[0.04em] text-neutral-400">
              B.E. CSE (Cyber Security) undergraduate at CIT North Campus (VTU, 2028).
              Building repeatable lab discipline across OWASP Top 10 VAPT, packet analysis,
              and Tier-1 SOC alert triage.
            </p>

            {/* Minimalist Filter Bar */}
            <div className="mt-7 flex flex-wrap gap-2">
              {SKILL_GROUPS.map((g) => {
                const active = g === group;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGroup(g)}
                    className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                      active
                        ? 'border-[#E61E32] bg-[#E61E32] text-white'
                        : 'border-white/20 text-neutral-400 hover:border-white hover:text-white'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>

            {/* Text-Only Hairline Skill Rows (Zero chunky rounded bars) */}
            <div className="mt-6 divide-y divide-white/12 border-y border-white/12">
              {rows.map((row, idx) => (
                <motion.div
                  key={row.name}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.25) }}
                  className="group relative py-3.5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-white group-hover:text-[#E61E32] transition-colors">
                        {row.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-neutral-500">
                        {row.note}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-xl font-bold text-white/90">
                      {row.pct}%
                    </span>
                  </div>
                  {/* Ultra-thin 1px scroll-filled hairline accent */}
                  <div className="mt-2 h-px w-full bg-white/10">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: row.pct / 100 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full bg-[#E61E32]"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Center-Right: Dramatic Grayscale Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center lg:col-span-4"
          >
            <div className="relative w-full max-w-[380px] overflow-hidden bg-[#0B0B0C]">
              <img
                src="./assets/yashwanth-enhanced.png"
                alt="Yashwanth Kumar S — Tier-1 SOC Analyst, VAPT & Junior Penetration Tester, Bengaluru"
                className="aspect-[4/5] w-full object-cover object-top grayscale contrast-[1.15] brightness-95"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/55 via-transparent to-[#0B0B0C]/55" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-neutral-300">YASHWANTH KUMAR S</span>
                <span className="text-[#E61E32]">BLR · IN</span>
              </div>
            </div>
          </motion.div>

          {/* Far Right: Three Stacked Giant Condensed Metrics */}
          <div className="flex flex-row justify-between gap-6 border-t border-white/12 pt-8 lg:col-span-3 lg:flex-col lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:text-right">
            {[
              { value: '07+', label: 'CORE SECURITY TOOLS', accent: false },
              { value: '04', label: 'LAB CASE ARCHIVES', accent: true },
              { value: '2028', label: 'B.E. CYBER SECURITY', accent: false },
            ].map((m) => (
              <div key={m.label}>
                <p
                  className={`font-display text-5xl font-bold leading-none sm:text-6xl lg:text-7xl ${
                    m.accent ? 'text-[#E61E32]' : 'text-white'
                  }`}
                >
                  {m.value}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

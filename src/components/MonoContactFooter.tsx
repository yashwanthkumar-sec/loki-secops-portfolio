import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy } from 'lucide-react';
import { OPERATOR } from '../data/portfolioData';
import { MONO_NAV } from './MonoNav';

interface MonoContactFooterProps {
  onNavigate: (id: string) => void;
  onCopy: (value: string, label: string) => void;
  onOpenResume: () => void;
}

export function MonoContactFooter({
  onNavigate,
  onCopy,
  onOpenResume,
}: MonoContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [scope, setScope] = useState('Tier-1 SOC Internship');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${scope}] Inquiry from ${name || 'Recruiter'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${org || 'N/A'}\nScope: ${scope}\n\n${message}`
    );
    window.location.href = `mailto:${OPERATOR.email}?subject=${subject}&body=${body}`;
    onCopy(OPERATOR.email, 'Opening email draft — address copied');
  };

  return (
    <div id="contact" className="bg-white text-[#111111]">
      {/* Minimalist Bottom-Underline Inquiry Band */}
      <section className="relative py-24 lg:py-32">
        <div aria-hidden="true" className="arch-grid-light pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="mb-14 text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E61E32]">
              DIRECT INQUIRY · {OPERATOR.location}
            </p>
            <h2 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-7xl">
              LET&apos;S <span className="text-[#E61E32]">DEFEND</span> TOGETHER
            </h2>
          </motion.div>

          <form
            onSubmit={handleSubmit}
            className="border border-black/12 bg-[#F7F7F5] p-7 sm:p-12"
          >
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
                  FULL NAME <span className="text-[#E61E32]">*</span>
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="mt-2 w-full border-b border-black/25 bg-transparent pb-2.5 text-sm text-[#111111] placeholder-neutral-400 outline-none transition focus:border-[#E61E32]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
                  EMAIL ADDRESS <span className="text-[#E61E32]">*</span>
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-2 w-full border-b border-black/25 bg-transparent pb-2.5 text-sm text-[#111111] placeholder-neutral-400 outline-none transition focus:border-[#E61E32]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
                  ORGANIZATION
                </span>
                <input
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="Security Team / Studio"
                  className="mt-2 w-full border-b border-black/25 bg-transparent pb-2.5 text-sm text-[#111111] placeholder-neutral-400 outline-none transition focus:border-[#E61E32]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
                  OPPORTUNITY SCOPE <span className="text-[#E61E32]">*</span>
                </span>
                <select
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="mt-2 w-full border-b border-black/25 bg-transparent pb-2.5 text-sm text-[#111111] outline-none transition focus:border-[#E61E32]"
                >
                  <option>Tier-1 SOC Internship</option>
                  <option>VAPT / Junior Pentester Role</option>
                  <option>Cybersecurity Collaboration</option>
                  <option>CTF / Hackathon Team</option>
                </select>
              </label>
            </div>

            <label className="mt-8 block">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
                MESSAGE <span className="text-[#E61E32]">*</span>
              </span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, timeline, or project scope..."
                className="mt-2 w-full resize-none border-b border-black/25 bg-transparent pb-2.5 text-sm text-[#111111] placeholder-neutral-400 outline-none transition focus:border-[#E61E32]"
              />
            </label>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="bg-[#0B0B0C] px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#E61E32]"
              >
                SEND INQUIRY
              </button>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onCopy(OPERATOR.email, 'Email copied')}
                  className="inline-flex items-center gap-1.5 border border-black/20 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-neutral-700 transition hover:border-[#111111] hover:text-[#111111]"
                >
                  <Copy className="h-3 w-3" /> COPY EMAIL
                </button>
                <button
                  type="button"
                  onClick={() => onCopy(OPERATOR.phone, 'Phone number copied')}
                  className="inline-flex items-center gap-1.5 border border-black/20 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-neutral-700 transition hover:border-[#111111] hover:text-[#111111]"
                >
                  <Copy className="h-3 w-3" /> COPY PHONE
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Colossal Rounded Monochrome Footer */}
      <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="overflow-hidden rounded-2xl bg-[#0B0B0C] px-6 pb-4 pt-12 text-white sm:px-10 lg:px-14 lg:pt-16">
          <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 md:grid-cols-12">
            {/* Left Identity Panel */}
            <div className="md:col-span-6">
              <div className="flex items-center gap-4">
                <img
                  src="./assets/loki-logo.png"
                  alt="LOKI Logo"
                  className="h-12 w-12 grayscale contrast-125 object-cover"
                />
                <div className="h-12 w-12 overflow-hidden bg-neutral-900">
                  <img
                    src="./assets/yashwanth-enhanced.png"
                    alt={OPERATOR.name}
                    className="h-full w-full object-cover object-top grayscale contrast-125"
                  />
                </div>
              </div>

              <a
                href={`mailto:${OPERATOR.email}`}
                className="mt-6 block break-all font-mono text-xs uppercase tracking-[0.12em] text-white transition hover:text-[#E61E32] sm:text-sm"
              >
                {OPERATOR.email}
              </a>
              <a
                href={`tel:${OPERATOR.phone.replace(/\s+/g, '')}`}
                className="mt-2 block font-display text-2xl font-bold tracking-wide text-[#E61E32] sm:text-3xl"
              >
                {OPERATOR.phone}
              </a>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                {OPERATOR.education} · {OPERATOR.institution} · {OPERATOR.location}
              </p>
            </div>

            {/* Middle Navigation Panel */}
            <div className="md:col-span-3">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                INDEX
              </p>
              <ul className="space-y-2.5">
                {MONO_NAV.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className={`font-display text-2xl uppercase tracking-wide transition ${
                        idx === 0 ? 'text-white' : 'text-neutral-500 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Social & Resume Links */}
            <div className="md:col-span-3">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                LINKS
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={OPERATOR.linkedin}
                    target="_blank"
                    rel="me noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-2xl uppercase tracking-wide text-neutral-300 transition hover:text-[#E61E32]"
                  >
                    LINKEDIN <ArrowUpRight className="h-5 w-5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OPERATOR.tryhackme}
                    target="_blank"
                    rel="me noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-2xl uppercase tracking-wide text-neutral-300 transition hover:text-[#E61E32]"
                  >
                    TRYHACKME <ArrowUpRight className="h-5 w-5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/yashwanthkumar-sec"
                    target="_blank"
                    rel="me noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-2xl uppercase tracking-wide text-neutral-300 transition hover:text-[#E61E32]"
                  >
                    GITHUB <ArrowUpRight className="h-5 w-5" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 font-display text-2xl uppercase tracking-wide text-neutral-300 transition hover:text-white"
                  >
                    RESUME <ArrowUpRight className="h-5 w-5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Massive Edge-to-Edge Wordmark */}
          <div className="pt-6 text-center">
            <p className="select-none font-display text-[clamp(3.6rem,17vw,18rem)] font-bold uppercase leading-[0.82] tracking-[-0.03em]">
              <span className="text-white">LOKI</span>{' '}
              <span className="text-[#E61E32]">SECOPS</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

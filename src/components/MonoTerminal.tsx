import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { CornerDownLeft } from 'lucide-react';
import { TERMINAL_COMMANDS } from '../data/portfolioData';

interface Entry {
  id: number;
  command: string;
  lines: string[];
  accent?: 'white' | 'crimson' | 'muted';
}

const CHIPS = ['help', 'whoami', 'status', 'skills', 'labs', 'ctf', 'contact', 'sudo hire', 'clear'];

const INITIAL: Entry[] = [
  {
    id: 1,
    command: 'init loki-secops',
    accent: 'muted',
    lines: [
      'LOKI SECOPS MONOCHROME SHELL — READY.',
      'TYPE "help" OR SELECT A COMMAND BELOW.',
    ],
  },
];

export function MonoTerminal() {
  const [entries, setEntries] = useState<Entry[]>(INITIAL);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const nextId = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const runCmd = (raw: string) => {
    const trimmed = raw.trim();
    const key = trimmed.toLowerCase();
    if (!trimmed) return;

    setHistory((p) => [trimmed, ...p.slice(0, 24)]);
    setHIdx(-1);
    setInput('');

    if (key === 'clear') {
      setEntries([]);
      return;
    }

    const res = TERMINAL_COMMANDS[key];
    setEntries((p) => [
      ...p,
      res
        ? { id: nextId.current++, command: trimmed, lines: res.lines, accent: res.accent }
        : {
            id: nextId.current++,
            command: trimmed,
            accent: 'crimson',
            lines: [
              `unknown command: ${trimmed}`,
              'try: help, whoami, status, skills, labs, ctf, contact, sudo hire, clear',
            ],
          },
    ]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCmd(input);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const n = Math.min(hIdx + 1, history.length - 1);
      setHIdx(n);
      setInput(history[n]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (hIdx <= 0) {
        setHIdx(-1);
        setInput('');
      } else {
        const n = hIdx - 1;
        setHIdx(n);
        setInput(history[n]);
      }
    }
  };

  return (
    <section
      id="terminal"
      className="relative overflow-hidden bg-[#0B0B0C] py-24 text-white lg:py-32"
    >
      <div aria-hidden="true" className="arch-grid-dark pointer-events-none absolute inset-0" />

      {/* Giant Faded Editorial Backdrop Word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[clamp(5rem,18vw,17rem)] font-bold uppercase leading-none tracking-[-0.03em] text-white/[0.04]"
      >
        QUERY SYSTEM
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-8 text-center"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E61E32]">
            INTERACTIVE CLI CONSOLE
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-6xl">
            EXECUTE <span className="text-[#E61E32]">COMMANDS</span>
          </h2>
        </motion.div>

        {/* Sharp Frosted Dark Terminal Box */}
        <div className="border border-white/15 bg-[#111113]/88 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-neutral-300">
              loki@secops <span className="text-[#E61E32]">//</span> tty0
            </span>
            <span className="text-neutral-500">↑/↓ HISTORY · ENTER TO RUN</span>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-white/10 bg-black/35 px-5 py-3">
            {CHIPS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  runCmd(c);
                  inputRef.current?.focus();
                }}
                className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                  c === 'sudo hire'
                    ? 'border-[#E61E32] bg-[#E61E32]/15 text-white hover:bg-[#E61E32]'
                    : 'border-white/15 text-neutral-300 hover:border-white hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div
            ref={scrollRef}
            data-lenis-prevent
            onClick={() => inputRef.current?.focus()}
            className="h-[320px] cursor-text overflow-y-auto px-5 py-5 font-mono text-xs leading-relaxed sm:h-[360px]"
          >
            {entries.length === 0 && (
              <p className="text-neutral-500">buffer cleared. type &quot;help&quot;.</p>
            )}
            {entries.map((entry) => (
              <div key={entry.id} className="mb-4 last:mb-1">
                <p className="text-neutral-400">
                  <span className="text-[#E61E32]">$</span>{' '}
                  <span className="text-white">{entry.command}</span>
                </p>
                <div className="mt-1 space-y-0.5 pl-4">
                  {entry.lines.map((line, i) => (
                    <p
                      key={`${entry.id}-${i}`}
                      className={`whitespace-pre-wrap break-words ${
                        entry.accent === 'crimson' && i === 0
                          ? 'text-[#E61E32]'
                          : entry.accent === 'muted'
                          ? 'text-neutral-400'
                          : 'text-neutral-200'
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-3 border-t border-white/15 bg-black/50 px-5 py-3.5"
          >
            <span className="font-mono text-xs text-[#E61E32]">$</span>
            <div className="relative flex flex-1 items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder='type "help" or "sudo hire"...'
                aria-label="CLI command input"
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent font-mono text-xs text-white placeholder-neutral-500 caret-[#E61E32] outline-none"
              />
              {!input && <span className="caret-crimson pointer-events-none ml-1 shrink-0" />}
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B0B0C] transition hover:bg-[#E61E32] hover:text-white"
            >
              RUN <CornerDownLeft className="h-3 w-3" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { AnimatePresence, motion } from 'framer-motion';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 right-6 z-[140]"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            className="border border-[#E61E32] bg-[#0B0B0C] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white shadow-2xl"
          >
            <span className="mr-2 text-[#E61E32]">■</span>
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

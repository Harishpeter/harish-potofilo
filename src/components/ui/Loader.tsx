import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Loader = ({ onLoaded }: { onLoaded: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 650;
    const startedAt = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const nextProgress = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(nextProgress);

      if (nextProgress >= 100) {
        clearInterval(interval);
        onLoaded();
      }
    }, 40);

    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(6,182,212,0.16),transparent_34%),radial-gradient(circle_at_35%_65%,rgba(79,70,229,0.16),transparent_32%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-60" />

      <div className="relative flex w-[min(88vw,420px)] flex-col items-center">
        <div className="relative mb-7 flex h-36 w-36 items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#06B6D4] border-r-[#4F46E5] border-b-[#10B981]"
          />
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute h-28 w-28 rounded-3xl bg-[#06B6D4]/10 blur-lg"
          />
          <div className="relative grid h-28 w-28 place-items-center rounded-[28px] border border-[#06B6D4]/35 bg-[linear-gradient(135deg,#111827,#0B1020_52%,#061421)] shadow-[0_18px_60px_-26px_rgba(6,182,212,0.85)]">
            <div className="absolute inset-1 rounded-[24px] border border-[#4F46E5]/45" />
            <span className="relative z-10 bg-gradient-to-r from-white via-[#E0F2FE] to-[#67E8F9] bg-clip-text font-display text-4xl font-extrabold tracking-tight text-transparent">
              HP
            </span>
          </div>
        </div>

        <div className="mb-4 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#67E8F9]">Harish P</p>
          <p className="mt-2 text-sm text-[#94A3B8]">Launching portfolio · {progress}%</p>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] via-[#06B6D4] to-[#10B981]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;

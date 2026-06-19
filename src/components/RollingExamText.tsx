import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RollingExamText() {
  const [index, setIndex] = useState(0);
  const titles = useMemo(() => ['IELTS', 'PTE', 'CELPIP', 'TOEFL', 'GRE'], []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [titles.length]);

  return (
    <div className="relative flex items-center justify-center gap-3 md:gap-4 flex-wrap">
      <span className="text-xl sm:text-2xl md:text-4xl font-semibold text-light-cyan font-display">
        Prepare for
      </span>
      <div className="relative overflow-hidden min-w-[120px] sm:min-w-[160px] md:min-w-[220px] h-[1.5rem] sm:h-[1.9rem] md:h-[3.4rem]">
        <AnimatePresence mode="wait">
          <motion.span
            key={titles[index]}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-start text-xl sm:text-2xl md:text-5xl font-bold leading-none text-turquoise-surf font-mono"
          >
            {titles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}


import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FlipWordsProps {
  words: string[];
  duration?: number;
}

const FlipWords: React.FC<FlipWordsProps> = ({ words, duration = 3000 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, duration);

    return () => clearInterval(interval);
  }, [words, duration]);

  return (
    <span className="relative inline-block min-w-[120px] text-primary">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentWordIndex}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute left-0 inline-block w-full text-gradient"
        >
          {words[currentWordIndex]}
        </motion.span>
      </AnimatePresence>
      {/* Invisible spacer to maintain layout */}
      <span className="opacity-0 pointer-events-none">
        {words.reduce((a, b) => a.length > b.length ? a : b)}
      </span>
    </span>
  );
};

export default FlipWords;


import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';

const FloatingDock: React.FC = () => {
  const location = useLocation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <nav className="fixed z-[100] bottom-6 left-1/2 -translate-x-1/2 md:bottom-10">
      <div className="flex h-16 items-end gap-4 rounded-2xl bg-gray-50/90 dark:bg-neutral-900/90 backdrop-blur-md px-4 pb-3 shadow-2xl border border-white/10">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = location.pathname === item.href;
          return (
            <Link 
              key={item.href} 
              to={item.href}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative group"
            >
              <motion.div
                animate={{
                  width: hoveredIndex === idx ? 60 : 40,
                  height: hoveredIndex === idx ? 60 : 40,
                }}
                className={`aspect-square rounded-full flex items-center justify-center transition-colors ${
                  isActive 
                    ? 'bg-primary text-dark shadow-[0_0_15px_rgba(0,242,255,0.5)]' 
                    : 'bg-gray-200 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-300'
                }`}
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  {item.icon}
                </div>
              </motion.div>
              <AnimatePresence>
                {hoveredIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, x: '-50%' }}
                    animate={{ opacity: 1, y: -10, x: '-50%' }}
                    exit={{ opacity: 0, y: 10, x: '-50%' }}
                    className="absolute left-1/2 -top-12 px-2 py-1 bg-dark text-white text-xs rounded-md whitespace-nowrap border border-white/10 shadow-xl"
                  >
                    {item.title}
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default FloatingDock;

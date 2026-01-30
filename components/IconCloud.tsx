
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Figma, 
  Smartphone, 
  Database, 
  Globe, 
  Layers, 
  Zap, 
  Shield, 
  Cpu, 
  BarChart, 
  Cloud 
} from 'lucide-react';

const icons = [
  { icon: <Code2 />, color: 'text-primary', delay: 0 },
  { icon: <Figma />, color: 'text-pink-500', delay: 1 },
  { icon: <Smartphone />, color: 'text-blue-500', delay: 2 },
  { icon: <Database />, color: 'text-yellow-500', delay: 0.5 },
  { icon: <Globe />, color: 'text-emerald-500', delay: 1.5 },
  { icon: <Layers />, color: 'text-purple-500', delay: 2.5 },
  { icon: <Zap />, color: 'text-orange-500', delay: 0.2 },
  { icon: <Shield />, color: 'text-red-500', delay: 1.2 },
  { icon: <Cpu />, color: 'text-indigo-500', delay: 2.2 },
  { icon: <BarChart />, color: 'text-cyan-500', delay: 0.8 },
  { icon: <Cloud />, color: 'text-white', delay: 1.8 },
];

const IconCloud: React.FC = () => {
  return (
    <div className="relative w-full aspect-square flex items-center justify-center">
      {/* Inner Glow */}
      <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full animate-pulse" />
      
      {/* Floating Icons */}
      {icons.map((item, idx) => {
        // Calculate random position on a circle
        const angle = (idx / icons.length) * Math.PI * 2;
        const radius = 120 + Math.random() * 60;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <motion.div
            key={idx}
            className={`absolute p-4 rounded-2xl glass-card ${item.color} shadow-lg`}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ 
              x: [x, x + 10, x - 10, x],
              y: [y, y - 10, y + 10, y],
              opacity: 1,
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay
            }}
          >
            {/* Fix: use any to allow size prop when cloning Lucide icons to avoid TS errors */}
            {React.cloneElement(item.icon as React.ReactElement<any>, { size: 32 })}
          </motion.div>
        );
      })}

      {/* Center Icon */}
      <motion.div
        className="z-10 p-8 rounded-[40px] bg-primary text-dark shadow-2xl shadow-primary/40"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 360]
        }}
        transition={{ 
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" }
        }}
      >
        <Rocket size={48} strokeWidth={2.5} />
      </motion.div>
    </div>
  );
};

// Internal icon for the cloud
const Rocket: React.FC<{ size?: number; strokeWidth?: number }> = ({ size = 48, strokeWidth = 2.5 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
    <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3"/>
    <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5"/>
  </svg>
);

export default IconCloud;

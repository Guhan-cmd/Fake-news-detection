import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  glow?: 'indigo' | 'green' | 'red' | 'none';
};

const glowStyles = {
  indigo: 'border-indigo-400/20 shadow-[0_0_0_1px_rgba(99,102,241,0.08),0_24px_60px_rgba(79,70,229,0.22)]',
  green: 'border-emerald-400/20 shadow-[0_0_0_1px_rgba(34,197,94,0.08),0_24px_60px_rgba(21,128,61,0.18)]',
  red: 'border-red-400/20 shadow-[0_0_0_1px_rgba(239,68,68,0.08),0_24px_60px_rgba(185,28,28,0.22)]',
  none: 'border-white/10 shadow-[0_20px_50px_rgba(15,23,42,0.35)]',
};

const GlassCard = ({ children, className = '', glow = 'none' }: GlassCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, ease: 'easeOut' }}
    className={`rounded-[28px] border bg-white/6 backdrop-blur-2xl ${glowStyles[glow]} ${className}`}
  >
    {children}
  </motion.div>
);

export default GlassCard;

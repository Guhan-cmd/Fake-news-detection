import { motion } from 'framer-motion';

type ConfidenceRingProps = {
  value: number;
  label?: string;
  tone?: 'indigo' | 'green' | 'red';
};

const ringColors = {
  indigo: '#6366F1',
  green: '#22C55E',
  red: '#EF4444',
};

const ConfidenceRing = ({ value, label = 'Confidence', tone = 'indigo' }: ConfidenceRingProps) => {
  const clampedValue = Math.max(0, Math.min(100, value));
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedValue / 100) * circumference;

  return (
    <div className="relative flex h-40 w-40 items-center justify-center">
      <svg className="h-40 w-40 -rotate-90" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="transparent" />
        <motion.circle
          cx="70"
          cy="70"
          r={radius}
          stroke={ringColors[tone]}
          strokeWidth="10"
          fill="transparent"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          strokeDasharray={circumference}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-bold text-white">{clampedValue.toFixed(0)}%</div>
        <div className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">{label}</div>
      </div>
    </div>
  );
};

export default ConfidenceRing;

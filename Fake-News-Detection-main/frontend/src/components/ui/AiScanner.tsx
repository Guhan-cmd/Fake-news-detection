import { motion } from 'framer-motion';
import GlassCard from './GlassCard';

const scannerLines = [0, 1, 2, 3];

const AiScanner = () => (
  <GlassCard glow="indigo" className="overflow-hidden p-6">
    <div className="mb-5 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.32em] text-indigo-300">Scanning</p>
        <h3 className="mt-2 text-xl font-semibold text-white">AI engine is analyzing narrative patterns</h3>
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10">
        <motion.div
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
          className="h-4 w-4 rounded-full bg-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.9)]"
        />
      </div>
    </div>

    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/80 p-5">
      <motion.div
        animate={{ y: ['-10%', '115%'] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8, ease: 'linear' }}
        className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-[linear-gradient(180deg,rgba(99,102,241,0)_0%,rgba(99,102,241,0.22)_50%,rgba(34,197,94,0.12)_100%)] blur-sm"
      />

      <div className="space-y-4">
        {scannerLines.map((line) => (
          <motion.div
            key={line}
            animate={{ opacity: [0.35, 0.95, 0.35] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6, delay: line * 0.18 }}
            className="h-3 rounded-full bg-[linear-gradient(90deg,rgba(99,102,241,0.2),rgba(255,255,255,0.08),rgba(34,197,94,0.18))]"
            style={{ width: `${92 - line * 12}%` }}
          />
        ))}
      </div>
    </div>
  </GlassCard>
);

export default AiScanner;

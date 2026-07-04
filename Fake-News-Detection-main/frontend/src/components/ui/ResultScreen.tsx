import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, ThumbsUp, ThumbsDown, ExternalLink, RefreshCcw, Info } from 'lucide-react';
import type { PredictionResult } from '../../types';
import ConfidenceRing from './ConfidenceRing';
import GlassCard from './GlassCard';
import GlowButton from './GlowButton';
import SentimentBreakdown from './SentimentBreakdown';

interface ResultScreenProps {
  result: PredictionResult;
  onReset: () => void;
  onVote: (vote: number) => void;
  userVote: number | null;
  openFactCheck: () => void;
}

const ResultScreen = ({ result, onReset, onVote, userVote, openFactCheck }: ResultScreenProps) => {
  const isFake = result.prediction.toLowerCase() === 'fake';
  const tone = isFake ? 'red' : 'green';

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 w-full"
    >
      <div className="mb-10 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className={`inline-flex items-center gap-3 rounded-full border px-6 py-2.5 text-lg font-bold uppercase tracking-widest ${
            isFake
              ? 'border-red-400/30 bg-red-500/10 text-red-300 shadow-[0_0_40px_rgba(239,68,68,0.25)]'
              : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300 shadow-[0_0_40px_rgba(34,197,94,0.25)]'
          }`}
        >
          {isFake ? <ShieldAlert className="h-6 w-6" /> : <CheckCircle2 className="h-6 w-6" />}
          Verdict: {result.prediction}
        </motion.div>
        <motion.p 
          variants={itemVariants} 
          className="mt-4 text-slate-400 max-w-2xl mx-auto"
        >
          Our neural intelligence engine has completed the multi-layered linguistic and contextual verification of the submitted content.
        </motion.p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <GlassCard glow={tone} className="p-8 flex flex-col items-center justify-center text-center">
            <ConfidenceRing
              value={result.confidence * 100}
              tone={tone}
              label="AI Certainty"
            />
            <div className="mt-6 space-y-4 w-full">
              <div className="flex items-center justify-between rounded-2xl bg-white/5 border border-white/10 p-4">
                <span className="text-sm text-slate-400 uppercase tracking-wider">Risk Level</span>
                <span className={`font-bold ${isFake ? 'text-red-400' : 'text-emerald-400'}`}>{result.risk_level}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 border border-white/10 p-4">
                <span className="text-sm text-slate-400 uppercase tracking-wider">Input Source</span>
                <span className="font-bold text-indigo-300 capitalize">{result.input_type}</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Analysis Agreement</h4>
              <Info className="h-4 w-4 text-slate-500" />
            </div>
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={() => onVote(1)}
                className={`group flex flex-col items-center gap-3 transition-all ${
                  userVote === 1 ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl border transition-all ${
                  userVote === 1 ? 'border-emerald-400/50 bg-emerald-500/20' : 'border-white/10 bg-white/5 group-hover:border-white/20'
                }`}>
                  <ThumbsUp className={`h-6 w-6 ${userVote === 1 ? 'fill-emerald-400' : ''}`} />
                </div>
                <span className="text-xs font-bold uppercase tracking-tighter">Correct</span>
              </button>
              <button
                onClick={() => onVote(-1)}
                className={`group flex flex-col items-center gap-3 transition-all ${
                  userVote === -1 ? 'text-red-400' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl border transition-all ${
                  userVote === -1 ? 'border-red-400/50 bg-red-500/20' : 'border-white/10 bg-white/5 group-hover:border-white/20'
                }`}>
                  <ThumbsDown className={`h-6 w-6 ${userVote === -1 ? 'fill-red-400' : ''}`} />
                </div>
                <span className="text-xs font-bold uppercase tracking-tighter">Incorrect</span>
              </button>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard className="p-8">
            <div className="mb-6 flex items-center justify-between">
              <h4 className="text-lg font-semibold text-white">Detection Signals</h4>
              <GlowButton variant="ghost" onClick={openFactCheck} className="scale-90" icon={<ExternalLink className="h-4 w-4" />}>
                Fact Check
              </GlowButton>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-indigo-400">Intelligence Brief</p>
                <div className="rounded-2xl bg-black/40 border border-white/5 p-4 text-slate-300 leading-relaxed italic">
                  "{result.analysis_flags.join(' ')}"
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-indigo-400">Atmospheric Sentiment</p>
                <SentimentBreakdown 
                  polarity={result.sentiment.polarity} 
                  subjectivity={result.sentiment.subjectivity} 
                  label={result.sentiment.label} 
                />
              </div>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-indigo-400">Key Markers</p>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.map((keyword, i) => (
                    <motion.span
                      key={keyword}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
                    >
                      {keyword}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="flex gap-4">
            <GlowButton 
              fullWidth 
              variant="ghost" 
              icon={<RefreshCcw className="h-4 w-4" />}
              onClick={onReset}
            >
              Start New Analysis
            </GlowButton>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultScreen;

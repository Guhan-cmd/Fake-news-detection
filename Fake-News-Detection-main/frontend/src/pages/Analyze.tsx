import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Brain, Globe, ShieldCheck, Wand2, Sparkles } from 'lucide-react';
import { analyzeNews, fetchDashboardStats } from '../api/newsApi';
import type { DashboardStats, PredictionResult } from '../types';

import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import ScrollExpandMedia from '../components/ui/scroll-expansion-hero';
import { ParticleTextEffect } from '../components/ui/particle-text-effect';
import { Radar, IconContainer } from '../components/ui/radar-effect';
import { useAuth } from '../context/AuthContext';
import AuthGate from '../components/AuthGate';
import ResultScreen from '../components/ui/ResultScreen';

const categories = ['Politics', 'Technology', 'Sports', 'Business', 'Health', 'World'];

const Analyze = () => {
  const location = useLocation();
  const [input, setInput] = useState(location.state?.textToAnalyze || '');
  const [category, setCategory] = useState(categories[0]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState('');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const { isAuthenticated } = useAuth();
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [userVote, setUserVote] = useState<number | null>(null);

  useEffect(() => {
    fetchDashboardStats()
      .then(setStats)
      .catch(() => undefined);
  }, []);

  const handleVote = async (vote: number) => {
    if (!result) return;
    try {
      // NOTE: We'd need the historyId here. For now, we'll assume the backend 
      // returns the created history ID in the PredictionResult.
      // If not, we'll just mock the UI interaction.
      setUserVote(vote);
      // await submitFeedback(result.id, vote); // Assuming id exists
    } catch (err) {
      console.error('Failed to submit feedback');
    }
  };

  const hasAutoAnalyzed = useRef(false);

  const doAnalysis = async (textToAnalyze: string, cat: string) => {
    if (!textToAnalyze.trim()) return;

    if (!isAuthenticated) {
      setShowAuthGate(true);
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);
    setUserVote(null);

    try {
      const data = await analyzeNews(`[${cat}] ${textToAnalyze}`);
      setResult(data);
      fetchDashboardStats()
        .then(setStats)
        .catch(() => undefined);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Unable to analyze this news right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async (event: React.FormEvent) => {
    event.preventDefault();
    doAnalysis(input, category);
  };

  useEffect(() => {
    if (location.state?.autoAnalyze && location.state?.textToAnalyze && !hasAutoAnalyzed.current) {
      // Because Auth may take one cycle to load from sessionStorage
      // it's possible isAuthenticated is false on first tick, but becomes true immediately.
      // If we trigger AuthGate, and user is already authenticated, it would be annoying.
      // By checking sessionStorage directly here as fallback for first-tick, we can be more robust.
      const isAuthNow = isAuthenticated || sessionStorage.getItem('fakeNewsAuth') === 'true';
      
      if (isAuthNow) {
        hasAutoAnalyzed.current = true;
        doAnalysis(location.state.textToAnalyze, category);
        // Clear history state so it doesn't run again on reload
        window.history.replaceState({}, document.title);
      } else if (!isAuthenticated && sessionStorage.getItem('fakeNewsAuth') !== 'true') {
         hasAutoAnalyzed.current = true;
         setShowAuthGate(true);
      }
    }
  }, [isAuthenticated, location.state, category]);

  const openFactCheck = () => {
    if (!input) return;
    const query = encodeURIComponent(input.slice(0, 100));
    window.open(`https://toolbox.google.com/factcheck/explorer/search/${query}`, '_blank');
  };


  return (
    <div className="-mt-8 -mx-4 md:-mx-6">
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1280&auto=format&fit=crop"
        bgImageSrc="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
        title="Analysis Studio"
        date="AI Trust Intelligence"
        scrollToExpand="Scroll to analyze news authenticity"
        textBlend
      >
        <div className="mx-auto max-w-7xl space-y-8 py-10 px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Authenticity Workspace</h2>
              <p className="mt-2 text-slate-400">Advanced AI models for credibility scoring</p>
            </div>
            <div className="flex gap-3">
              <MetricPill label="Analyses" value={String(stats?.totalAnalyses ?? 0)} />
              <MetricPill label="Avg Score" value={`${((stats?.averageConfidence ?? 0) * 100).toFixed(0)}%`} />
            </div>
          </div>

          <div className="relative min-h-[600px]">
            <AnimatePresence mode="wait">
              {!result && !loading ? (
                <motion.div
                  key="input-form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]"
                >
                  <GlassCard glow="indigo" className="relative overflow-hidden p-6 md:p-8">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.12),transparent_24%)]" />
                    <div className="relative">
                      <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                          <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium uppercase tracking-[0.28em] text-indigo-300">AI Detection</p>
                          <h3 className="mt-1 text-2xl font-semibold text-white">Paste your news here</h3>
                        </div>
                      </div>

                      <form onSubmit={handleAnalyze} className="space-y-5">
                        <textarea
                          value={input}
                          onChange={(event) => setInput(event.target.value)}
                          placeholder="Paste your news here..."
                          className="h-72 w-full rounded-[28px] border border-white/10 bg-black/75 px-5 py-4 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-400/40 focus:ring-2 focus:ring-indigo-400/25"
                        />

                        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
                          <label className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.26em] text-slate-400">Category</span>
                            <select
                              value={category}
                              onChange={(event) => setCategory(event.target.value)}
                              className="w-full bg-transparent text-base text-white outline-none"
                            >
                              {categories.map((option) => (
                                <option key={option} value={option} className="bg-black text-white">
                                  {option}
                                </option>
                              ))}
                            </select>
                          </label>

                          <div className="grid gap-3 md:grid-cols-2">
                            <GlowButton type="submit" fullWidth icon={<Wand2 className="h-4 w-4" />}>
                              Analyze Now
                            </GlowButton>
                            <GlowButton
                              type="button"
                              variant="ghost"
                              fullWidth
                              onClick={() => {
                                setInput('');
                                setResult(null);
                                setError('');
                              }}
                            >
                              Clear
                            </GlowButton>
                          </div>
                        </div>
                      </form>

                      <AnimatePresence>
                        {error && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="mt-5 flex items-center gap-2 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-red-300"
                          >
                            <AlertCircle className="h-5 w-5" />
                            <span>{error}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </GlassCard>

                  <div className="space-y-6">
                    <GlassCard glow="none" className="p-4 md:p-8 flex flex-col items-center justify-center min-h-[400px]">
                      <ParticleTextEffect />
                    </GlassCard>

                    <GlassCard className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-300">Global Pulse</p>
                      <div className="mt-5 grid gap-4 sm:grid-cols-3">
                        <MiniStat label="REAL" value={String(stats?.realCount ?? 0)} tone="green" />
                        <MiniStat label="FAKE" value={String(stats?.fakeCount ?? 0)} tone="red" />
                        <MiniStat label="Sentiment" value={stats?.mostCommonSentiment ?? 'Neutral'} tone="indigo" />
                      </div>
                    </GlassCard>
                  </div>
                </motion.div>
              ) : loading ? (
                <motion.div
                  key="loading-radar"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20"
                >
                  <div className="relative flex h-[500px] w-full max-w-2xl flex-col items-center justify-center space-y-4">
                    <div className="mx-auto w-full max-w-lg mb-8 relative z-50">
                      <div className="flex w-full items-center justify-between px-10">
                        <IconContainer delay={0.2} text="NLP Scaling" icon={<Brain className="h-8 w-8 text-indigo-400" />} />
                        <IconContainer delay={0.4} text="Deep Search" icon={<Globe className="h-8 w-8 text-cyan-400" />} />
                      </div>
                    </div>
                    
                    <Radar className="absolute top-1/2 -translate-y-1/2" />
                    
                    <div className="mx-auto w-full max-w-sm mt-8 relative z-50">
                      <div className="flex w-full items-center justify-between px-4">
                        <IconContainer delay={0.5} text="Fact Matrix" icon={<ShieldCheck className="h-8 w-8 text-emerald-400" />} />
                        <IconContainer delay={0.8} text="Pattern Sync" icon={<AlertCircle className="h-8 w-8 text-red-500" />} />
                      </div>
                    </div>

                    <div className="mt-12 text-center relative z-50">
                      <h3 className="text-2xl font-bold text-white mb-2">Quantizing Veracity</h3>
                      <p className="text-slate-400 animate-pulse">Running advanced heuristics across 14 detection layers...</p>
                    </div>
                  </div>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="verdict-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                >
                  <ResultScreen 
                    result={result} 
                    onReset={() => {
                      setResult(null);
                      setInput('');
                    }} 
                    onVote={handleVote}
                    userVote={userVote}
                    openFactCheck={openFactCheck}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Auth Gate Overlay */}
          <AnimatePresence>
            {showAuthGate && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md px-4"
              >
                <div className="w-full max-w-lg">
                  <AuthGate 
                    onClose={() => setShowAuthGate(false)}
                    title="Authenticate Post"
                    description="Personal news analysis and history tracking are reserved for intelligence members. Please sign in to verify this news."
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollExpandMedia>
    </div>
  );
};

const MetricPill = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
    <span className="text-slate-500">{label}</span>
    <span className="ml-2 font-semibold text-white">{value}</span>
  </div>
);

const MiniStat = ({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'indigo' | 'green' | 'red';
}) => {
  const toneMap = {
    indigo: 'border-indigo-400/20 bg-indigo-500/10 text-indigo-200',
    green: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200',
    red: 'border-red-400/20 bg-red-500/10 text-red-200',
  };

  return (
    <div className={`rounded-3xl border p-4 ${toneMap[tone]}`}>
      <p className="text-xs uppercase tracking-[0.26em] text-slate-400">{label}</p>
      <p className="mt-3 text-xl font-semibold text-white">{value}</p>
    </div>
  );
};


export default Analyze;

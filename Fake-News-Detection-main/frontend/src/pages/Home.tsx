import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, CheckCircle2, ChevronRight, Database, Globe, LineChart, Network, Newspaper, Radar, ShieldCheck, Sparkles, TrendingUp, Zap } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import SectionHeading from '../components/ui/SectionHeading';
import NeuralCoreHero from '../components/ui/quantum-grid-hero';
import { SpinningLogos } from '../components/ui/spinning-logos';

const Home = () => (
  <div className="mx-auto max-w-7xl space-y-20 pb-10">
    {/* HERO SECTION */}
    <NeuralCoreHero className="rounded-[36px] border border-white/10 px-6 py-14 md:px-10 md:py-20 shadow-2xl shadow-indigo-500/10">
      <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-200">
            <Sparkles className="h-4 w-4" />
            Premium AI credibility intelligence
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl"
          >
            AI-Powered Fake News Detection System
          </motion.h1>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/analyze">
              <GlowButton icon={<ShieldCheck className="h-4 w-4" />}>Start Analysis</GlowButton>
            </Link>
            <Link to="/live">
              <GlowButton variant="ghost">Live Dashboard</GlowButton>
            </Link>
          </div>

          {/* Replaced heavy text with visual nodes */}
          <div className="mt-12 flex items-center justify-between max-w-lg">
             <VisualNode icon={<Database className="h-5 w-5" />} label="Data Source" />
             <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}><ArrowRight className="h-5 w-5 text-indigo-400/50" /></motion.div>
             <VisualNode icon={<BrainCircuit className="h-5 w-5 text-indigo-300" />} label="AI Engine" glow="indigo" />
             <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}><ArrowRight className="h-5 w-5 text-emerald-400/50" /></motion.div>
             <VisualNode icon={<CheckCircle2 className="h-5 w-5 text-emerald-300" />} label="Verdict" glow="green" />
          </div>
        </div>

        <GlassCard glow="indigo" className="relative overflow-hidden p-6 md:p-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 20, ease: 'linear' }}
            className="absolute -right-20 -top-20 h-48 w-48 rounded-full border border-indigo-400/20"
          />
          <div className="relative space-y-5">
            <div className="flex justify-between items-center">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-indigo-300">Live Scanning</p>
              <Radar className="h-5 w-5 text-indigo-400 animate-spin-slow" />
            </div>
            
            <div className="grid gap-4">
              <PreviewLine tone="indigo" width="78%" />
              <PreviewLine tone="green" width="64%" />
              <PreviewLine tone="red" width="86%" />
            </div>
            <div className="rounded-[28px] border border-white/10 bg-black/75 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 flex border rounded-full border-emerald-500/30 items-center justify-center bg-emerald-500/10 text-emerald-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">Status</p>
                    <p className="mt-1 font-semibold text-white">System Active</p>
                  </div>
                </div>
                <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
                  94% Conf.
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </NeuralCoreHero>

    {/* VISUAL ARCHITECTURE SECTION (Replaces features text array) */}
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Architecture"
        title="Visual Intelligence Flow"
      />

      <div className="grid gap-6 md:grid-cols-4">
        {/* Step 1 */}
        <GlassCard glow="none" className="relative p-6 flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-2xl border flex items-center justify-center bg-black border-white/10 text-slate-300">
            <Globe className="h-6 w-6" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">Step 1</p>
          <h3 className="mt-2 font-semibold text-white">Ingestion</h3>
          <ChevronRight className="absolute -right-3 top-1/2 -translate-y-1/2 hidden md:block text-slate-700 h-6 w-6" />
        </GlassCard>

        {/* Step 2 */}
        <GlassCard glow="none" className="relative p-6 flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-2xl border flex items-center justify-center bg-indigo-500/10 border-indigo-500/20 text-indigo-400">
            <Network className="h-6 w-6" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">Step 2</p>
          <h3 className="mt-2 font-semibold text-white">Processing</h3>
           <ChevronRight className="absolute -right-3 top-1/2 -translate-y-1/2 hidden md:block text-slate-700 h-6 w-6" />
        </GlassCard>

        {/* Step 3 */}
        <GlassCard glow="none" className="relative p-6 flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-2xl border flex items-center justify-center bg-violet-500/10 border-violet-500/20 text-violet-400">
            <BrainCircuit className="h-6 w-6" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">Step 3</p>
          <h3 className="mt-2 font-semibold text-white">Inference</h3>
           <ChevronRight className="absolute -right-3 top-1/2 -translate-y-1/2 hidden md:block text-slate-700 h-6 w-6" />
        </GlassCard>

        {/* Step 4 */}
        <GlassCard glow="green" className="p-6 flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-2xl border flex items-center justify-center bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">Step 4</p>
          <h3 className="mt-2 font-semibold text-white">Verdict</h3>
        </GlassCard>
      </div>
    </section>

    {/* VISUAL DASHBOARD PREVIEW (Replaces "Recruiter Impact" heavy text) */}
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <GlassCard glow="green" className="p-8 flex flex-col justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.32em] text-emerald-300">
            <Zap className="h-4 w-4" /> Production Ready
          </p>
          <h3 className="mt-6 text-4xl font-semibold text-white leading-tight">Optimized for Impact</h3>
        </div>
        
        {/* Visual blocks replacing long text paragraph */}
        <div className="mt-8 space-y-4">
           <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
             <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400"><TrendingUp className="h-5 w-5"/></div>
             <div>
               <p className="text-white font-medium">Responsive Layouts</p>
             </div>
           </div>
           <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
             <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400"><LineChart className="h-5 w-5"/></div>
             <div>
               <p className="text-white font-medium">Animated Transitions</p>
             </div>
           </div>
        </div>
      </GlassCard>

      <GlassCard glow="indigo" className="p-8 flex items-center justify-center relative overflow-hidden">
        {/* A mock visual of the dashboard UI elements */}
        <div className="absolute inset-0 opacity-20" />
        
        <div className="grid gap-4 w-full sm:grid-cols-2">
          <MetricCard value="Landing" icon={<Globe className="h-6 w-6" />} color="blue" />
          <MetricCard value="Analysis" icon={<BrainCircuit className="h-6 w-6" />} color="indigo" />
          <MetricCard value="Live Feed" icon={<Newspaper className="h-6 w-6" />} color="violet" />
          <MetricCard value="History Base" icon={<Database className="h-6 w-6" />} color="emerald" />
        </div>
      </GlassCard>
    </section>
    {/* SOURCE INGESTION SECTION */}
    <section>
      <GlassCard glow="none" className="overflow-hidden border-0 pb-10 shadow-none">
        <SpinningLogos />
      </GlassCard>
    </section>
  </div>
);

const VisualNode = ({ icon, label, glow = 'none' }: { icon: ReactNode, label: string, glow?: 'none'|'indigo'|'green' }) => {
  const bgStyles = {
    none: 'bg-white/5 border-white/10 text-slate-400',
    indigo: 'bg-indigo-500/10 border-indigo-400/20 text-indigo-200 shadow-[0_0_15px_rgba(99,102,241,0.15)]',
    green: 'bg-emerald-500/10 border-emerald-400/20 text-emerald-200 shadow-[0_0_15px_rgba(34,197,94,0.15)]'
  }
  return (
    <div className="flex flex-col gap-2 items-center">
      <div className={`p-4 rounded-2xl border ${bgStyles[glow]}`}>
        {icon}
      </div>
      <span className="text-xs uppercase tracking-widest font-semibold text-slate-500">{label}</span>
    </div>
  )
}

const PreviewLine = ({ tone, width }: { tone: 'indigo' | 'green' | 'red'; width: string }) => {
  const barTones = {
    indigo: 'from-indigo-500/70 to-violet-400/30',
    green: 'from-emerald-500/70 to-lime-400/30',
    red: 'from-red-500/70 to-rose-400/30',
  };

  return (
    <div className="h-2 rounded-full bg-black overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className={`h-full rounded-full bg-gradient-to-r ${barTones[tone]}`}
      />
    </div>
  );
};

const MetricCard = ({ value, icon, color }: { value: string; icon: ReactNode, color: 'indigo'|'emerald'|'blue'|'violet' }) => {
  const colorMap = {
     indigo: 'bg-indigo-500/10 text-indigo-400',
     emerald: 'bg-emerald-500/10 text-emerald-400',
     blue: 'bg-blue-500/10 text-blue-400',
     violet: 'bg-violet-500/10 text-violet-400',
  }
  return (
  <div className="rounded-[24px] border border-white/5 bg-black/50 p-6 flex flex-col items-center justify-center gap-4 text-center backdrop-blur-sm transition hover:bg-black/80">
    <div className={`inline-flex rounded-2xl p-4 ${colorMap[color]}`}>{icon}</div>
    <p className="text-sm font-medium tracking-wide text-white uppercase">{value}</p>
  </div>
)};

export default Home;

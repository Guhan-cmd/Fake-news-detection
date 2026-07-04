import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock3, Search, ShieldAlert, ShieldCheck, BarChart2, Trash2 } from 'lucide-react';
import { fetchHistory, deleteHistoryEntry } from '../api/newsApi';
import type { NewsHistory } from '../types';
import GlassCard from '../components/ui/GlassCard';
import SectionHeading from '../components/ui/SectionHeading';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const History = () => {
  const [history, setHistory] = useState<NewsHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'fake' | 'real'>('all');

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await fetchHistory();
        setHistory(data);
      } catch {
        console.error('Failed to load history.');
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  const filteredHistory = history.filter(
    (item) =>
      (filter === 'all' || item.prediction.toLowerCase() === filter) &&
      (item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.prediction.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sentimentLabel.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this analysis report? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteHistoryEntry(id);
      setHistory(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error('Failed to delete history item:', err);
      alert('Failed to delete the record. Please try again.');
    }
  };

  const summary = {
    all: history.length,
    fake: history.filter((item) => item.prediction.toLowerCase() === 'fake').length,
    real: history.filter((item) => item.prediction.toLowerCase() === 'real').length,
  };

  const chartData = [
    { name: 'Real', value: summary.real, color: '#10b981' },
    { name: 'Fake', value: summary.fake, color: '#f43f5e' },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="History Dashboard"
        title="Audit every analysis with a premium dashboard view"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
           <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-300 mb-6 flex items-center gap-2">
             <BarChart2 className="h-4 w-4" /> Authenticity Distribution
           </p>
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={chartData}>
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                 <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                 <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                 />
                 <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                   {chartData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                   ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
        </GlassCard>

        <div className="space-y-4">
           <StatCard label="Total Analyzed" value={String(summary.all)} color="indigo" />
           <StatCard label="True Reports" value={String(summary.real)} color="emerald" />
           <StatCard label="Fake Content" value={String(summary.fake)} color="rose" />
        </div>
      </div>

      <GlassCard className="p-5 md:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by snippet, result, or sentiment..."
              className="w-full rounded-2xl border border-white/10 bg-black/70 py-3 pl-12 pr-4 text-slate-100 outline-none transition focus:border-indigo-400/40 focus:ring-2 focus:ring-indigo-400/20"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {[
              { key: 'all', label: `All (${summary.all})` },
              { key: 'fake', label: `Fake (${summary.fake})` },
              { key: 'real', label: `Real (${summary.real})` },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key as 'all' | 'fake' | 'real')}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  filter === item.key
                    ? 'border-indigo-400/30 bg-indigo-500/15 text-indigo-200'
                    : 'border-white/10 bg-white/5 text-slate-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {loading ? (
        <div className="grid gap-4">
          {[1, 2, 3].map((item) => (
            <GlassCard key={item} className="h-28 animate-pulse">
              <div />
            </GlassCard>
          ))}
        </div>
      ) : filteredHistory.length > 0 ? (
        <div className="grid gap-4">
          {filteredHistory.map((item, index) => {
            const isFake = item.prediction.toLowerCase() === 'fake';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <GlassCard className="p-5 md:p-6">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                    <div
                      className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-sm font-semibold ${
                        isFake ? 'border-red-400/20 bg-red-500/10 text-red-300' : 'border-emerald-400/20 bg-emerald-500/10 text-emerald-300'
                      }`}
                    >
                      {isFake ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                      {item.prediction}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-base leading-7 text-slate-200">{item.content}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-indigo-300" />
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock3 className="h-4 w-4 text-indigo-300" />
                          {new Date(item.createdAt).toLocaleTimeString()}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
                          Confidence {(item.confidence * 100).toFixed(0)}%
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
                          Sentiment {item.sentimentLabel}
                        </span>
                        {item.category && (
                          <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-indigo-200">
                            Risk {item.category}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex w-full items-center gap-4 lg:w-auto">
                      <div className="h-2 flex-1 rounded-full bg-white/8 lg:w-40">
                        <div
                          className={`h-full rounded-full ${isFake ? 'bg-red-400' : 'bg-emerald-400'}`}
                          style={{ width: `${item.confidence * 100}%` }}
                        />
                      </div>
                      
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-white/5 text-slate-400 transition hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-400"
                        title="Delete record"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <GlassCard className="p-12 text-center">
          <h3 className="text-2xl font-semibold text-white">No history records found</h3>
          <p className="mt-3 text-slate-400">Try changing your filter or run a fresh analysis to populate the dashboard.</p>
        </GlassCard>
      )}
    </div>
  );
};

const StatCard = ({ label, value, color }: { label: string; value: string, color: 'indigo' | 'emerald' | 'rose' }) => {
  const colorMap = {
    indigo: 'border-indigo-400/20 bg-indigo-500/10 text-indigo-300',
    emerald: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-300',
    rose: 'border-rose-400/20 bg-rose-500/10 text-rose-300',
  };
  return (
    <GlassCard className={`p-6 border ${colorMap[color]}`}>
      <p className="text-xs font-bold uppercase tracking-widest opacity-70">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </GlassCard>
  );
};

export default History;

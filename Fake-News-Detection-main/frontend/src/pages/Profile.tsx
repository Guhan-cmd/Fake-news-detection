import { motion } from 'framer-motion';
import { User, Mail, Shield, Zap, Activity, Clock, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/ui/GlassCard';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <GlassCard className="p-10 text-center">
          <h2 className="text-2xl font-bold text-white">Please sign in to view your profile.</h2>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-10">
      <div className="flex flex-col gap-8 md:flex-row">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-1/3"
        >
          <GlassCard glow="indigo" className="p-8 text-center">
            <div className="relative mx-auto mb-6 h-32 w-32">
              <div className="absolute inset-0 animate-pulse rounded-full bg-indigo-500/20 blur-xl" />
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="relative h-full w-full rounded-full border-2 border-indigo-400/30 object-cover shadow-2xl"
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                  <User size={48} />
                </div>
              )}
              <div className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/80 text-emerald-400 backdrop-blur-md">
                <Shield size={16} />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-white">{user.name}</h2>
            <p className="mt-1 text-sm text-indigo-300/70">Verified Intelligence Analyst</p>
            
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-3 text-left">
                <Mail size={16} className="text-white/40" />
                <span className="text-xs text-white/60 truncate">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-3 text-left">
                <Zap size={16} className="text-white/40" />
                <span className="text-xs text-white/60">Subscription: Premium Tier</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Dashboard Stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 space-y-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StatCard icon={<Activity className="text-indigo-400" />} label="Total Scans" value="1,284" />
            <StatCard icon={<Award className="text-emerald-400" />} label="Accuracy Level" value="98.2%" />
            <StatCard icon={<Clock className="text-violet-400" />} label="Platform Time" value="42h 15m" />
            <StatCard icon={<Shield className="text-blue-400" />} label="Verified Truths" value="842" />
          </div>

          <GlassCard className="p-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Recent Activity</h3>
              <button className="text-xs font-semibold uppercase tracking-widest text-indigo-400 hover:text-indigo-300">View All</button>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Global Tech News Analysis', status: 'Fake', time: '2 hours ago', color: 'text-red-400' },
                { title: 'Market Trends Report 2026', status: 'Real', time: '5 hours ago', color: 'text-emerald-400' },
                { title: 'AI Ethics Whitepaper Scan', status: 'Real', time: '1 day ago', color: 'text-emerald-400' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <div className="flex items-center gap-4">
                    <div className="h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                    <div>
                      <p className="text-sm font-medium text-white">{item.title}</p>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest">{item.time}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <GlassCard glow="none" className="flex items-center gap-4 p-5 transition-transform hover:scale-[1.02]">
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
      {icon}
    </div>
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-white/30">{label}</p>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  </GlassCard>
);

export default Profile;

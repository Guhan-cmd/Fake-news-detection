import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Lock, ShieldCheck, UserPlus } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import GlowButton from './ui/GlowButton';

interface AuthGateProps {
  title?: string;
  description?: string;
  onClose?: () => void;
}

const AuthGate = ({
  title = "Authentication Required",
  description = "Please sign in to unlock advanced AI news analysis and see detailed credibility reports.",
  onClose
}: AuthGateProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative z-20"
    >
      <GlassCard glow="indigo" className="p-8 md:p-12 text-center overflow-hidden">
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-white/5 text-white/40 hover:text-white transition-colors z-50"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
           <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-24 -left-24 w-64 h-64 rounded-full border border-dashed border-indigo-400"
           />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center max-w-md mx-auto">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/5 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
            <Lock className="h-10 w-10 text-white/50" strokeWidth={1.5} />
          </div>

          <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
            {title}
          </h2>
          
          <p className="text-slate-400 text-sm leading-relaxed mb-10">
            {description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <GlowButton 
              fullWidth 
              onClick={() => navigate('/login')}
              icon={<ShieldCheck className="h-4 w-4" />}
            >
              Sign In
            </GlowButton>
            
            <GlowButton 
              fullWidth 
              variant="ghost" 
              onClick={() => navigate('/register')}
              icon={<UserPlus className="h-4 w-4" />}
            >
              Create Account
            </GlowButton>
          </div>

          <p className="mt-8 text-[11px] font-bold tracking-[0.3em] uppercase text-white/20">
            AI Trust Intelligence Platform
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default AuthGate;

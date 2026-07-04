import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  'Real-time misinformation scanning',
  '94.7% model accuracy',
  '6,000+ training articles',
  'Sentiment & risk analysis',
  'Live global news feed',
  'Full analysis history',
];

const particles = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 12 + 8,
  delay: Math.random() * 4,
}));

function LeftPanel() {
  return (
    <div className="hidden lg:flex flex-col justify-between relative overflow-hidden bg-[#060606] border-r border-white/5 p-12 min-h-screen w-full">
      {/* Grid */}
      <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:40px_40px]" />

      {/* Floating particles */}
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/20"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Scanning line */}
      <motion.div
        animate={{ top: ['-2%', '102%'] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent z-10 pointer-events-none"
        style={{ top: '-2%' }}
      />

      {/* Logo */}
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <ShieldCheck className="h-5 w-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Fake News Detection Using AI</span>
        </div>
      </div>

      {/* Central CTA */}
      <div className="relative z-10 space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-white/30 mb-4">
            Join the platform
          </p>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Stop Misinformation<br />
            <span className="text-white/40">Before It Spreads.</span>
          </h2>
          <p className="text-sm text-white/35 leading-relaxed max-w-sm">
            Create your account to access AI-powered news analysis, live feeds, and full detection history.
          </p>
        </div>

        {/* Feature list */}
        <ul className="space-y-3">
          {features.map((f, i) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="flex items-center gap-3 text-sm text-white/50"
            >
              <CheckCircle2 className="h-4 w-4 text-white/30 flex-shrink-0" strokeWidth={1.5} />
              {f}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Bottom badge */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-xs text-white/30 tracking-widest uppercase">
          <div className="h-1.5 w-1.5 rounded-full bg-white/50 animate-pulse" />
          AI Engine Active
        </div>
      </div>
    </div>
  );
}

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    navigate('/');
  };

  const fields = [
    { id: 'name',     label: 'Full Name',       type: 'text',     value: name,     setter: setName,     placeholder: 'John Doe' },
    { id: 'email',    label: 'Email Address',    type: 'email',    value: email,    setter: setEmail,    placeholder: 'you@example.com' },
    { id: 'password', label: 'Password',         type: showPassword ? 'text' : 'password', value: password, setter: setPassword, placeholder: '••••••••••' },
    { id: 'confirm',  label: 'Confirm Password', type: 'password', value: confirm,  setter: setConfirm,  placeholder: '••••••••••' },
  ];

  return (
    <div className="flex min-h-screen bg-black">
      <div className="w-full lg:w-1/2">
        <LeftPanel />
      </div>

      {/* Right: Form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-16 relative overflow-hidden bg-black">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/[0.02] blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/[0.025] blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="flex lg:hidden flex-col items-center mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 mb-3">
              <ShieldCheck className="h-6 w-6 text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-xl font-bold text-white">Fake News Detection Using AI</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Create account
            </h2>
            <p className="text-sm text-white/40">Access your AI truth intelligence dashboard</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {fields.map((field, i) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
              >
                <label className={`block text-[11px] font-semibold uppercase tracking-[0.24em] mb-2 transition-colors duration-200 ${focusedField === field.id ? 'text-white' : 'text-white/40'}`}>
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    type={field.type}
                    value={field.value}
                    onChange={e => field.setter(e.target.value)}
                    onFocus={() => setFocusedField(field.id)}
                    onBlur={() => setFocusedField(null)}
                    placeholder={field.placeholder}
                    className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3.5 pr-12 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-300 focus:border-white/35 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
                    required
                  />
                  {field.id === 'password' && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-red-400 tracking-wide px-1"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-white text-black font-semibold text-sm tracking-wide py-4 mt-2 transition-all duration-300 hover:bg-black hover:text-white border border-white shadow-[0_4px_20px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.2)]"
            >
              Create Account
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-xs text-white/20 tracking-widest uppercase">or</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>

          <p className="text-center text-xs text-white/30">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-white/65 hover:text-white font-semibold transition-colors"
            >
              Sign In →
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

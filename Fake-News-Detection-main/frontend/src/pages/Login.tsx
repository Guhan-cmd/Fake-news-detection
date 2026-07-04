import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, ArrowRight, Brain, Globe, Zap, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Articles Analyzed', value: '2.4M+', icon: Brain },
  { label: 'Detection Accuracy', value: '94.7%', icon: Zap },
  { label: 'Global Sources', value: '180+', icon: Globe },
  { label: 'Trust Score Avg', value: '91.2%', icon: TrendingUp },
];

const words = ['MISINFORMATION', 'FAKE NEWS', 'PROPAGANDA', 'DECEPTION', 'FABRICATIONS'];

function LeftPanel() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIndex(i => (i + 1) % words.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="hidden lg:flex flex-col justify-between relative overflow-hidden bg-[#060606] border-r border-white/5 p-12 min-h-screen w-full">
      {/* background grid */}
      <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:40px_40px]" />

      {/* ambient circles */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

      {/* Scanning line */}
      <motion.div
        animate={{ top: ['-2%', '102%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-10 pointer-events-none"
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

      {/* Central visual */}
      <div className="relative z-10 flex flex-col items-center text-center py-10">
        {/* Orbiting ring */}
        <div className="relative flex items-center justify-center mb-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute w-48 h-48 rounded-full border border-dashed border-white/10"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="absolute w-32 h-32 rounded-full border border-white/[0.07]"
          />

          {/* Center node */}
          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-sm shadow-[0_0_40px_rgba(255,255,255,0.07)]">
            <ShieldCheck className="h-9 w-9 text-white" strokeWidth={1.2} />
          </div>

          {/* Orbit dots */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-48 h-48"
              style={{ transformOrigin: 'center' }}
            >
              <div
                className="absolute w-2 h-2 rounded-full bg-white/30"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${deg}deg) translateX(96px) translateY(-50%)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Animated cycling text */}
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/30 mb-3">
          Detecting
        </p>
        <div className="h-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={wordIndex}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-2xl font-bold text-white tracking-wide"
            >
              {words[wordIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="mt-4 max-w-xs text-sm text-white/30 leading-relaxed">
          Our AI engine scans millions of articles daily across 180+ global sources to surface the truth.
        </p>
      </div>

      {/* Stats grid */}
      <div className="relative z-10 grid grid-cols-2 gap-3">
        {stats.map(({ label, value, icon: Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 backdrop-blur-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className="h-4 w-4 text-white/40" strokeWidth={1.5} />
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/30">{label}</span>
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [view, setView] = useState<'login' | 'forgot'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1500);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setResetSent(true);
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-black">
      <div className="w-full lg:w-1/2">
        <LeftPanel />
      </div>

      {/* Right: Form Panel */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-16 relative overflow-hidden bg-black">
        {/* bg effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-indigo-500/[0.04] blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/[0.025] blur-3xl" />
        </div>

        <motion.div
          key={view}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="flex lg:hidden flex-col items-center mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 mb-3">
              <ShieldCheck className="h-6 w-6 text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-xl font-bold text-white">Fake News Detection Using AI</h1>
          </div>

          <AnimatePresence mode="wait">
            {view === 'login' ? (
              <motion.div
                key="login-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    Welcome back
                  </h2>
                  <p className="text-sm text-white/40">Sign in to your intelligence dashboard</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                  {/* Email */}
                  <div>
                    <label className={`block text-[11px] font-semibold uppercase tracking-[0.24em] mb-3 transition-colors duration-200 ${focusedField === 'email' ? 'text-white' : 'text-white/40'}`}>
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="you@example.com"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-300 focus:border-white/35 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className={`block text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-200 ${focusedField === 'password' ? 'text-white' : 'text-white/40'}`}>
                        Password
                      </label>
                      <button 
                        type="button" 
                        onClick={() => { setView('forgot'); setResetSent(false); }}
                        className="text-[11px] text-white/30 hover:text-white/60 transition-colors tracking-wide hover:underline cursor-pointer"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="••••••••••"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3.5 pr-12 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-300 focus:border-white/35 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={rememberMe}
                      onClick={() => setRememberMe(!rememberMe)}
                      className={`flex h-5 w-5 items-center justify-center rounded border transition-colors ${rememberMe ? 'bg-indigo-500 border-indigo-500 text-white' : 'bg-transparent border-white/20 text-transparent hover:border-white/40'}`}
                    >
                      <svg viewBox="0 0 14 14" fill="none" className="h-3 w-3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="2.5 7.5 5.5 10.5 11.5 3.5" />
                      </svg>
                    </button>
                    <span 
                      className="text-[13px] text-white/50 cursor-pointer select-none hover:text-white/80 transition-colors" 
                      onClick={() => setRememberMe(!rememberMe)}
                    >
                      Keep me signed in
                    </span>
                  </div>

                  {/* Login Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-white text-black font-semibold text-sm tracking-wide py-4 transition-all duration-300 hover:bg-white/90 disabled:opacity-70 disabled:cursor-wait shadow-[0_4px_20px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.2)]"
                  >
                    {isLoading ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="my-7 flex items-center gap-4">
                  <div className="flex-1 h-px bg-white/8" />
                  <span className="text-xs text-white/20 tracking-widest uppercase">or</span>
                  <div className="flex-1 h-px bg-white/8" />
                </div>

                {/* Google Button */}
                <motion.button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 rounded-2xl bg-white/5 border border-white/10 text-white font-medium text-sm py-3.5 transition-all duration-300 hover:bg-white/10 mb-7 disabled:opacity-70 disabled:cursor-wait"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M12.0003 10.55V14.1H18.7003C18.4103 15.24 17.1303 17.65 12.0003 17.65C8.88026 17.65 6.33026 15.08 6.33026 11.95C6.33026 8.82 8.88026 6.25 12.0003 6.25C13.7603 6.25 14.9403 7.02 15.6203 7.68L18.1503 5.16C16.5503 3.65 14.4703 2.75 12.0003 2.75C6.91026 2.75 2.75024 6.88 2.75024 11.95C2.75024 17.02 6.91026 21.15 12.0003 21.15C17.3403 21.15 20.8903 17.38 20.8903 12.23C20.8903 11.53 20.8303 11.02 20.7303 10.55H12.0003Z"
                      fill="currentColor"
                    />
                  </svg>
                  Continue with Google
                </motion.button>

                {/* Create account */}
                <p className="text-center text-xs text-white/30">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/register')}
                    className="text-white/65 hover:text-white font-semibold transition-colors"
                  >
                    Create Account →
                  </button>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="forgot-form"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6 flex items-center">
                  <button onClick={() => setView('login')} className="flex items-center justify-center p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-colors mr-3 -ml-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                  </button>
                  <h2 className="text-2xl font-bold text-white tracking-tight">Recovery</h2>
                </div>
                
                {resetSent ? (
                  <div className="text-center bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">Check your inbox</h3>
                    <p className="text-white/50 text-sm mb-6">We've sent password reset instructions to <span className="text-white font-medium">{email}</span></p>
                    <button 
                      onClick={() => setView('login')}
                      className="text-sm font-medium text-emerald-400 hover:text-emerald-300 pointer transition-colors"
                    >
                      Return to Login
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleForgotSubmit} className="space-y-6">
                    <p className="text-sm text-white/40 mb-2 leading-relaxed">Enter the email associated with your account and we'll send a link to reset your password.</p>
                    <div>
                      <label className={`block text-[11px] font-semibold uppercase tracking-[0.24em] mb-3 transition-colors duration-200 ${focusedField === 'email' ? 'text-white' : 'text-white/40'}`}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="you@example.com"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm placeholder:text-white/20 outline-none transition-all duration-300 focus:border-white/35 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.05)]"
                        required
                      />
                    </div>
                    <motion.button
                      type="submit"
                      disabled={isLoading || !email}
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-500 text-white font-semibold text-sm tracking-wide py-4 transition-all duration-300 hover:bg-indigo-400 disabled:opacity-50 shadow-[0_4px_20px_rgba(99,102,241,0.2)] hover:shadow-[0_4px_30px_rgba(99,102,241,0.4)]"
                    >
                      {isLoading ? (
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                      ) : (
                        "Send Reset Link"
                      )}
                    </motion.button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

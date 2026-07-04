/*
 * AuthPage.tsx
 * Unified Login + Signup page with sliding panel animation.
 * Replaces separate Login.tsx / Register.tsx.
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuth, type GoogleUser } from '../context/AuthContext';

/* ─── GitHub SVG icon ─────────────────────────────────────────── */
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

/* ─── types ──────────────────────────────────────────────────── */
type Mode = 'login' | 'signup' | 'forgot';
const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
const isGoogleAuthConfigured = Boolean(googleClientId?.trim());

/* ─── floating label input ──────────────────────────────────── */
function FloatingInput({
  id, label, type = 'text', value, onChange, required = true,
}: {
  id: string; label: string; type?: string; value: string;
  onChange: (v: string) => void; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const isPwd = type === 'password';
  const inputType = isPwd ? (showPwd ? 'text' : 'password') : type;
  const floated = focused || value;

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`absolute left-4 transition-all duration-200 pointer-events-none select-none z-10
          ${floated
            ? 'top-2 text-[10px] font-semibold tracking-[0.22em] uppercase text-white/50'
            : 'top-1/2 -translate-y-1/2 text-sm text-white/30'
          }`}
      >
        {label}
      </label>
      <input
        id={id}
        type={inputType}
        value={value}
        required={required}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full bg-white/[0.05] border rounded-2xl px-4 pt-6 pb-2.5 text-white text-sm outline-none transition-all duration-300 pr-12
          ${focused
            ? 'border-white/35 bg-white/[0.07] shadow-[0_0_0_3px_rgba(255,255,255,0.05)]'
            : 'border-white/10'
          }`}
      />
      {isPwd && (
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShowPwd(s => !s)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
        >
          {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}

function GoogleSignInButton({
  disabled,
  loading,
  setLoading,
  setError,
}: {
  disabled: boolean;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  setError: (message: string) => void;
}) {
  const navigate = useNavigate();
  const { login } = useAuth();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const profile = await res.json() as GoogleUser;
        login(profile);
        navigate('/');
      } catch {
        setError('Google sign-in failed. Please try again.');
        setLoading(false);
      }
    },
    onError: () => {
      setError('Google sign-in was cancelled or failed.');
      setLoading(false);
    },
  });

  return (
    <motion.button
      type="button"
      onClick={() => { setError(''); googleLogin(); }}
      disabled={disabled}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.07] transition-all disabled:opacity-70 disabled:cursor-wait"
    >
      {loading ? (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      ) : (
        <GoogleIcon />
      )}
      Google
    </motion.button>
  );
}

function GoogleUnavailableButton({
  disabled,
  setError,
}: {
  disabled: boolean;
  setError: (message: string) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => setError('Google login is not configured. Use username and password for this demo.')}
      disabled={disabled}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.07] transition-all disabled:opacity-70"
    >
      <GoogleIcon />
      Google
    </motion.button>
  );
}

/* ─── left decorative panel ─────────────────────────────────── */
function WelcomePanel({ mode, onToggle }: { mode: Mode; onToggle: () => void }) {
  return (
    <div className="relative flex flex-col items-center justify-center text-center px-10 overflow-hidden min-h-full">
      {/* Orbiting rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[380px] h-[380px] rounded-full border border-dashed border-white/[0.07]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[260px] h-[260px] rounded-full border border-white/[0.05]"
        />
        {/* Scan line */}
        <motion.div
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
          style={{ top: 0 }}
        />
      </div>

      {/* Shield icon */}
      <motion.div
        key={mode}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.06] shadow-[0_0_50px_rgba(255,255,255,0.06)] backdrop-blur-sm"
      >
        <ShieldCheck className="h-10 w-10 text-white" strokeWidth={1.2} />
        <div className="absolute -inset-[1px] rounded-3xl border border-white/5" />
      </motion.div>

      {/* Heading */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="relative z-10"
        >
          <p className="text-[11px] font-bold tracking-[0.36em] uppercase text-white/30 mb-3">
            {mode === 'login' ? 'Welcome Back' : mode === 'forgot' ? 'Recovery' : 'Get Started'}
          </p>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Poppins',sans-serif" }}>
            {mode === 'login' ? (
              <>Glad to<br />see you again</>
            ) : mode === 'forgot' ? (
              <>Reset your<br />password</>
            ) : (
              <>Join the<br />AI Truth Engine</>
            )}
          </h2>
          <p className="text-sm text-white/35 leading-relaxed max-w-xs mx-auto">
            {mode === 'login'
              ? 'Your AI-powered fake news dashboard is waiting for you.'
              : mode === 'forgot'
              ? 'Enter your email and we will send you a secure reset link.'
              : 'Create your account and start detecting misinformation with 94.7% accuracy.'}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onToggle}
        className="relative z-10 mt-10 rounded-full border border-white/20 bg-white/[0.06] px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/35 backdrop-blur-sm"
      >
        {mode === 'login' ? 'Create Account →' : '← Back to Login'}
      </motion.button>

      {/* Dots */}
      <div className="relative z-10 mt-8 flex gap-2">
        <div className={`h-1.5 rounded-full transition-all duration-300 ${mode === 'login' ? 'w-6 bg-white' : 'w-2 bg-white/25'}`} />
        <div className={`h-1.5 rounded-full transition-all duration-300 ${mode === 'signup' ? 'w-6 bg-white' : 'w-2 bg-white/25'}`} />
        <div className={`h-1.5 rounded-full transition-all duration-300 ${mode === 'forgot' ? 'w-6 bg-white' : 'w-2 bg-white/25'}`} />
      </div>
    </div>
  );
}

/* ─── login form ────────────────────────────────────────────── */
function LoginForm({ onSwitch, onForgot }: { onSwitch: () => void, onForgot: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) { setError('All fields are required.'); return; }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      login();
      navigate('/');
    }, 1000);
  };

  return (
    <motion.div
      key="login"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Poppins',sans-serif" }}>Sign In</h2>
        <p className="text-sm text-white/35">Access your intelligence dashboard</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FloatingInput id="login-user" label="Username" value={username} onChange={setUsername} />
        <FloatingInput id="login-pwd"  label="Password" type="password" value={password} onChange={setPassword} />

        {error && <p className="text-xs text-red-400 px-1">{error}</p>}

        <div className="flex justify-end">
          <button type="button" onClick={onForgot} className="text-xs text-white/30 hover:text-white/60 transition-colors tracking-wide">
            Forgot Password?
          </button>
        </div>

        <motion.button
          type="submit"
          disabled={isLoading || googleLoading}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-white text-black font-semibold text-sm py-4 transition-all duration-300 hover:bg-black hover:text-white border border-white shadow-[0_4px_20px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.2)] disabled:opacity-70 disabled:cursor-wait"
        >
          {isLoading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-black/20 border-t-black group-hover:border-white/20 group-hover:border-t-white" />
          ) : (
            <>
              Sign In
              <span className="transition-transform group-hover:translate-x-1 inline-block">→</span>
            </>
          )}
        </motion.button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="flex-1 h-px bg-white/8" />
        <span className="text-xs text-white/20 tracking-widest uppercase">or continue with</span>
        <div className="flex-1 h-px bg-white/8" />
      </div>

      {/* Social buttons */}
      <div className="grid grid-cols-2 gap-3">
        {isGoogleAuthConfigured ? (
          <GoogleSignInButton
            disabled={isLoading || googleLoading}
            loading={googleLoading}
            setLoading={setGoogleLoading}
            setError={setError}
          />
        ) : (
          <GoogleUnavailableButton disabled={isLoading || googleLoading} setError={setError} />
        )}

        {/* GitHub — placeholder until GitHub OAuth is configured */}
        <motion.button
          type="button"
          onClick={() => setError('GitHub login coming soon.')}
          disabled={isLoading || googleLoading}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.07] transition-all disabled:opacity-70 disabled:cursor-wait"
        >
          <GitHubIcon />
          GitHub
        </motion.button>
      </div>

      {/* Mobile toggle */}
      <p className="mt-6 text-center text-xs text-white/30 lg:hidden">
        No account?{' '}
        <button type="button" onClick={onSwitch} className="text-white/60 hover:text-white font-semibold transition-colors">
          Sign Up →
        </button>
      </p>
    </motion.div>
  );
}

/* ─── signup form ───────────────────────────────────────────── */
function SignupForm({ onSwitch }: { onSwitch: () => void }) {
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) { setError('All fields are required.'); return; }
    if (!email.includes('@')) { setError('Please enter a valid email.'); return; }
    if (password.length < 6)  { setError('Password must be at least 6 characters.'); return; }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      login();
      navigate('/');
    }, 1000);
  };

  return (
    <motion.div
      key="signup"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Poppins',sans-serif" }}>Create Account</h2>
        <p className="text-sm text-white/35">Start your AI detection journey</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FloatingInput id="su-user"  label="Username" value={username} onChange={setUsername} />
        <FloatingInput id="su-email" label="Email Address" type="email" value={email} onChange={setEmail} />
        <FloatingInput id="su-pwd"   label="Password" type="password" value={password} onChange={setPassword} />

        {error && <p className="text-xs text-red-400 px-1">{error}</p>}

        <motion.button
          type="submit"
          disabled={isLoading || googleLoading}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-white text-black font-semibold text-sm py-4 mt-2 transition-all duration-300 hover:bg-black hover:text-white border border-white shadow-[0_4px_20px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.2)] disabled:opacity-70 disabled:cursor-wait"
        >
          {isLoading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-black/20 border-t-black group-hover:border-white/20 group-hover:border-t-white" />
          ) : (
            <>
              Create Account
              <span className="transition-transform group-hover:translate-x-1 inline-block">→</span>
            </>
          )}
        </motion.button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="flex-1 h-px bg-white/8" />
        <span className="text-xs text-white/20 tracking-widest uppercase">or continue with</span>
        <div className="flex-1 h-px bg-white/8" />
      </div>

      {/* Social buttons */}
      <div className="grid grid-cols-2 gap-3">
        {isGoogleAuthConfigured ? (
          <GoogleSignInButton
            disabled={isLoading || googleLoading}
            loading={googleLoading}
            setLoading={setGoogleLoading}
            setError={setError}
          />
        ) : (
          <GoogleUnavailableButton disabled={isLoading || googleLoading} setError={setError} />
        )}

        {/* GitHub — placeholder */}
        <motion.button
          type="button"
          onClick={() => setError('GitHub login coming soon.')}
          disabled={isLoading || googleLoading}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.07] transition-all disabled:opacity-70 disabled:cursor-wait"
        >
          <GitHubIcon />
          GitHub
        </motion.button>
      </div>

      {/* Mobile toggle */}
      <p className="mt-6 text-center text-xs text-white/30 lg:hidden">
        Have an account?{' '}
        <button type="button" onClick={onSwitch} className="text-white/60 hover:text-white font-semibold transition-colors">
          ← Sign In
        </button>
      </p>
    </motion.div>
  );
}

/* ─── forgot password form ──────────────────────────────────── */
function ForgotForm({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setError('Email is required.'); return; }
    if (!email.includes('@')) { setError('Please enter a valid email.'); return; }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1000);
  };

  if (isSent) {
    return (
      <motion.div
        key="forgot-sent"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        className="w-full text-center"
      >
        <div className="mb-6">
          <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Poppins',sans-serif" }}>Check your inbox</h2>
          <p className="text-sm text-white/35 leading-relaxed">We've sent password reset instructions to <br/><span className="text-white font-medium">{email}</span></p>
        </div>
        <button type="button" onClick={onBack} className="text-emerald-400 hover:text-emerald-300 text-sm font-semibold transition-colors">
          Return to login
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      key="forgot"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Poppins',sans-serif" }}>Recovery</h2>
        <p className="text-sm text-white/35">Enter your email to receive a reset link</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FloatingInput id="forgot-email" label="Email Address" type="email" value={email} onChange={setEmail} />
        {error && <p className="text-xs text-red-400 px-1">{error}</p>}

        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-white text-black font-semibold text-sm py-4 mt-2 transition-all duration-300 hover:bg-white/90 disabled:opacity-70 disabled:cursor-wait"
        >
          {isLoading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-black/20 border-t-black" />
          ) : (
            'Send Reset Link'
          )}
        </motion.button>
      </form>

      <div className="mt-6 text-center">
        <button type="button" onClick={onBack} className="text-xs text-white/30 hover:text-white/60 transition-colors tracking-wide font-semibold">
          ← Back to login
        </button>
      </div>
    </motion.div>
  );
}

/* ─── main page ─────────────────────────────────────────────── */
export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState<Mode>(location.pathname === '/register' ? 'signup' : 'login');

  useEffect(() => {
    setMode(location.pathname === '/register' ? 'signup' : 'login');
  }, [location.pathname]);
  
  const toggle = () => {
    const newMode = mode === 'login' ? 'signup' : 'login';
    setMode(newMode);
    navigate(newMode === 'login' ? '/login' : '/register');
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">

      {/* Background ambient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-white/[0.018] blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.015] blur-3xl translate-x-1/4 translate-y-1/4" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      {/* ── Card ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl mx-4 min-h-[580px] rounded-[32px] border border-white/8 bg-white/[0.03] backdrop-blur-2xl shadow-[0_40px_120px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col lg:flex-row"
      >
        {/* Top shimmer */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {/* ── LEFT PANEL ── */}
        <motion.div
          animate={{ x: mode === 'signup' ? '100%' : '0%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="hidden lg:block absolute top-0 bottom-0 left-0 w-1/2 bg-[#0a0a0a] border-r border-white/8 z-10"
        >
          <WelcomePanel mode={mode} onToggle={toggle} />
        </motion.div>

        {/* ── RIGHT PANEL (forms) ── */}
        <motion.div 
          animate={{ x: mode === 'signup' ? '-100%' : '0%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="lg:ml-[50%] w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 min-h-[580px]"
        >

          {/* Mobile header */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 lg:hidden">
            <ShieldCheck className="h-5 w-5 text-white" strokeWidth={1.5} />
            <span className="text-sm font-bold text-white">Fake News Detection Using AI</span>
          </div>

          <div className="w-full max-w-sm mt-10 lg:mt-0">
            <AnimatePresence mode="wait">
              {mode === 'login'
                ? <LoginForm  key="login"  onSwitch={toggle} onForgot={() => setMode('forgot')} />
                : mode === 'forgot'
                ? <ForgotForm key="forgot" onBack={() => setMode('login')} />
                : <SignupForm key="signup" onSwitch={toggle} />
              }
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom shimmer */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </motion.div>

      {/* Footer */}
      <p className="absolute bottom-6 text-[11px] text-white/20 tracking-widest uppercase">
        Secured by AI Trust Intelligence
      </p>
    </div>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, History, Radio, ShieldCheck, LogOut, User } from 'lucide-react';
import GlowButton from './ui/GlowButton';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-2xl">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex min-h-18 flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between md:py-0">
          <Link to="/" className="flex items-center gap-2 group">
            <ShieldCheck className="h-8 w-8 text-indigo-300 transition-transform group-hover:scale-110" />
            <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-emerald-300 bg-clip-text text-xl font-bold text-transparent">
              Fake News Detection Using AI
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <NavLink to="/" active={isActive('/')} icon={<ShieldCheck className="h-4 w-4" />} label="Home" />
            <NavLink to="/analyze" active={isActive('/analyze')} icon={<BrainCircuit className="h-4 w-4" />} label="Analyze" />
            <NavLink to="/live" active={isActive('/live')} icon={<Radio className="h-4 w-4" />} label="Live News" />
            <NavLink to="/history" active={isActive('/history')} icon={<History className="h-4 w-4" />} label="History" />
            
            <div className="ml-2 pl-2 border-l border-white/10 flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <Link 
                    to="/profile" 
                    className="flex items-center gap-3 transition-opacity hover:opacity-80 active:scale-95 transition-transform"
                  >
                    {/* Show Google profile picture or fallback icon */}
                    {user?.picture ? (
                      <img
                        src={user.picture}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 rounded-full border border-indigo-400/30 object-cover shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                    {user?.name && (
                      <span className="hidden md:block text-xs font-semibold text-white/50 max-w-[120px] truncate hover:text-white transition-colors">
                        {user.name.split(' ')[0]}
                      </span>
                    )}
                  </Link>
                  <button 
                    onClick={logout}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-red-400 transition-colors"
                  >
                    <LogOut className="h-3 w-3" />
                    Sign Out
                  </button>
                </div>

              ) : (
                <Link to="/login" className="hidden md:block">
                  <GlowButton className="px-5 py-2 text-xs font-bold uppercase tracking-widest">
                    Sign In
                  </GlowButton>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, active, icon, label }: { to: string; active: boolean; icon: React.ReactNode; label: string }) => (
  <Link
    to={to}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
      active 
        ? 'border border-indigo-400/30 bg-indigo-500/12 text-indigo-200 shadow-[0_0_24px_rgba(99,102,241,0.18)]'
        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
    }`}
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </Link>
);

export default Navbar;

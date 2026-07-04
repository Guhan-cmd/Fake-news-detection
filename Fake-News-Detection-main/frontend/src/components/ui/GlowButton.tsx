import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

type GlowButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  icon?: ReactNode;
  variant?: 'primary' | 'ghost' | 'danger' | 'success';
  fullWidth?: boolean;
};

const variantStyles = {
  primary:
    'bg-[linear-gradient(135deg,#6366F1_0%,#7C3AED_55%,#22C55E_100%)] text-white shadow-[0_12px_30px_rgba(99,102,241,0.35)]',
  ghost: 'border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10',
  danger: 'bg-[linear-gradient(135deg,#EF4444_0%,#FB7185_100%)] text-white shadow-[0_12px_30px_rgba(239,68,68,0.28)]',
  success: 'bg-[linear-gradient(135deg,#22C55E_0%,#10B981_100%)] text-white shadow-[0_12px_30px_rgba(34,197,94,0.28)]',
};

const GlowButton = ({
  children,
  icon,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}: GlowButtonProps) => (
  <motion.button
    whileHover={{ scale: 1.02, y: -1 }}
    whileTap={{ scale: 0.98 }}
    type={props.type ?? 'button'}
    disabled={props.disabled}
    onClick={props.onClick}
    onMouseEnter={props.onMouseEnter}
    onMouseLeave={props.onMouseLeave}
    className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
  >
    {icon}
    <span>{children}</span>
  </motion.button>
);

export default GlowButton;

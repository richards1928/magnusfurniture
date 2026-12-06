import { useRef, type ReactNode, type CSSProperties } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';

export interface MagneticButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  variant?: 'gold' | 'outline' | 'obsidian' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  strength?: number;
  cursorLabel?: string;
  className?: string;
  style?: CSSProperties;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}

const variantStyles: Record<
  NonNullable<MagneticButtonProps['variant']>,
  CSSProperties
> = {
  gold: {
    background: 'linear-gradient(135deg, #D8B863 0%, #B8923A 100%)',
    color: '#090807',
    border: '1px solid rgba(232, 213, 163, 0.5)',
    boxShadow: '0 10px 34px rgba(201, 168, 76, 0.24)',
    fontWeight: 700,
  },
  outline: {
    background: 'rgba(244, 239, 230, 0.03)',
    color: '#F4EFE6',
    border: '1px solid rgba(244, 239, 230, 0.24)',
    backdropFilter: 'blur(12px)',
    fontWeight: 500,
  },
  obsidian: {
    background: '#11100E',
    color: '#F4EFE6',
    border: '1px solid rgba(201, 168, 76, 0.35)',
    fontWeight: 600,
  },
  ghost: {
    background: 'transparent',
    color: '#E8D5A3',
    border: '1px solid transparent',
    fontWeight: 600,
  },
};

const sizeStyles: Record<
  NonNullable<MagneticButtonProps['size']>,
  CSSProperties
> = {
  sm: { padding: '10px 20px', fontSize: '0.75rem', letterSpacing: '0.12em' },
  md: { padding: '14px 30px', fontSize: '0.8rem', letterSpacing: '0.13em' },
  lg: { padding: '17px 38px', fontSize: '0.82rem', letterSpacing: '0.15em' },
};

export function MagneticButton({
  children,
  to,
  href,
  target,
  rel,
  onClick,
  variant = 'gold',
  size = 'md',
  strength = 0.22,
  cursorLabel,
  className = '',
  style,
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { hasFinePointer, prefersReducedMotion } = useDeviceCapability();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const enableMagnet = hasFinePointer && !prefersReducedMotion && !disabled;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 'var(--radius-sm)',
    fontFamily: 'var(--font-heading)',
    textTransform: 'uppercase',
    textDecoration: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    whiteSpace: 'nowrap',
    transition: 'border-color 0.28s ease, box-shadow 0.28s ease, background 0.28s ease, color 0.28s ease',
    opacity: disabled ? 0.5 : 1,
    ...variantStyles[variant],
    ...sizeStyles[size],
    ...style,
  };

  const innerClass = `btn-sheen ${className}`.trim();

  let element: ReactNode;
  if (to) {
    element = (
      <Link
        to={to}
        className={innerClass}
        style={sharedStyle}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  } else if (href) {
    element = (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={innerClass}
        style={sharedStyle}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        onClick={onClick}
      >
        {children}
      </a>
    );
  } else {
    element = (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={innerClass}
        style={sharedStyle}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
      >
        {children}
      </button>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'inline-block',
        x: springX,
        y: springY,
      }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.97 }}
    >
      {element}
    </motion.div>
  );
}

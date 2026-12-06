import type { ReactNode, CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 32,
  duration = 0.78,
  style,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div style={style} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EASE_ARCHITECTURAL }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked architectural typography reveal (slides up cleanly out of overflow clip).
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.88,
  style,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  style?: CSSProperties;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div style={style}>{children}</div>;
  }

  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <motion.div
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration, delay, ease: EASE_ARCHITECTURAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Architectural curtain image reveal using clip-path.
 */
export function ImageCurtainReveal({
  children,
  delay = 0,
  style,
  className,
}: {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div style={style} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0, scale: 1.04 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.95, delay, ease: EASE_ARCHITECTURAL }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

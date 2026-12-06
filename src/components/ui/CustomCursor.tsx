import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';

/**
 * Precision Architectural Custom Cursor
 * Active only on fine-pointer desktop devices when reduced-motion is not enabled.
 * Responds smoothly to interactive elements and `data-cursor="LABEL"` attributes.
 */
export function CustomCursor() {
  const { hasFinePointer, prefersReducedMotion, isTouch } = useDeviceCapability();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  const enabled = hasFinePointer && !prefersReducedMotion && !isTouch;

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor') || '');
        setIsInteractive(true);
        return;
      }

      const clickable = target.closest(
        'a, button, [role="button"], input, select, textarea'
      );
      setLabel('');
      setIsInteractive(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(label);
  const isLongLabel = label.length > 8;
  const ringSize = hasLabel ? (isLongLabel ? 98 : 84) : isInteractive ? 44 : 28;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 'var(--z-cursor)' as unknown as number,
      }}
    >
      {/* Outer Concentric Architectural Halo (visible on labeled interactive stages) */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize + 14,
          height: ringSize + 14,
          borderRadius: '50%',
          border: '1px dashed rgba(201, 168, 76, 0.34)',
          opacity: hasLabel ? 1 : 0,
          scale: isPressed ? 0.86 : 1,
          transition:
            'width 0.28s cubic-bezier(0.16, 1, 0.3, 1), height 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s ease, transform 0.2s ease',
        }}
      />

      {/* Primary Precision Ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize,
          height: ringSize,
          borderRadius: '50%',
          border: hasLabel
            ? '1px solid rgba(232, 213, 163, 0.82)'
            : isInteractive
              ? '1px solid rgba(201, 168, 76, 0.72)'
              : '1px solid rgba(244, 239, 230, 0.28)',
          background: hasLabel
            ? 'radial-gradient(circle, rgba(20, 18, 15, 0.88) 0%, rgba(10, 9, 8, 0.76) 100%)'
            : isInteractive
              ? 'rgba(201, 168, 76, 0.08)'
              : 'transparent',
          boxShadow: hasLabel
            ? '0 10px 30px rgba(0, 0, 0, 0.45), inset 0 0 18px rgba(201, 168, 76, 0.14)'
            : 'none',
          backdropFilter: hasLabel ? 'blur(10px)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          scale: isPressed ? 0.88 : 1,
          transition:
            'width 0.26s cubic-bezier(0.16, 1, 0.3, 1), height 0.26s cubic-bezier(0.16, 1, 0.3, 1), background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease',
        }}
      >
        {/* Directional N/E/S/W Precision Micro-Ticks when labeled */}
        {hasLabel && (
          <>
            <span style={tickTop} />
            <span style={tickBottom} />
            <span style={tickLeft} />
            <span style={tickRight} />
          </>
        )}

        <AnimatePresence mode="wait">
          {hasLabel && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.16 }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: isLongLabel ? '8.5px' : '9px',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#F2E2B6',
                whiteSpace: 'nowrap',
                textAlign: 'center',
                padding: '0 6px',
              }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Center Precision Point */}
      {!hasLabel && (
        <motion.div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
            width: isInteractive ? 5 : 4,
            height: isInteractive ? 5 : 4,
            borderRadius: '50%',
            background: '#C9A84C',
            opacity: isPressed ? 0.4 : 0.95,
          }}
        />
      )}
    </div>
  );
}

const tickBase: React.CSSProperties = {
  position: 'absolute',
  background: 'rgba(201, 168, 76, 0.72)',
  borderRadius: 1,
};

const tickTop: React.CSSProperties = {
  ...tickBase,
  top: 5,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 1,
  height: 5,
};

const tickBottom: React.CSSProperties = {
  ...tickBase,
  bottom: 5,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 1,
  height: 5,
};

const tickLeft: React.CSSProperties = {
  ...tickBase,
  left: 5,
  top: '50%',
  transform: 'translateY(-50%)',
  width: 5,
  height: 1,
};

const tickRight: React.CSSProperties = {
  ...tickBase,
  right: 5,
  top: '50%',
  transform: 'translateY(-50%)',
  width: 5,
  height: 1,
};

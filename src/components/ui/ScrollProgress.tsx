import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline Champagne Gold Scroll Progress Bar
 * Tracks vertical reading progress across the site.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background:
          'linear-gradient(90deg, #9B7B2F 0%, #E8D5A3 55%, #C9A84C 100%)',
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 999,
        pointerEvents: 'none',
      }}
    />
  );
}

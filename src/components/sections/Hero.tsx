import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  Component,
  type ReactNode,
} from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Sparkles,
  Sun,
  Moon,
  Layers,
  ChevronDown,
  RotateCcw,
  Move,
} from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';
import type {
  HeroLightingMood,
  HeroFocusTarget,
  HeroHoveredPart,
} from './HeroScene3D';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const MOODS: {
  id: HeroLightingMood;
  label: string;
  shortLabel: string;
  icon: typeof Moon;
}[] = [
  { id: 'obsidian', label: 'Obsidian', shortLabel: 'Obsidian', icon: Moon },
  { id: 'dusk', label: 'Amber Dusk', shortLabel: 'Dusk', icon: Sparkles },
  { id: 'studio', label: 'Studio', shortLabel: 'Studio', icon: Sun },
];

const FOCUS_VIEWS: {
  id: HeroFocusTarget;
  code: string;
  label: string;
  detail: string;
}[] = [
  {
    id: 'overview',
    code: '00',
    label: 'Overview',
    detail: 'Panoramic architectural executive suite',
  },
  {
    id: 'desk',
    code: '01',
    label: 'Executive Desk',
    detail: 'Book-matched walnut slab with brushed champagne-brass inlay',
  },
  {
    id: 'chair',
    code: '02',
    label: 'Ergonomic Chair',
    detail: 'Sculpted Italian cognac leather with brass exo-frame spine',
  },
  {
    id: 'credenza',
    code: '03',
    label: 'Side Credenza',
    detail: 'Integrated walnut & obsidian architectural storage return',
  },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { canRunHeavy3D, prefersReducedMotion, isMobile } =
    useDeviceCapability();
  const reduced = useReducedMotion();

  const [mood, setMood] = useState<HeroLightingMood>('obsidian');
  const [sceneMode, setSceneMode] = useState<'3d' | 'editorial'>('3d');
  const [canvasReady, setCanvasReady] = useState(false);
  const [focusTarget, setFocusTarget] = useState<HeroFocusTarget>('overview');
  const [hoveredPart, setHoveredPart] = useState<HeroHoveredPart>(null);
  const [exploreOpen, setExploreOpen] = useState(false);

  // Subtle parallax motion values for editorial photograph layer
  const rawPx = useMotionValue(0);
  const rawPy = useMotionValue(0);
  const smoothPx = useSpring(rawPx, { stiffness: 70, damping: 20 });
  const smoothPy = useSpring(rawPy, { stiffness: 70, damping: 20 });

  const photoX = useTransform(smoothPx, [-1, 1], ['1.5%', '-1.5%']);
  const photoY = useTransform(smoothPy, [-1, 1], ['1.2%', '-1.2%']);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], ['0px', '-36px']);

  const show3D = canRunHeavy3D && sceneMode === '3d' && !reduced;

  useEffect(() => {
    if (!show3D) {
      setCanvasReady(false);
      setFocusTarget('overview');
      setExploreOpen(false);
    }
  }, [show3D]);

  // Allow Escape key to exit zoomed 3D focus mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (exploreOpen || focusTarget !== 'overview')) {
        setFocusTarget('overview');
        setExploreOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [exploreOpen, focusTarget]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    rawPx.set(nx);
    rawPy.set(ny);
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    rawPx.set(0);
    rawPy.set(0);
    setHoveredPart(null);
  };

  const handleToggleExplore = () => {
    if (!show3D) {
      document
        .getElementById('living-workspace')
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (exploreOpen) {
      setExploreOpen(false);
      setFocusTarget('overview');
    } else {
      setExploreOpen(true);
      setFocusTarget('desk');
    }
  };

  const handleSelectPart = (part: HeroFocusTarget) => {
    setFocusTarget(part);
    setExploreOpen(part !== 'overview');
  };

  // Dynamic cursor label for the interactive 3D stage
  const stageCursorLabel =
    hoveredPart === 'desk'
      ? 'INSPECT DESK'
      : hoveredPart === 'chair'
        ? 'INSPECT CHAIR'
        : hoveredPart === 'credenza'
          ? 'INSPECT CREDENZA'
          : 'EXPLORE 3D';

  const activeFocusMeta =
    FOCUS_VIEWS.find((v) => v.id === focusTarget) || FOCUS_VIEWS[0];

  // Natural luminous tone per mood (never excessively dark)
  const moodFilter =
    mood === 'obsidian'
      ? 'brightness(0.88) contrast(1.06) saturate(0.98)'
      : mood === 'dusk'
        ? 'brightness(0.95) contrast(1.04) sepia(0.12) saturate(1.12)'
        : 'brightness(1.04) contrast(1.02) saturate(1.02)';

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="arch-grain mf-hero-section"
      style={{
        position: 'relative',
        minHeight: '100svh',
        height: '100svh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#090807',
        paddingTop: 'var(--nav-height)',
      }}
    >
      {/* ══════════════════════════════════════════════════════════════
          DESKTOP / LAPTOP FULL-BLEED INTERACTIVE 3D SHOWROOM STAGE
         ══════════════════════════════════════════════════════════════ */}
      <motion.div
        className="mf-hero-desktop-stage"
        style={{
          position: 'absolute',
          inset: 0,
          y: reduced ? 0 : stageY,
          zIndex: 0,
        }}
      >
        {/* Immediate crisp photographic executive suite (guarantees instant LCP) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: show3D && canvasReady ? 0.08 : 1,
            transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <motion.div
            style={{
              position: 'absolute',
              inset: '-3%',
              x: reduced ? 0 : photoX,
              y: reduced ? 0 : photoY,
              transition: 'filter 0.6s ease',
              filter: moodFilter,
            }}
          >
            <img
              src="/assets/transformation/office-after.jpg"
              alt="Magnus Architectural Executive Office Showroom"
              fetchPriority="high"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '60% center',
              }}
            />
          </motion.div>
        </div>

        {/* Interactive 3D Architectural Showroom (lazy-loaded on WebGL desktop/laptop) */}
        {show3D && (
          <div
            data-cursor={stageCursorLabel}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: canvasReady ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: hoveredPart ? 'pointer' : 'grab',
            }}
          >
            <CanvasErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <HeroScene3D
                  mood={mood}
                  focusTarget={focusTarget}
                  hoveredPart={hoveredPart}
                  onHoverPart={setHoveredPart}
                  onSelectPart={handleSelectPart}
                  pointerRef={pointerRef}
                  onReady={() => setCanvasReady(true)}
                />
              </Suspense>
            </CanvasErrorBoundary>
          </div>
        )}

        {/* Balanced Directional Architectural Scrim — preserves bright furniture visibility on right */}
        <div
          className="mf-hero-scrim"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              focusTarget !== 'overview'
                ? 'linear-gradient(98deg, rgba(9,8,7,0.72) 0%, rgba(9,8,7,0.32) 32%, transparent 56%)'
                : 'linear-gradient(98deg, rgba(9,8,7,0.88) 0%, rgba(9,8,7,0.62) 34%, rgba(9,8,7,0.12) 55%, transparent 74%)',
            transition: 'background 0.55s ease',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 150,
            background:
              'linear-gradient(to top, #090807 0%, rgba(9,8,7,0.45) 48%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════
          MOBILE & TABLET DEDICATED LUMINOUS ARCHITECTURAL VISTA (<= 900px)
         ══════════════════════════════════════════════════════════════ */}
      <div className="mf-mobile-vista" aria-label="Magnus Executive Suite Preview">
        <img
          src="/assets/transformation/office-after.jpg"
          alt="Magnus Architectural Executive Suite"
          fetchPriority="high"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '54% 48%',
            filter: moodFilter,
            transition: 'filter 0.5s ease',
          }}
        />

        {/* Delicate Top & Bottom Feathers (keeps center furniture bright & crystal clear) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(9,8,7,0.45) 0%, transparent 26%, transparent 58%, rgba(9,8,7,0.78) 88%, #090807 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Subtle Architectural Corner Frame + Live Interactive Mood Pills */}
        <div className="mf-mobile-vista-bar">
          <span className="mf-mobile-vista-badge">
            <span className="mf-pulse-dot" />
            Executive Suite
          </span>

          <div
            role="group"
            aria-label="Mobile lighting mood"
            className="mf-mobile-mood-pills"
          >
            {MOODS.map((m) => {
              const Icon = m.icon;
              const active = mood === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`mf-mobile-mood-btn${active ? ' is-active' : ''}`}
                >
                  <Icon size={11} />
                  <span>{m.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle Desktop Architectural Frame Hairlines */}
      <div
        aria-hidden="true"
        className="mf-hero-gridlines"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
          borderLeft: '1px solid rgba(244,239,230,0.04)',
          borderRight: '1px solid rgba(244,239,230,0.04)',
          maxWidth: 'var(--max-width)',
          margin: '0 auto',
        }}
      />

      {/* ══════════════════════════════════════════════════════════════
          FOREGROUND EDITORIAL CONTENT (Balanced for Desktop & Mobile)
         ══════════════════════════════════════════════════════════════ */}
      <motion.div
        className="container mf-hero-content"
        style={{
          position: 'relative',
          zIndex: 3,
          opacity: reduced || isMobile ? 1 : contentOpacity,
          y: reduced || isMobile ? 0 : contentY,
          pointerEvents: 'none',
        }}
      >
        <div
          className="mf-hero-copy-col"
          style={{
            maxWidth: 620,
            pointerEvents: 'auto',
            opacity: focusTarget !== 'overview' && !isMobile ? 0.32 : 1,
            transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* MAGNUS Brand Presentation Pill */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mf-hero-brand-pill"
          >
            <span className="mf-pulse-dot" />
            <span className="mf-hero-brand-name">MAGNUS</span>
            <span className="mf-hero-brand-sep" />
            <span className="mf-hero-brand-sub">Architectural Workspaces</span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="mf-hero-headline">
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'block' }}
                initial={reduced ? false : { y: '100%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.8,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                DESIGNED FOR
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'block', fontWeight: 700 }}
                initial={reduced ? false : { y: '100%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.8,
                  delay: 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                THE WAY{' '}
                <span
                  className="font-editorial"
                  style={{
                    color: '#E8D5A3',
                    fontWeight: 500,
                    textTransform: 'none',
                    letterSpacing: '-0.01em',
                    fontSize: '1.08em',
                  }}
                >
                  You
                </span>{' '}
                WORK.
              </motion.span>
            </span>
          </h1>

          {/* Supporting Text */}
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.26,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mf-hero-subcopy"
          >
            Transforming ordinary workplaces into extraordinary environments.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.36,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mf-hero-ctas"
          >
            <MagneticButton
              to="/products"
              variant="gold"
              size="lg"
              cursorLabel="CATALOGUE"
              className="mf-hero-btn-primary"
            >
              EXPLORE COLLECTIONS <ArrowRight size={15} />
            </MagneticButton>

            <MagneticButton
              to="/designer"
              variant="outline"
              size="lg"
              cursorLabel="3D STUDIO"
              className="mf-hero-btn-secondary"
            >
              <Compass size={15} /> DESIGN YOUR WORKSPACE
            </MagneticButton>
          </motion.div>

          {/* Precision Telemetry Metrics (Intentional 3-column architectural hairline strip) */}
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.48 }}
            className="mf-hero-metrics"
          >
            {[
              { value: '4.9 ★', label: 'Google Rating' },
              { value: '500+', label: 'Workspaces' },
              { value: '5 YR', label: 'Warranty' },
            ].map((item) => (
              <div key={item.label} className="mf-hero-metric-item">
                <div className="mf-hero-metric-val">{item.value}</div>
                <div className="mf-hero-metric-lbl">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════
          DESKTOP CIRCULAR INTERACTIVE "EXPLORE" SHOWROOM DIAL (Priority 3)
         ══════════════════════════════════════════════════════════════ */}
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mf-explore-dial-wrap"
      >
        <motion.button
          type="button"
          onClick={handleToggleExplore}
          whileHover={reduced ? undefined : { scale: 1.07 }}
          whileTap={reduced ? undefined : { scale: 0.95 }}
          className={`mf-explore-dial${exploreOpen ? ' is-open' : ''}`}
          aria-label={
            exploreOpen
              ? 'Return to panoramic executive showroom view'
              : 'Explore interactive 3D executive suite'
          }
          data-cursor={exploreOpen ? 'RESET VIEW' : 'CLICK TO FOCUS'}
        >
          {/* Rotating Architectural Dashed Halo */}
          <span aria-hidden="true" className="mf-explore-dial-orbit" />

          {/* Precision N/E/S/W Ticks */}
          <span aria-hidden="true" className="mf-explore-dial-core">
            {exploreOpen ? (
              <RotateCcw size={15} color="#090807" />
            ) : (
              <Move size={15} color="#E8D5A3" />
            )}
            <span className="mf-explore-dial-text">
              {exploreOpen ? 'RESET' : 'EXPLORE'}
            </span>
            <span className="mf-explore-dial-sub">
              {exploreOpen ? 'OVERVIEW' : '3D SUITE'}
            </span>
          </span>
        </motion.button>

        {/* Subtle Live Interactive Hint Caption */}
        <div className="mf-explore-dial-hint">
          {hoveredPart
            ? `Click to inspect ${hoveredPart}`
            : exploreOpen
              ? 'Select piece below or Esc'
              : 'Move to orbit · Click furniture'}
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════
          DESKTOP BOTTOM-RIGHT ARCHITECTURAL STAGE HUD (Focus + Lighting)
         ══════════════════════════════════════════════════════════════ */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.72 }}
        className="mf-hero-hud"
      >
        {/* Active 3D Focus Inspector Drawer (smoothly reveals when exploring or clicking a 3D piece) */}
        <AnimatePresence>
          {show3D && (exploreOpen || focusTarget !== 'overview') && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mf-focus-panel"
            >
              <div className="mf-focus-panel-meta">
                <span className="mf-focus-code">{activeFocusMeta.code}</span>
                <div>
                  <div className="mf-focus-title">{activeFocusMeta.label}</div>
                  <div className="mf-focus-desc">{activeFocusMeta.detail}</div>
                </div>
              </div>
              <div className="mf-focus-pills" role="group" aria-label="3D camera focus">
                {FOCUS_VIEWS.map((view) => {
                  const active = focusTarget === view.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => handleSelectPart(view.id)}
                      className={`mf-focus-pill${active ? ' is-active' : ''}`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Controls Row: Lighting Atmosphere + 3D/Editorial Switch */}
        <div className="mf-hero-hud-row">
          <div
            role="group"
            aria-label="Lighting atmosphere"
            className="mf-mood-group"
          >
            {MOODS.map((m) => {
              const Icon = m.icon;
              const active = mood === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`mf-mood-btn${active ? ' is-active' : ''}`}
                >
                  <Icon size={12} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {canRunHeavy3D && !reduced && (
            <button
              type="button"
              onClick={() =>
                setSceneMode((s) => (s === '3d' ? 'editorial' : '3d'))
              }
              title="Toggle live 3D architectural stage and editorial photography"
              className="mf-mode-toggle"
            >
              <Layers size={12} />
              {sceneMode === '3d' ? '3D Live' : 'Editorial'}
            </button>
          )}
        </div>
      </motion.div>

      {/* ── DESKTOP SCROLL CUE (Bottom Left) ── */}
      <motion.a
        href="#living-workspace"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95 }}
        className="mf-hero-scroll"
      >
        <motion.span
          animate={reduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ display: 'inline-flex' }}
        >
          <ChevronDown size={14} color="#C9A84C" />
        </motion.span>
        Scroll to Explore
      </motion.a>

      <style>{`
        /* ── Base Desktop Hero Styles (1024px / 1440px / 1920px) ── */
        .mf-mobile-vista {
          display: none;
        }

        .mf-pulse-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #C9A84C;
          box-shadow: 0 0 12px rgba(201, 168, 76, 0.9);
          flex-shrink: 0;
        }

        .mf-hero-brand-pill {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          padding: 8px 15px 8px 12px;
          background: rgba(17, 16, 14, 0.7);
          border: 1px solid rgba(201, 168, 76, 0.28);
          border-radius: var(--radius-sm);
          backdrop-filter: blur(12px);
          max-width: 100%;
        }

        .mf-hero-brand-name {
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #F4EFE6;
        }

        .mf-hero-brand-sep {
          width: 1px;
          height: 12px;
          background: rgba(244, 239, 230, 0.22);
        }

        .mf-hero-brand-sub {
          font-family: var(--font-mono);
          font-size: 0.66rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8D5A3;
          white-space: nowrap;
        }

        .mf-hero-headline {
          font-family: var(--font-heading);
          font-size: clamp(2.75rem, 4.7vw, 4.85rem);
          font-weight: 300;
          color: #F4EFE6;
          line-height: 1.03;
          letter-spacing: -0.035em;
          margin-bottom: 20px;
          text-transform: uppercase;
        }

        .mf-hero-subcopy {
          font-size: clamp(0.98rem, 1.25vw, 1.16rem);
          color: rgba(244, 239, 230, 0.76);
          line-height: 1.7;
          max-width: 480px;
          margin-bottom: 34px;
          font-weight: 300;
        }

        .mf-hero-ctas {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }

        .mf-hero-metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, auto));
          justify-content: start;
          gap: 0;
          padding-top: 22px;
          border-top: 1px solid rgba(244, 239, 230, 0.12);
          max-width: 460px;
        }

        .mf-hero-metric-item {
          padding-right: 26px;
          margin-right: 26px;
          border-right: 1px solid rgba(244, 239, 230, 0.12);
        }

        .mf-hero-metric-item:last-child {
          padding-right: 0;
          margin-right: 0;
          border-right: none;
        }

        .mf-hero-metric-val {
          font-family: var(--font-heading);
          font-size: 1.08rem;
          font-weight: 700;
          color: #E8D5A3;
          letter-spacing: 0.02em;
          line-height: 1.15;
        }

        .mf-hero-metric-lbl {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: rgba(244, 239, 230, 0.5);
          margin-top: 4px;
          white-space: nowrap;
        }

        /* ── Circular Interactive EXPLORE Dial (Desktop) ── */
        @keyframes mfOrbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .mf-explore-dial-wrap {
          position: absolute;
          right: clamp(28px, 4.5vw, 76px);
          top: 48%;
          transform: translateY(-50%);
          z-index: 4;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .mf-explore-dial {
          position: relative;
          width: 96px;
          height: 96px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle, rgba(22, 19, 16, 0.86) 0%, rgba(10, 9, 8, 0.72) 100%);
          border: 1px solid rgba(201, 168, 76, 0.6);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 16px 42px rgba(0, 0, 0, 0.5), 0 0 0 8px rgba(201, 168, 76, 0.06);
          cursor: pointer;
          transition: border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
        }

        .mf-explore-dial:hover {
          border-color: #E8D5A3;
          box-shadow: 0 20px 52px rgba(0, 0, 0, 0.6), 0 0 28px rgba(201, 168, 76, 0.28);
        }

        .mf-explore-dial.is-open {
          background: linear-gradient(135deg, #E2C574 0%, #B8923A 100%);
          border-color: #FFF4D2;
        }

        .mf-explore-dial-orbit {
          position: absolute;
          inset: -10px;
          border-radius: 50%;
          border: 1px dashed rgba(201, 168, 76, 0.44);
          animation: mfOrbitSpin 26s linear infinite;
          pointer-events: none;
        }

        .mf-explore-dial-core {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
        }

        .mf-explore-dial-text {
          font-family: var(--font-mono);
          font-size: 9.5px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #F4EFE6;
          line-height: 1;
        }

        .mf-explore-dial.is-open .mf-explore-dial-text {
          color: #090807;
        }

        .mf-explore-dial-sub {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.14em;
          color: rgba(232, 213, 163, 0.74);
          line-height: 1;
        }

        .mf-explore-dial.is-open .mf-explore-dial-sub {
          color: rgba(9, 8, 7, 0.72);
        }

        .mf-explore-dial-hint {
          font-family: var(--font-mono);
          font-size: 9.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(244, 239, 230, 0.64);
          background: rgba(9, 8, 7, 0.72);
          border: 1px solid rgba(244, 239, 230, 0.1);
          padding: 5px 10px;
          border-radius: 3px;
          backdrop-filter: blur(10px);
          white-space: nowrap;
        }

        /* ── Desktop HUD (Bottom Right) ── */
        .mf-hero-hud {
          position: absolute;
          right: var(--side-padding);
          bottom: 30px;
          z-index: 4;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
        }

        .mf-focus-panel {
          background: rgba(12, 11, 10, 0.88);
          border: 1px solid rgba(201, 168, 76, 0.32);
          border-radius: var(--radius-sm);
          padding: 12px 14px;
          backdrop-filter: blur(18px);
          max-width: 390px;
          box-shadow: 0 18px 46px rgba(0, 0, 0, 0.55);
        }

        .mf-focus-panel-meta {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 10px;
        }

        .mf-focus-code {
          font-family: var(--font-mono);
          font-size: 10px;
          color: #C9A84C;
          padding-top: 2px;
        }

        .mf-focus-title {
          font-family: var(--font-heading);
          font-size: 0.9rem;
          font-weight: 600;
          color: #F4EFE6;
        }

        .mf-focus-desc {
          font-size: 0.76rem;
          color: rgba(244, 239, 230, 0.58);
          line-height: 1.45;
        }

        .mf-focus-pills {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .mf-focus-pill {
          padding: 5px 10px;
          border-radius: 3px;
          border: 1px solid rgba(244, 239, 230, 0.12);
          background: rgba(244, 239, 230, 0.04);
          color: rgba(244, 239, 230, 0.68);
          font-family: var(--font-mono);
          font-size: 9.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: all 0.2s ease;
        }

        .mf-focus-pill:hover {
          border-color: rgba(201, 168, 76, 0.5);
          color: #F4EFE6;
        }

        .mf-focus-pill.is-active {
          background: rgba(201, 168, 76, 0.22);
          border-color: rgba(201, 168, 76, 0.75);
          color: #E8D5A3;
        }

        .mf-hero-hud-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .mf-mood-group {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px;
          background: rgba(12, 11, 10, 0.8);
          border: 1px solid rgba(244, 239, 230, 0.14);
          border-radius: var(--radius-sm);
          backdrop-filter: blur(16px);
        }

        .mf-mood-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 12px;
          border-radius: 3px;
          background: transparent;
          border: 1px solid transparent;
          color: rgba(244, 239, 230, 0.58);
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition: all 0.22s ease;
        }

        .mf-mood-btn:hover {
          color: #F4EFE6;
        }

        .mf-mood-btn.is-active {
          background: rgba(201, 168, 76, 0.2);
          border-color: rgba(201, 168, 76, 0.55);
          color: #E8D5A3;
        }

        .mf-mode-toggle {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 11px 14px;
          background: rgba(12, 11, 10, 0.8);
          border: 1px solid rgba(201, 168, 76, 0.3);
          border-radius: var(--radius-sm);
          backdrop-filter: blur(16px);
          color: #E8D5A3;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          transition: all 0.22s ease;
        }

        .mf-mode-toggle:hover {
          border-color: rgba(201, 168, 76, 0.65);
          background: rgba(201, 168, 76, 0.14);
        }

        .mf-hero-scroll {
          position: absolute;
          left: var(--side-padding);
          bottom: 34px;
          z-index: 4;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(244, 239, 230, 0.52);
          text-decoration: none;
        }

        /* ── 1024px Laptop Precision Balance ── */
        @media (max-width: 1200px) and (min-width: 901px) {
          .mf-hero-copy-col {
            max-width: 490px !important;
          }
          .mf-hero-headline {
            font-size: clamp(2.5rem, 4.1vw, 3.6rem) !important;
          }
          .mf-explore-dial-wrap {
            right: 26px !important;
            top: 44% !important;
          }
          .mf-explore-dial {
            width: 84px !important;
            height: 84px !important;
          }
        }

        /* ── Large / Ultrawide 1920px Balance ── */
        @media (min-width: 1680px) {
          .mf-hero-section {
            max-height: 1080px;
          }
          .mf-hero-copy-col {
            max-width: 680px !important;
          }
        }

        /* ══════════════════════════════════════════════════════════════
           PRIORITY 1 — INTENTIONAL MOBILE & TABLET HERO (<= 900px)
           Tested for 375px, 390px, 440px, and 768px viewports
           ══════════════════════════════════════════════════════════════ */
        @media (max-width: 900px) {
          .mf-hero-section {
            height: auto !important;
            min-height: 100svh !important;
            flex-direction: column !important;
            align-items: stretch !important;
            justify-content: flex-start !important;
            padding-top: var(--nav-height) !important;
            padding-bottom: 32px !important;
          }

          .mf-hero-desktop-stage,
          .mf-explore-dial-wrap,
          .mf-hero-hud,
          .mf-hero-scroll,
          .mf-hero-gridlines {
            display: none !important;
          }

          /* Luminous Dedicated Top Architectural Vista */
          .mf-mobile-vista {
            display: block !important;
            position: relative;
            width: 100%;
            height: clamp(270px, 39svh, 380px);
            overflow: hidden;
            background: #12100E;
            flex-shrink: 0;
          }

          .mf-mobile-vista-bar {
            position: absolute;
            left: 16px;
            right: 16px;
            bottom: 14px;
            z-index: 3;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
          }

          .mf-mobile-vista-badge {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 6px 11px;
            background: rgba(9, 8, 7, 0.76);
            border: 1px solid rgba(201, 168, 76, 0.34);
            border-radius: 3px;
            backdrop-filter: blur(10px);
            font-family: var(--font-mono);
            font-size: 9.5px;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: #F4EFE6;
          }

          .mf-mobile-mood-pills {
            display: inline-flex;
            align-items: center;
            gap: 3px;
            padding: 3px;
            background: rgba(9, 8, 7, 0.78);
            border: 1px solid rgba(244, 239, 230, 0.14);
            border-radius: 4px;
            backdrop-filter: blur(10px);
          }

          .mf-mobile-mood-btn {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 6px 9px;
            border-radius: 3px;
            font-family: var(--font-mono);
            font-size: 9px;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: rgba(244, 239, 230, 0.65);
            transition: all 0.2s ease;
          }

          .mf-mobile-mood-btn.is-active {
            background: rgba(201, 168, 76, 0.24);
            color: #E8D5A3;
            border: 1px solid rgba(201, 168, 76, 0.55);
          }

          /* Balanced Editorial Lower Stage */
          .mf-hero-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding-top: 18px !important;
          }

          .mf-hero-copy-col {
            max-width: 100% !important;
          }

          .mf-hero-brand-pill {
            margin-bottom: 16px !important;
            padding: 6px 12px 6px 10px !important;
            gap: 9px !important;
          }

          .mf-hero-headline {
            font-size: clamp(2.55rem, 5.4vw, 3.3rem) !important;
            line-height: 1.05 !important;
            margin-bottom: 14px !important;
          }

          .mf-hero-subcopy {
            font-size: 0.98rem !important;
            line-height: 1.62 !important;
            margin-bottom: 24px !important;
            max-width: 540px !important;
          }

          .mf-hero-ctas {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px !important;
            margin-bottom: 26px !important;
            max-width: 520px;
          }

          .mf-hero-ctas > div {
            width: 100% !important;
          }

          .mf-hero-btn-primary,
          .mf-hero-btn-secondary {
            width: 100% !important;
            padding: 14px 16px !important;
            font-size: 0.76rem !important;
            letter-spacing: 0.12em !important;
            min-height: 48px !important;
          }

          /* Intentional 3-Column Single-Row Hairline Metrics Grid */
          .mf-hero-metrics {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
            max-width: 520px !important;
            width: 100% !important;
            padding-top: 18px !important;
          }

          .mf-hero-metric-item {
            padding: 0 12px !important;
            margin: 0 !important;
            border-right: 1px solid rgba(244, 239, 230, 0.12) !important;
          }

          .mf-hero-metric-item:first-child {
            padding-left: 0 !important;
          }

          .mf-hero-metric-item:last-child {
            padding-right: 0 !important;
            border-right: none !important;
          }
        }

        /* ── Mobile Phone Refinements (440px, 390px, 375px) ── */
        @media (max-width: 560px) {
          .mf-mobile-vista {
            height: clamp(220px, 34svh, 280px) !important;
          }

          .mf-hero-content {
            padding-top: 16px !important;
          }

          .mf-hero-brand-pill {
            margin-bottom: 14px !important;
          }

          .mf-hero-brand-name {
            font-size: 0.66rem !important;
            letter-spacing: 0.22em !important;
          }

          .mf-hero-brand-sub {
            font-size: 0.6rem !important;
            letter-spacing: 0.11em !important;
          }

          .mf-hero-headline {
            font-size: clamp(2.05rem, 8.8vw, 2.65rem) !important;
            line-height: 1.06 !important;
            letter-spacing: -0.03em !important;
            margin-bottom: 12px !important;
          }

          .mf-hero-subcopy {
            font-size: 0.94rem !important;
            line-height: 1.58 !important;
            margin-bottom: 22px !important;
          }

          .mf-hero-ctas {
            grid-template-columns: 1fr !important;
            gap: 10px !important;
            margin-bottom: 24px !important;
            max-width: 100% !important;
          }

          .mf-hero-btn-primary,
          .mf-hero-btn-secondary {
            padding: 13px 18px !important;
            font-size: 0.74rem !important;
            min-height: 46px !important;
          }

          .mf-hero-metrics {
            max-width: 100% !important;
            padding-top: 16px !important;
          }

          .mf-hero-metric-val {
            font-size: 0.98rem !important;
          }

          .mf-hero-metric-lbl {
            font-size: 8.5px !important;
            letter-spacing: 0.08em !important;
          }
        }

        /* ── Compact Mobile 375px–390px Polish ── */
        @media (max-width: 400px) {
          .mf-mobile-vista {
            height: 215px !important;
          }
          .mf-mobile-vista-bar {
            left: 12px !important;
            right: 12px !important;
            bottom: 10px !important;
          }
          .mf-mobile-vista-badge {
            font-size: 8.5px !important;
            padding: 5px 8px !important;
            letter-spacing: 0.12em !important;
          }
          .mf-mobile-mood-btn {
            padding: 5px 7px !important;
            font-size: 8.5px !important;
          }
          .mf-hero-headline {
            font-size: 1.98rem !important;
          }
        }
      `}</style>
    </section>
  );
}

import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Layers,
  Maximize2,
  Phone,
  Sparkles,
  Check,
} from 'lucide-react';
import { useCatalog, type Product } from '../../products/services/catalogService';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/Reveal';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';

interface HotspotDef {
  id: string;
  label: string;
  tag: string;
  x: number; // % from left
  y: number; // % from top
  productSlug?: string;
  fallbackCategory: string;
  fallbackSummary: string;
}

interface EnvironmentScene {
  id: string;
  code: string;
  name: string;
  tagline: string;
  image: string;
  area: string;
  hotspots: HotspotDef[];
}

const ENVIRONMENTS: EnvironmentScene[] = [
  {
    id: 'executive-suite',
    code: '01',
    name: 'Executive Suite',
    tagline: 'Monolithic walnut presence engineered for decisive leadership.',
    image: '/assets/inspiration/executive-suite.webp',
    area: 'Private Cabin · 420 sq.ft',
    hotspots: [
      {
        id: 'exec-desk',
        label: 'Executive MD Desk',
        tag: 'WORKSURFACE',
        x: 48,
        y: 62,
        productSlug: 'vb-brook',
        fallbackCategory: 'MD Tables',
        fallbackSummary:
          'Architectural executive desk with concealed cable raceways and side credenza return.',
      },
      {
        id: 'exec-chair',
        label: 'Executive Leather Chair',
        tag: 'SEATING',
        x: 61,
        y: 47,
        productSlug: 'aura-full-leather-tan',
        fallbackCategory: 'Executive Chairs',
        fallbackSummary:
          'High-back ergonomic executive seating upholstered in full-grain leather with synchronized lumbar support.',
      },
      {
        id: 'exec-storage',
        label: 'Architectural Credenza',
        tag: 'STORAGE',
        x: 22,
        y: 58,
        productSlug: 'storage',
        fallbackCategory: 'Storages and Pedestals',
        fallbackSummary:
          'Soft-close lockable credenza finished in matching commercial veneer and brushed accents.',
      },
      {
        id: 'exec-visitor',
        label: 'Visitor Seating',
        tag: 'HOSPITALITY',
        x: 77,
        y: 69,
        productSlug: 'bravo',
        fallbackCategory: 'Visitor Chairs',
        fallbackSummary:
          'Cantilevered executive guest chair balancing poised posture with sculpted minimalism.',
      },
    ],
  },
  {
    id: 'boardroom',
    code: '02',
    name: 'Boardroom & Conference',
    tagline: 'Acoustic clarity and integrated power for high-stakes collaboration.',
    image: '/assets/inspiration/conference-room.webp',
    area: 'Executive Boardroom · 680 sq.ft',
    hotspots: [
      {
        id: 'conf-table',
        label: 'Boardroom Table',
        tag: 'CENTERPIECE',
        x: 50,
        y: 60,
        productSlug: 'vb-conveet',
        fallbackCategory: 'Conference Tables',
        fallbackSummary:
          'Seamless 12-to-18 seat architectural conference table with concealed flip-top AV & power modules.',
      },
      {
        id: 'conf-chair',
        label: 'Boardroom Seating',
        tag: 'ERGONOMICS',
        x: 33,
        y: 52,
        productSlug: 'aura-ultra-black-hb',
        fallbackCategory: 'Executive Chairs',
        fallbackSummary:
          'Sculpted monochrome executive chairs built for multi-hour strategic sessions.',
      },
      {
        id: 'conf-credenza',
        label: 'AV Credenza Unit',
        tag: 'INTEGRATION',
        x: 82,
        y: 56,
        productSlug: '1-draw-1-door',
        fallbackCategory: 'Storages and Pedestals',
        fallbackSummary:
          'Ventilated media storage unit with flush architectural doors and acoustic lining.',
      },
    ],
  },
  {
    id: 'studio-floor',
    code: '03',
    name: 'Modular Studio Floor',
    tagline: 'High-density modular workstations that elevate focus and flow.',
    image: '/assets/inspiration/modern-startup-office.webp',
    area: 'Open Plan · 2,400 sq.ft',
    hotspots: [
      {
        id: 'ws-cluster',
        label: 'Linear Workstation System',
        tag: 'MODULAR',
        x: 46,
        y: 61,
        fallbackCategory: 'Workstations',
        fallbackSummary:
          'Precision powder-coated steel frames with acoustic screens and full concealed power raceways.',
      },
      {
        id: 'ws-chair',
        label: 'Task Executive Chair',
        tag: 'ERGONOMICS',
        x: 65,
        y: 55,
        productSlug: 'moon-leather-mb',
        fallbackCategory: 'Executive Chairs',
        fallbackSummary:
          'Dynamic posture-adaptive seating tuned for modern engineering and creative teams.',
      },
      {
        id: 'ws-pedestal',
        label: '3-Drawer Mobile Pedestal',
        tag: 'STORAGE',
        x: 27,
        y: 68,
        productSlug: '3-draws',
        fallbackCategory: 'Storages and Pedestals',
        fallbackSummary:
          'Under-desk lockable mobile pedestal with anti-tilt castors and precision ball-bearing slides.',
      },
    ],
  },
  {
    id: 'reception',
    code: '04',
    name: 'Signature Reception',
    tagline: 'An unmistakable architectural first impression from the threshold.',
    image: '/assets/inspiration/reception-lobby.webp',
    area: 'Grand Lobby · 850 sq.ft',
    hotspots: [
      {
        id: 'rec-desk',
        label: 'Architectural Reception Desk',
        tag: 'STATEMENT',
        x: 49,
        y: 57,
        fallbackCategory: 'Reception Tables',
        fallbackSummary:
          'Sculptural front-of-house reception counter with indirect LED plinth lighting and hidden workspace.',
      },
      {
        id: 'rec-lounge',
        label: 'Hospitality Lounge',
        tag: 'LOUNGE',
        x: 23,
        y: 67,
        fallbackCategory: 'Cafeteria Furniture',
        fallbackSummary:
          'Curated lounge tables and sculptural guest seating tailored for executive reception lobbies.',
      },
      {
        id: 'rec-guest',
        label: 'Guest Armchair',
        tag: 'SEATING',
        x: 78,
        y: 65,
        productSlug: 'eco',
        fallbackCategory: 'Visitor Chairs',
        fallbackSummary:
          'Refined visitor seating with clean architectural lines and commercial-grade upholstery.',
      },
    ],
  },
];

export function LivingWorkspace() {
  const { products, getProductBySlug } = useCatalog();
  const { isMobile, prefersReducedMotion } = useDeviceCapability();
  const reduced = useReducedMotion() || prefersReducedMotion;

  const [envIndex, setEnvIndex] = useState(0);
  const activeEnv = ENVIRONMENTS[envIndex];
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    ENVIRONMENTS[0].hotspots[0].id
  );

  // Subtle mouse-responsive 3D tilt + cursor spotlight
  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothX = useSpring(mx, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 22 });
  const rotateY = useTransform(smoothX, [-1, 1], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-1, 1], [2.5, -2.5]);
  const spotlightBg = useTransform(
    [spotX, spotY],
    ([sx, sy]) =>
      `radial-gradient(520px circle at ${sx}% ${sy}%, rgba(201,168,76,0.16), transparent 65%)`
  );

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px * 2 - 1);
    my.set(py * 2 - 1);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleStageLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const handleSwitchEnv = (idx: number) => {
    setEnvIndex(idx);
    setSelectedHotspotId(ENVIRONMENTS[idx].hotspots[0].id);
  };

  const activeHotspot =
    activeEnv.hotspots.find((h) => h.id === selectedHotspotId) ||
    activeEnv.hotspots[0];

  // Resolve real catalog product for the selected hotspot
  const resolvedProduct: Product | undefined = useMemo(() => {
    if (activeHotspot.productSlug) {
      const exact = getProductBySlug(activeHotspot.productSlug);
      if (exact) return exact;
    }
    return products.find(
      (p) =>
        p.category.toLowerCase() ===
        activeHotspot.fallbackCategory.toLowerCase()
    );
  }, [activeHotspot, getProductBySlug, products]);

  const displayName = resolvedProduct?.name || activeHotspot.label;
  const displayCategory =
    resolvedProduct?.category || activeHotspot.fallbackCategory;
  const displayDesc =
    resolvedProduct?.description ||
    resolvedProduct?.shortDescription ||
    activeHotspot.fallbackSummary;
  const displayImg = resolvedProduct?.hero || resolvedProduct?.thumbnail || '';
  const displayDims =
    resolvedProduct?.dimensions || 'Custom Architectural Sizing Available';
  const displayMaterial =
    resolvedProduct?.material ||
    'Commercial Veneer · Anodized Steel · Precision Joinery';
  const displayFeatures =
    resolvedProduct?.features && resolvedProduct.features.length > 0
      ? resolvedProduct.features.slice(0, 3)
      : [
          'Concealed Power & Cable Management',
          'Commercial-Grade Structural Engineering',
          '5-Year Magnus Corporate Warranty',
        ];
  const productUrl = resolvedProduct
    ? `/products/${resolvedProduct.slug}`
    : '/products';

  return (
    <section
      id="living-workspace"
      style={{
        background: 'linear-gradient(180deg, #090807 0%, #100E0C 50%, #090807 100%)',
        padding: 'clamp(80px, 9vw, 132px) 0',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(244, 239, 230, 0.06)',
      }}
    >
      {/* Subtle Architectural Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '15%',
          right: '-10%',
          width: 640,
          height: 640,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        {/* ── Header & Environment Switcher ── */}
        <Reveal>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 28,
              marginBottom: 48,
            }}
          >
            <div>
              <div className="arch-eyebrow" style={{ marginBottom: 16 }}>
                The Living Workspace
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2rem, 3.8vw, 3.4rem)',
                  fontWeight: 300,
                  color: '#F4EFE6',
                  lineHeight: 1.08,
                  letterSpacing: '-0.025em',
                }}
              >
                Explore Every Detail{' '}
                <span className="font-editorial" style={{ color: '#E8D5A3' }}>
                  in Space
                </span>
              </h2>
              <p
                style={{
                  marginTop: 14,
                  fontSize: '1rem',
                  color: 'rgba(244,239,230,0.58)',
                  maxWidth: 540,
                  lineHeight: 1.7,
                }}
              >
                Select any architectural environment and click a glowing node on
                the desk, seating, or storage to inspect real Magnus
                specifications.
              </p>
            </div>

            {/* Environment Selector Tabs */}
            <div
              className="lw-env-tabs"
              role="tablist"
              aria-label="Workspace collections"
              style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              {ENVIRONMENTS.map((env, idx) => {
                const active = idx === envIndex;
                return (
                  <button
                    key={env.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => handleSwitchEnv(idx)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '11px 18px',
                      borderRadius: 'var(--radius-sm)',
                      background: active
                        ? 'rgba(201,168,76,0.14)'
                        : 'rgba(244,239,230,0.03)',
                      border: active
                        ? '1px solid rgba(201,168,76,0.65)'
                        : '1px solid rgba(244,239,230,0.1)',
                      color: active ? '#F4EFE6' : 'rgba(244,239,230,0.55)',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.8rem',
                      fontWeight: active ? 600 : 400,
                      letterSpacing: '0.04em',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        color: active ? '#C9A84C' : 'rgba(244,239,230,0.3)',
                      }}
                    >
                      {env.code}
                    </span>
                    {env.name}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* ── Main Interactive Stage + Live Telemetry Drawer ── */}
        <div
          className="lw-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(320px, 0.95fr)',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {/* Left: Interactive Architectural Canvas */}
          <div style={{ perspective: 1400 }}>
            <motion.div
              ref={stageRef}
              onMouseMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              data-cursor="INSPECT"
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16 / 10',
                minHeight: 420,
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid rgba(201, 168, 76, 0.2)',
                background: '#0C0B09',
                boxShadow: '0 32px 80px rgba(0, 0, 0, 0.55)',
                rotateX: isMobile || reduced ? 0 : rotateX,
                rotateY: isMobile || reduced ? 0 : rotateY,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Environment Image Crossfade */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEnv.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <img
                    src={activeEnv.image}
                    alt={activeEnv.name}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      filter: 'brightness(0.84) contrast(1.06)',
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Mouse Spotlight */}
              {!isMobile && !reduced && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: spotlightBg,
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                />
              )}

              {/* Vignette Scrim */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(9,8,7,0.45) 0%, rgba(9,8,7,0.05) 35%, rgba(9,8,7,0.75) 100%)',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />

              {/* Top Architectural Telemetry Bar */}
              <div
                style={{
                  position: 'absolute',
                  top: 18,
                  left: 18,
                  right: 18,
                  zIndex: 4,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 12px',
                    background: 'rgba(9,8,7,0.72)',
                    border: '1px solid rgba(244,239,230,0.12)',
                    borderRadius: 4,
                    backdropFilter: 'blur(12px)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#E8D5A3',
                  }}
                >
                  <Layers size={11} /> {activeEnv.area}
                </div>

                <div
                  style={{
                    padding: '6px 12px',
                    background: 'rgba(9,8,7,0.72)',
                    border: '1px solid rgba(201,168,76,0.28)',
                    borderRadius: 4,
                    backdropFilter: 'blur(12px)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(244,239,230,0.75)',
                  }}
                >
                  {activeEnv.hotspots.length} Interactive Nodes
                </div>
              </div>

              {/* Interactive Product Hotspots */}
              {activeEnv.hotspots.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-label={`Inspect ${spot.label}`}
                    onClick={() => setSelectedHotspotId(spot.id)}
                    style={{
                      position: 'absolute',
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      transform: 'translate(-50%, -50%)',
                      zIndex: isSelected ? 6 : 5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: 0,
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    {/* Pulsing Beacon Ring */}
                    <span
                      style={{
                        position: 'relative',
                        width: 34,
                        height: 34,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {!reduced && (
                        <motion.span
                          animate={{
                            scale: [1, 1.85, 1],
                            opacity: [0.65, 0, 0.65],
                          }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          style={{
                            position: 'absolute',
                            inset: 2,
                            borderRadius: '50%',
                            border: '1.5px solid #C9A84C',
                          }}
                        />
                      )}
                      <span
                        style={{
                          width: isSelected ? 22 : 16,
                          height: isSelected ? 22 : 16,
                          borderRadius: '50%',
                          background: isSelected
                            ? '#C9A84C'
                            : 'rgba(12, 11, 10, 0.85)',
                          border: isSelected
                            ? '2px solid #FFF8E7'
                            : '2px solid #C9A84C',
                          boxShadow: isSelected
                            ? '0 0 24px rgba(201,168,76,0.9)'
                            : '0 4px 16px rgba(0,0,0,0.6)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        <span
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            background: isSelected ? '#090807' : '#E8D5A3',
                          }}
                        />
                      </span>
                    </span>

                    {/* Floating Tag */}
                    <span
                      className="lw-hotspot-pill"
                      style={{
                        padding: '6px 11px',
                        borderRadius: 4,
                        background: isSelected
                          ? 'rgba(201,168,76,0.94)'
                          : 'rgba(10,9,8,0.82)',
                        color: isSelected ? '#090807' : '#F4EFE6',
                        border: isSelected
                          ? '1px solid #E8D5A3'
                          : '1px solid rgba(244,239,230,0.16)',
                        backdropFilter: 'blur(12px)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {spot.tag}
                    </span>
                  </button>
                );
              })}

              {/* Bottom Environment Caption */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 18,
                  left: 20,
                  right: 20,
                  zIndex: 4,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: 16,
                  pointerEvents: 'none',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      color: '#F4EFE6',
                    }}
                  >
                    {activeEnv.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      color: 'rgba(244,239,230,0.68)',
                      marginTop: 2,
                    }}
                  >
                    {activeEnv.tagline}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Mobile / Keyboard Node Strip */}
            <div
              style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
                marginTop: 14,
              }}
            >
              {activeEnv.hotspots.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 4,
                      background: isSelected
                        ? 'rgba(201,168,76,0.16)'
                        : 'rgba(244,239,230,0.03)',
                      border: isSelected
                        ? '1px solid rgba(201,168,76,0.6)'
                        : '1px solid rgba(244,239,230,0.09)',
                      color: isSelected ? '#E8D5A3' : 'rgba(244,239,230,0.58)',
                      fontSize: '0.78rem',
                      fontWeight: isSelected ? 600 : 400,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Product Telemetry & Inspection Card */}
          <div
            style={{
              background:
                'linear-gradient(165deg, rgba(25,22,19,0.94) 0%, rgba(14,13,11,0.98) 100%)',
              border: '1px solid rgba(201, 168, 76, 0.22)',
              borderRadius: 'var(--radius-md)',
              padding: 'clamp(22px, 2.5vw, 32px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeEnv.id}-${activeHotspot.id}`}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 18,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#C9A84C',
                    }}
                  >
                    <Sparkles size={11} /> {displayCategory}
                  </span>
                  {resolvedProduct?.id && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        color: 'rgba(244,239,230,0.36)',
                      }}
                    >
                      {resolvedProduct.id}
                    </span>
                  )}
                </div>

                {/* Product Studio Plinth Preview */}
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    borderRadius: 'var(--radius-sm)',
                    background:
                      'radial-gradient(circle at 50% 42%, #FAF7F2 0%, #E7E0D3 100%)',
                    border: '1px solid rgba(201,168,76,0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 16,
                    marginBottom: 22,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {displayImg ? (
                    <img
                      src={displayImg}
                      alt={displayName}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 12px 24px rgba(15,12,8,0.18))',
                      }}
                    />
                  ) : (
                    <Maximize2 size={32} color="#8C8277" />
                  )}
                </div>

                {/* Product Name & Description */}
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.55rem',
                    fontWeight: 600,
                    color: '#F4EFE6',
                    marginBottom: 10,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {displayName}
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'rgba(244,239,230,0.62)',
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  {displayDesc}
                </p>

                {/* Spec Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                    padding: '14px 0',
                    borderTop: '1px solid rgba(244,239,230,0.08)',
                    borderBottom: '1px solid rgba(244,239,230,0.08)',
                    marginBottom: 18,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'rgba(201,168,76,0.8)',
                        marginBottom: 4,
                      }}
                    >
                      Dimensions
                    </div>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: '#F4EFE6',
                        lineHeight: 1.4,
                      }}
                    >
                      {displayDims}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'rgba(201,168,76,0.8)',
                        marginBottom: 4,
                      }}
                    >
                      Finish & Build
                    </div>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: '#F4EFE6',
                        lineHeight: 1.4,
                      }}
                    >
                      {displayMaterial}
                    </div>
                  </div>
                </div>

                {/* Feature Bullets */}
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    marginBottom: 24,
                    flex: 1,
                  }}
                >
                  {displayFeatures.map((feat, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: '0.82rem',
                        color: 'rgba(244,239,230,0.72)',
                      }}
                    >
                      <Check size={13} color="#C9A84C" style={{ flexShrink: 0 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    marginTop: 'auto',
                  }}
                >
                  <MagneticButton
                    to={productUrl}
                    variant="gold"
                    size="md"
                    style={{ width: '100%' }}
                    cursorLabel="VIEW"
                  >
                    Inspect Full Details <ArrowUpRight size={15} />
                  </MagneticButton>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <Link
                      to="/designer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        padding: '11px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid rgba(244,239,230,0.16)',
                        color: '#F4EFE6',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <Compass size={13} color="#C9A84C" /> 3D Config
                    </Link>
                    <a
                      href={`https://wa.me/919090626207?text=${encodeURIComponent(
                        `Hello Magnus, I would like specifications and pricing for ${displayName}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        padding: '11px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid rgba(201,168,76,0.32)',
                        color: '#E8D5A3',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <Phone size={13} /> Enquire
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .lw-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .lw-hotspot-pill {
            display: none !important;
          }
          .lw-env-tabs {
            overflow-x: auto;
            flex-wrap: nowrap !important;
            width: 100%;
            padding-bottom: 6px;
          }
          .lw-env-tabs button {
            flex-shrink: 0;
          }
        }
      `}</style>
    </section>
  );
}

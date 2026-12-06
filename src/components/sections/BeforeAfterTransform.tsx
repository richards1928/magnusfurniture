import { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MoveHorizontal, Sparkles, Compass } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/Reveal';

export function BeforeAfterTransform() {
  const [position, setPosition] = useState(52); // percentage of "After" revealed from left or right
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    }
  };

  return (
    <section
      style={{
        background: '#090807',
        padding: 'clamp(84px, 9vw, 136px) 0',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(244, 239, 230, 0.06)',
      }}
    >
      {/* Subtle Ambient Gold Light */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 820,
          height: 360,
          background:
            'radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* ── Header ── */}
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
            <div style={{ maxWidth: 680 }}>
              <div className="arch-eyebrow" style={{ marginBottom: 16 }}>
                Architectural Transformation
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2rem, 4vw, 3.6rem)',
                  fontWeight: 300,
                  color: '#F4EFE6',
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  textTransform: 'uppercase',
                }}
              >
                FROM EMPTY SPACES TO{' '}
                <span
                  style={{
                    fontWeight: 700,
                    color: '#E8D5A3',
                  }}
                >
                  EXTRAORDINARY PLACES.
                </span>
              </h2>
            </div>

            <div style={{ maxWidth: 380 }}>
              <p
                style={{
                  fontSize: '0.96rem',
                  color: 'rgba(244, 239, 230, 0.6)',
                  lineHeight: 1.75,
                  marginBottom: 18,
                }}
              >
                Drag the architectural aperture to witness how Magnus transforms
                a raw commercial shell into a sculptural executive suite.
              </p>

              {/* Quick View Presets */}
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { label: 'Before', value: 12 },
                  { label: '50 / 50', value: 50 },
                  { label: 'After', value: 90 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPosition(preset.value)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 4,
                      border: '1px solid rgba(201,168,76,0.28)',
                      background:
                        Math.abs(position - preset.value) < 8
                          ? 'rgba(201,168,76,0.18)'
                          : 'rgba(244,239,230,0.03)',
                      color:
                        Math.abs(position - preset.value) < 8
                          ? '#E8D5A3'
                          : 'rgba(244,239,230,0.58)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── Interactive Comparison Viewport ── */}
        <Reveal delay={0.1}>
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after office transformation slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            data-cursor="DRAG"
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              minHeight: 340,
              maxHeight: 680,
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid rgba(201, 168, 76, 0.26)',
              boxShadow: '0 36px 90px rgba(0, 0, 0, 0.65)',
              cursor: isDragging ? 'grabbing' : 'ew-resize',
              userSelect: 'none',
              touchAction: 'pan-y',
              background: '#11100E',
            }}
          >
            {/* Base Layer: BEFORE (Ordinary Empty Shell) */}
            <img
              src="/assets/transformation/office-before.jpg"
              alt="Ordinary empty commercial office space before Magnus transformation"
              draggable={false}
              loading="lazy"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                pointerEvents: 'none',
              }}
            />

            {/* Clipped Layer: AFTER (Transformed Magnus Executive Workspace) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                clipPath: `inset(0 ${100 - position}% 0 0)`,
                transition: isDragging || reduced ? 'none' : 'clip-path 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                pointerEvents: 'none',
              }}
            >
              <img
                src="/assets/transformation/office-after.jpg"
                alt="Luxury transformed Magnus Office Furniture executive suite"
                draggable={false}
                loading="lazy"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </div>

            {/* Subtle top/bottom vignette for HUD legibility */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(9,8,7,0.4) 0%, transparent 22%, transparent 78%, rgba(9,8,7,0.55) 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Left HUD Badge: AFTER (MAGNUS) */}
            <div
              style={{
                position: 'absolute',
                top: 20,
                left: 20,
                zIndex: 3,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 14px',
                background: 'rgba(9, 8, 7, 0.82)',
                border: '1px solid rgba(201, 168, 76, 0.5)',
                borderRadius: 4,
                backdropFilter: 'blur(12px)',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#E8D5A3',
                pointerEvents: 'none',
              }}
            >
              <Sparkles size={11} /> After · Magnus Executive Suite
            </div>

            {/* Right HUD Badge: BEFORE (ORDINARY) */}
            <div
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                zIndex: 3,
                padding: '8px 14px',
                background: 'rgba(9, 8, 7, 0.72)',
                border: '1px solid rgba(244, 239, 230, 0.18)',
                borderRadius: 4,
                backdropFilter: 'blur(12px)',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(244, 239, 230, 0.78)',
                pointerEvents: 'none',
              }}
            >
              Before · Raw Shell
            </div>

            {/* Vertical Architectural Razor Divider & Drag Handle */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${position}%`,
                transform: 'translateX(-50%)',
                width: 2,
                background:
                  'linear-gradient(180deg, rgba(201,168,76,0.3) 0%, #E8D5A3 50%, rgba(201,168,76,0.3) 100%)',
                boxShadow: '0 0 24px rgba(201, 168, 76, 0.7)',
                zIndex: 4,
                transition: isDragging || reduced ? 'none' : 'left 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                pointerEvents: 'none',
              }}
            >
              <motion.div
                animate={{
                  scale: isDragging ? 1.12 : 1,
                }}
                transition={{ duration: 0.2 }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 54,
                  height: 54,
                  borderRadius: '50%',
                  background: '#090807',
                  border: '1.5px solid #C9A84C',
                  boxShadow:
                    '0 0 0 6px rgba(9,8,7,0.45), 0 12px 32px rgba(0,0,0,0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#E8D5A3',
                }}
              >
                <MoveHorizontal size={20} strokeWidth={1.8} />
              </motion.div>
            </div>

            {/* Bottom Progress Readout */}
            <div
              style={{
                position: 'absolute',
                bottom: 18,
                left: 20,
                right: 20,
                zIndex: 3,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                pointerEvents: 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(244,239,230,0.65)',
              }}
            >
              <span>Drag Slider to Reveal Transformation</span>
              <span style={{ color: '#E8D5A3' }}>{Math.round(position)}% Transformed</span>
            </div>
          </div>
        </Reveal>

        {/* ── Transformation Metrics + CTA Bar ── */}
        <Reveal delay={0.16}>
          <div
            className="ba-footer-bar"
            style={{
              marginTop: 32,
              padding: 'clamp(22px, 3vw, 34px)',
              background: '#11100E',
              border: '1px solid rgba(244, 239, 230, 0.08)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 28,
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 'clamp(24px, 4vw, 52px)',
                flexWrap: 'wrap',
              }}
            >
              {[
                { val: '21 Days', label: 'Turnkey Execution' },
                { val: '2D + 3D', label: 'Spatial CAD Planning' },
                { val: '100%', label: 'Bespoke Acoustic & Power Fit' },
              ].map((m) => (
                <div key={m.label}>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      color: '#E8D5A3',
                    }}
                  >
                    {m.val}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'rgba(244,239,230,0.48)',
                      marginTop: 4,
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <MagneticButton
                to="/designer"
                variant="gold"
                size="lg"
                cursorLabel="3D STUDIO"
              >
                <Compass size={15} /> Launch 3D Configurator <ArrowRight size={15} />
              </MagneticButton>
              <MagneticButton
                to="/contact"
                variant="outline"
                size="lg"
                cursorLabel="CONSULT"
              >
                Book a Consultation
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowRight, Compass, Layers, Sliders, Sparkles, CheckCircle2 } from 'lucide-react';
import customDeskImage from '../../assets/products/mdTables/vb-alaska.webp';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal, ImageCurtainReveal } from '../ui/Reveal';

export function DesignYourOwn() {
  return (
    <section
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 75% 40%, rgba(201,168,76,0.08) 0%, #090807 70%)',
        padding: 'clamp(88px, 9vw, 138px) 0',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(244,239,230,0.07)',
      }}
    >
      {/* Subtle CAD Blueprint Grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(201, 168, 76, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201, 168, 76, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="container designer-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.08fr',
          gap: 'clamp(36px, 5vw, 72px)',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left Editorial Column */}
        <Reveal>
          <div className="arch-eyebrow" style={{ marginBottom: 18 }}>
            3D Spatial Configurator
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)',
              fontWeight: 300,
              color: '#F4EFE6',
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              marginBottom: 22,
            }}
          >
            Architect Your Desk{' '}
            <span className="font-editorial" style={{ color: '#E8D5A3' }}>
              in Real-Time 3D.
            </span>
          </h2>

          <p
            style={{
              fontSize: '1.02rem',
              color: 'rgba(244, 239, 230, 0.64)',
              lineHeight: 1.8,
              maxWidth: 520,
              marginBottom: 34,
            }}
          >
            Launch our interactive WebGL workspace configurator to tailor
            executive desks, storage returns, and finishes down to the
            millimeter — with instant live pricing and exportable CAD quotes.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 14,
              flexWrap: 'wrap',
              marginBottom: 40,
            }}
          >
            <MagneticButton
              to="/designer"
              variant="gold"
              size="lg"
              cursorLabel="3D STUDIO"
            >
              <Compass size={16} /> Launch 3D Configurator <ArrowRight size={15} />
            </MagneticButton>
            <MagneticButton
              to="/custom-furniture"
              variant="outline"
              size="lg"
            >
              Custom Engineering
            </MagneticButton>
          </div>

          {/* Precision Spec Chips */}
          <div
            className="dyo-badges"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 12,
            }}
          >
            {[
              { title: 'Millimeter Fit', label: 'Custom Sizing', icon: Sliders },
              { title: '50+ Finishes', label: 'Veneers & Metals', icon: Layers },
              { title: 'Instant Spec', label: 'CAD & Quote Ready', icon: Sparkles },
            ].map((f) => {
              const FIcon = f.icon;
              return (
                <div
                  key={f.title}
                  style={{
                    background: 'rgba(244, 239, 230, 0.03)',
                    border: '1px solid rgba(244, 239, 230, 0.09)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '14px 16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: '#E8D5A3',
                      fontWeight: 500,
                      marginBottom: 4,
                    }}
                  >
                    <FIcon size={13} color="#C9A84C" /> {f.title}
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'rgba(244, 239, 230, 0.5)',
                    }}
                  >
                    {f.label}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Right Showcase Visual */}
        <ImageCurtainReveal delay={0.12}>
          <div
            style={{
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid rgba(201, 168, 76, 0.28)',
              boxShadow: '0 36px 84px rgba(0,0,0,0.65)',
              position: 'relative',
              aspectRatio: '16 / 11',
              background: '#11100E',
            }}
          >
            <img
              src={customDeskImage}
              alt="Magnus 3D Executive Desk Configurator"
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(9,8,7,0.12) 0%, transparent 45%, rgba(9,8,7,0.88) 100%)',
              }}
            />

            {/* Floating Telemetry HUD */}
            <div
              style={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                right: 20,
                background: 'rgba(11, 10, 9, 0.86)',
                backdropFilter: 'blur(16px)',
                borderRadius: 'var(--radius-sm)',
                padding: '16px 20px',
                border: '1px solid rgba(201, 168, 76, 0.34)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    color: '#C9A84C',
                    marginBottom: 4,
                  }}
                >
                  Interactive 3D Studio
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: '#F4EFE6',
                  }}
                >
                  MOF Alaska Executive Suite
                </div>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 4,
                  background: 'rgba(45, 138, 78, 0.16)',
                  border: '1px solid rgba(45, 138, 78, 0.4)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: '#6EE7B7',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  whiteSpace: 'nowrap',
                }}
              >
                <CheckCircle2 size={13} /> WebGL Ready
              </div>
            </div>
          </div>
        </ImageCurtainReveal>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .designer-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .dyo-badges { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

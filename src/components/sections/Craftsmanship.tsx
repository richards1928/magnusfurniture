import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ruler, Factory, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/Reveal';

const steps = [
  {
    num: '01',
    icon: Ruler,
    title: 'Spatial Architecture',
    desc: 'We study your floor plan, headcount, acoustics, and executive workflow to engineer scaled 2D and 3D layout proposals before manufacturing begins.',
  },
  {
    num: '02',
    icon: Factory,
    title: 'Precision Fabrication',
    desc: 'Crafted in our Hyderabad workshop using commercial-grade cores, curated wood veneers, German CNC edge-banding, and powder-coated steel.',
  },
  {
    num: '03',
    icon: Truck,
    title: 'White-Glove Installation',
    desc: 'Our dedicated logistics and installation teams deliver, level, and wire-manage every workstation on schedule with zero site disruption.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Lifecycle Assurance',
    desc: 'Every unit clears a 15-point structural audit pre-dispatch and post-install, backed by our 5-year commercial warranty and rapid support.',
  },
];

export function Craftsmanship() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      style={{
        background: '#0D0C0A',
        padding: 'clamp(84px, 9vw, 136px) 0',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(244,239,230,0.06)',
      }}
    >
      {/* Precision Architectural Grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(201,168,76,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage:
            'radial-gradient(ellipse at 50% 45%, black 15%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 50% 45%, black 15%, transparent 78%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Reveal>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 28,
              marginBottom: 64,
            }}
          >
            <div>
              <div className="arch-eyebrow" style={{ marginBottom: 16 }}>
                Execution Protocol
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2rem, 3.8vw, 3.3rem)',
                  fontWeight: 300,
                  color: '#F4EFE6',
                  lineHeight: 1.08,
                  letterSpacing: '-0.025em',
                }}
              >
                From Blueprint to{' '}
                <span className="font-editorial" style={{ color: '#E8D5A3' }}>
                  Reality
                </span>
              </h2>
            </div>

            <p
              style={{
                fontSize: '0.96rem',
                color: 'rgba(244,239,230,0.56)',
                maxWidth: 440,
                lineHeight: 1.75,
              }}
            >
              Every corporate environment we deliver follows a disciplined
              four-stage engineering workflow built for timeline certainty.
            </p>
          </div>
        </Reveal>

        {/* Steps Grid */}
        <div
          className="craft-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
          }}
        >
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isH = hovered === i;
            return (
              <motion.div
                key={step.num}
                className="craft-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  padding: '32px 26px',
                  background: isH ? '#161411' : '#11100E',
                  borderRadius: 'var(--radius-md)',
                  border: isH
                    ? '1px solid rgba(201,168,76,0.48)'
                    : '1px solid rgba(244,239,230,0.08)',
                  transform: isH ? 'translateY(-4px)' : 'translateY(0)',
                  transition: 'all 0.32s cubic-bezier(0.16,1,0.3,1)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 28,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      letterSpacing: '0.16em',
                      color: isH ? '#E8D5A3' : 'rgba(201,168,76,0.6)',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    STEP {step.num}
                  </span>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 'var(--radius-sm)',
                      background: isH
                        ? 'rgba(201,168,76,0.16)'
                        : 'rgba(244,239,230,0.04)',
                      border: '1px solid rgba(201,168,76,0.22)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#C9A84C',
                      transition: 'background 0.25s ease',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    color: '#F4EFE6',
                    marginBottom: 12,
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.86rem',
                    color: 'rgba(244,239,230,0.58)',
                    lineHeight: 1.75,
                    flex: 1,
                  }}
                >
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <Reveal delay={0.18}>
          <div style={{ textAlign: 'center', marginTop: 56 }}>
            <MagneticButton
              to="/custom-furniture"
              variant="gold"
              size="lg"
              cursorLabel="START"
            >
              Start Your Corporate Project <ArrowRight size={15} />
            </MagneticButton>
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .craft-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 580px) {
          .craft-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

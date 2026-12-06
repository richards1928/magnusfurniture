import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal, ImageCurtainReveal } from '../ui/Reveal';

const PILLARS = [
  {
    code: '01',
    title: 'Quality',
    subtitle: 'Architectural Endurance',
    desc: 'Commercial-grade engineered cores, German edge-banding, and high-tensile powder-coated steel engineered to hold their poise across decades of executive use.',
  },
  {
    code: '02',
    title: 'Craftsmanship',
    subtitle: 'Precision Meets Artisanal Finish',
    desc: 'Every veneer grain is book-matched, every metallic inlay brushed by hand, and every joint inspected across a 15-point Hyderabad workshop protocol.',
  },
  {
    code: '03',
    title: 'Innovation',
    subtitle: 'Intelligent Spatial Engineering',
    desc: 'Concealed power raceways, seamless wireless charging plinths, acoustic partitioning, and live 3D spatial configuration before production begins.',
  },
  {
    code: '04',
    title: 'Workspace Productivity',
    subtitle: 'Biomechanically Tuned Focus',
    desc: 'Ergonomic geometry calibrated for executive endurance — elevating posture, acoustic serenity, and team velocity in modern corporate headquarters.',
  },
  {
    code: '05',
    title: 'Custom Furniture Solutions',
    subtitle: 'Millimeter-Exact Bespoke Builds',
    desc: 'Tailored dimensions, curated veneers, and corporate identity finishes crafted for 10-seat founder suites to 500-seat enterprise campuses.',
  },
];

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#F2EDE3',
        color: '#11100E',
        padding: 'clamp(88px, 10vw, 148px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* ── Monumental Editorial Manifesto Header ── */}
        <div
          className="bs-header-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.85fr)',
            gap: 'clamp(32px, 5vw, 80px)',
            alignItems: 'end',
            marginBottom: 'clamp(52px, 6vw, 88px)',
            paddingBottom: 'clamp(36px, 4vw, 56px)',
            borderBottom: '1px solid rgba(17, 16, 14, 0.14)',
          }}
        >
          <Reveal>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#8C6C24',
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 1,
                  background: '#8C6C24',
                  display: 'inline-block',
                }}
              />
              The Magnus Philosophy
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.3rem, 4.6vw, 4.4rem)',
                fontWeight: 300,
                color: '#090807',
                lineHeight: 1.03,
                letterSpacing: '-0.035em',
              }}
            >
              Furniture Engineered Like{' '}
              <span
                className="font-editorial"
                style={{ color: '#7D5E1B', fontWeight: 500 }}
              >
                Architecture.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p
              style={{
                fontSize: '1.05rem',
                color: '#4D473F',
                lineHeight: 1.8,
                marginBottom: 24,
              }}
            >
              Founded in Hyderabad and trusted by forward-thinking enterprises
              across India, Magnus Office Furniture unites sculptural Italian
              form, industrial durability, and ergonomic precision into cohesive
              workplace environments.
            </p>
            <MagneticButton
              to="/about"
              variant="obsidian"
              size="md"
              cursorLabel="STORY"
            >
              Discover Our Heritage <ArrowUpRight size={15} />
            </MagneticButton>
          </Reveal>
        </div>

        {/* ── Two-Column Editorial Split: Parallax Photography + 5 Brand Pillars ── */}
        <div
          className="bs-body-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 0.95fr) minmax(0, 1.15fr)',
            gap: 'clamp(36px, 5vw, 76px)',
            alignItems: 'start',
          }}
        >
          {/* Left Sticky Architectural Photography Frame */}
          <div className="bs-sticky-photo" style={{ position: 'sticky', top: 112 }}>
            <ImageCurtainReveal>
              <div
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  aspectRatio: '4 / 5',
                  background: '#171512',
                  boxShadow: '0 30px 70px rgba(17, 16, 14, 0.18)',
                }}
              >
                <motion.img
                  src="/assets/about/workspace.png"
                  alt="Magnus Architectural Craftsmanship"
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '114%',
                    objectFit: 'cover',
                    position: 'absolute',
                    top: '-7%',
                    left: 0,
                    y: reduced ? 0 : imgY,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, transparent 55%, rgba(9,8,7,0.82) 100%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 24,
                    left: 24,
                    right: 24,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    color: '#F4EFE6',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: '#E8D5A3',
                        marginBottom: 4,
                      }}
                    >
                      Kondapur Flagship · Hyderabad
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.15rem',
                        fontWeight: 600,
                      }}
                    >
                      Bespoke Corporate Studio
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: 'rgba(244,239,230,0.65)',
                    }}
                  >
                    17.45° N · 78.36° E
                  </div>
                </div>
              </div>
            </ImageCurtainReveal>

            {/* Editorial Quote */}
            <Reveal delay={0.18}>
              <blockquote
                style={{
                  marginTop: 28,
                  paddingLeft: 20,
                  borderLeft: '2px solid #C9A84C',
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '1.45rem',
                  lineHeight: 1.4,
                  color: '#221F1B',
                }}
              >
                “A great workspace does more than house a company — it elevates
                how leaders think, decide, and create.”
              </blockquote>
            </Reveal>
          </div>

          {/* Right: 5 Editorial Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.code} delay={index * 0.06}>
                <div
                  className="bs-pillar-row"
                  style={{
                    padding: '30px 0',
                    borderBottom: '1px solid rgba(17, 16, 14, 0.13)',
                    display: 'grid',
                    gridTemplateColumns: '56px 1fr',
                    gap: 20,
                    alignItems: 'start',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      color: '#8C6C24',
                      paddingTop: 6,
                    }}
                  >
                    {pillar.code}
                  </span>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 10,
                        marginBottom: 10,
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 'clamp(1.3rem, 2.2vw, 1.75rem)',
                          fontWeight: 600,
                          color: '#090807',
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {pillar.title}
                      </h3>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: '#6F675E',
                        }}
                      >
                        {pillar.subtitle}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: '#4D473F',
                        lineHeight: 1.75,
                        maxWidth: 580,
                      }}
                    >
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* Bottom Architectural Credibility Strip */}
            <Reveal delay={0.3}>
              <div
                style={{
                  marginTop: 36,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 16,
                  padding: '24px',
                  background: '#090807',
                  borderRadius: 'var(--radius-md)',
                  color: '#F4EFE6',
                }}
                className="bs-stats-strip"
              >
                {[
                  { num: '500+', label: 'Workspaces Delivered' },
                  { num: '15-Pt', label: 'Quality Certification' },
                  { num: '5 Yr', label: 'Commercial Warranty' },
                ].map((s) => (
                  <div key={s.label}>
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                        fontWeight: 700,
                        color: '#E8D5A3',
                      }}
                    >
                      {s.num}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'rgba(244,239,230,0.52)',
                        marginTop: 4,
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .bs-header-grid,
          .bs-body-grid {
            grid-template-columns: 1fr !important;
          }
          .bs-sticky-photo {
            position: static !important;
          }
        }
        @media (max-width: 540px) {
          .bs-pillar-row {
            grid-template-columns: 1fr !important;
            gap: 8px !important;
          }
          .bs-stats-strip {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

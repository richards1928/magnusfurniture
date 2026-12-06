import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, BadgeCheck } from 'lucide-react';
import { testimonials } from '../../data/content';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { Reveal } from '../ui/Reveal';

const trustBadges = [
  '4.9 / 5 Google Verified',
  '17+ Corporate Reviews',
  'Hyderabad Flagship Studio',
  'ISO Quality Certified',
];

export function TestimonialsCarousel() {
  const [items, setItems] = useState(testimonials);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    if (isSupabaseConfigured() && supabase) {
      supabase
        .from('testimonials')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .then(({ data }) => {
          if (data && data.length > 0) {
            const dbItems = data.map((t: any) => ({
              id: t.id,
              name: t.name,
              role: t.role || '',
              company: t.company || '',
              location: t.location || '',
              quote: t.quote,
              rating: t.rating || 5,
              avatar: t.avatar || '',
              featured: t.featured || false,
            }));
            setItems([...dbItems, ...testimonials]);
          }
        });
    }
  }, []);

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
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Reveal>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 24,
              marginBottom: 56,
            }}
          >
            <div>
              <div className="arch-eyebrow" style={{ marginBottom: 16 }}>
                Client Endorsements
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
                Trusted by{' '}
                <span className="font-editorial" style={{ color: '#E8D5A3' }}>
                  Modern Leaders
                </span>
              </h2>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 14,
                padding: '12px 20px',
                background: 'rgba(201,168,76,0.08)',
                border: '1px solid rgba(201,168,76,0.28)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div style={{ display: 'flex', gap: 3 }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#C9A84C" color="#C9A84C" />
                ))}
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  color: '#E8D5A3',
                }}
              >
                4.9 / 5
              </span>
              <span
                style={{
                  width: 1,
                  height: 14,
                  background: 'rgba(201,168,76,0.3)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'rgba(244,239,230,0.58)',
                }}
              >
                17+ Google Reviews
              </span>
            </div>
          </div>
        </Reveal>

        {/* Cards */}
        <div
          className="testimonials-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: 20,
            marginBottom: 52,
          }}
        >
          {items.slice(0, 3).map((t, i) => {
            const isH = hovered === t.id;
            const initials = t.name
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();
            return (
              <motion.div
                key={t.id}
                className="testimonial-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHovered(t.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  padding: '34px 30px',
                  background: isH ? '#161411' : '#11100E',
                  borderRadius: 'var(--radius-md)',
                  border: isH
                    ? '1px solid rgba(201,168,76,0.45)'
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
                    marginBottom: 22,
                  }}
                >
                  <div style={{ display: 'flex', gap: 3 }}>
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} size={13} fill="#C9A84C" color="#C9A84C" />
                    ))}
                  </div>
                  <Quote
                    size={26}
                    style={{
                      color: '#C9A84C',
                      opacity: isH ? 0.5 : 0.2,
                      transition: 'opacity 0.25s ease',
                    }}
                  />
                </div>

                <p
                  style={{
                    fontSize: '0.96rem',
                    color: '#EAE3D5',
                    lineHeight: 1.85,
                    flex: 1,
                    marginBottom: 28,
                    fontWeight: 300,
                  }}
                >
                  “{t.quote}”
                </p>

                <div
                  style={{
                    height: 1,
                    background: 'rgba(244,239,230,0.08)',
                    marginBottom: 20,
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 'var(--radius-sm)',
                      background:
                        'linear-gradient(135deg, rgba(201,168,76,0.22) 0%, rgba(201,168,76,0.06) 100%)',
                      border: '1px solid rgba(201,168,76,0.38)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      color: '#E8D5A3',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-heading)',
                      flexShrink: 0,
                    }}
                  >
                    {initials || 'M'}
                  </div>
                  <div>
                    <div
                      style={{
                        fontWeight: 600,
                        color: '#F4EFE6',
                        fontSize: '0.92rem',
                        marginBottom: 2,
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'rgba(244,239,230,0.42)',
                      }}
                    >
                      {t.role} · {t.location}
                    </div>
                  </div>
                  <div style={{ marginLeft: 'auto' }}>
                    <BadgeCheck size={17} color="#C9A84C" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Architectural Credibility Bar */}
        <Reveal delay={0.18}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            {trustBadges.map((label) => (
              <div
                key={label}
                style={{
                  padding: '10px 18px',
                  background: 'rgba(244,239,230,0.03)',
                  border: '1px solid rgba(244,239,230,0.08)',
                  borderRadius: 'var(--radius-sm)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'rgba(244,239,230,0.56)',
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

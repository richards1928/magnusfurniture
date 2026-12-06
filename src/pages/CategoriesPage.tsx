import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useCatalog } from '../products/services/catalogService';
import { Reveal } from '../components/ui/Reveal';

export function CategoriesPage() {
  const { categories, getProductsByCategory } = useCatalog();

  return (
    <div style={{ background: '#090807', minHeight: '100vh', paddingBottom: 112 }}>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(180deg, #090807 0%, #11100E 100%)',
          padding: '76px 0 58px',
          borderBottom: '1px solid rgba(244,239,230,0.08)',
        }}
      >
        <div className="container">
          <div className="arch-eyebrow" style={{ marginBottom: 16 }}>
            Curated Categories
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)',
              fontWeight: 300,
              color: '#F4EFE6',
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              marginBottom: 14,
            }}
          >
            Architectural{' '}
            <span className="font-editorial" style={{ color: '#E8D5A3' }}>
              Collections
            </span>
          </h1>
          <p
            style={{
              fontSize: '1.02rem',
              color: 'rgba(244,239,230,0.56)',
              maxWidth: 560,
              lineHeight: 1.75,
            }}
          >
            Browse every Magnus furniture category — from flagship executive MD
            tables and ergonomic seating to modular corporate workstations.
          </p>
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="container" style={{ marginTop: 52 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: 22,
          }}
        >
          {categories.map((cat, i) => {
            const sample = getProductsByCategory(cat.slug).find(
              (p) => p.hero || p.thumbnail
            );
            const previewImg = cat.image || sample?.hero || sample?.thumbnail || '';

            return (
              <Reveal key={cat.id} delay={Math.min(i * 0.04, 0.25)}>
                <Link
                  to={`/categories/${cat.slug}`}
                  data-cursor="EXPLORE"
                  style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      background: '#11100E',
                      border: '1px solid rgba(244,239,230,0.08)',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: '16 / 10',
                        background:
                          'radial-gradient(circle at 50% 44%, #FAF7F2 0%, #E7E0D3 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 18,
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {previewImg ? (
                        <img
                          src={previewImg}
                          alt={cat.name}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 12px 22px rgba(17,16,14,0.14))',
                          }}
                        />
                      ) : (
                        <span style={{ fontSize: '2.5rem' }}>{cat.icon}</span>
                      )}
                      <span
                        style={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          padding: '4px 10px',
                          background: 'rgba(9,8,7,0.82)',
                          border: '1px solid rgba(201,168,76,0.32)',
                          borderRadius: 3,
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          color: '#E8D5A3',
                          letterSpacing: '0.12em',
                        }}
                      >
                        {cat.productCount} PIECES
                      </span>
                    </div>

                    <div
                      style={{
                        padding: '22px 24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        flex: 1,
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.18rem',
                            fontWeight: 600,
                            color: '#F4EFE6',
                            marginBottom: 4,
                          }}
                        >
                          {cat.name}
                        </h3>
                        <p
                          style={{
                            fontSize: '0.84rem',
                            color: 'rgba(244,239,230,0.52)',
                            lineHeight: 1.5,
                          }}
                        >
                          {cat.description || `Explore our ${cat.name.toLowerCase()} range.`}
                        </p>
                      </div>
                      <ArrowUpRight size={18} color="#C9A84C" style={{ flexShrink: 0 }} />
                    </div>
                  </motion.div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

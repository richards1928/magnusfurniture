import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCatalog, type Product, type Category } from '../../products/services/catalogService';
import { ProductCard } from '../product/ProductCard';
import { ProductQuickViewModal } from '../product/ProductQuickViewModal';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/Reveal';
import '../../styles/ProductsPage.css';

const ALL = 'All';

function buildTabs(prods: Product[], allCategories?: Category[]) {
  const counts: Record<string, number> = {};
  prods.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  if (allCategories) {
    allCategories.forEach((c) => {
      if (counts[c.name] === undefined) {
        counts[c.name] = c.productCount || 0;
      }
    });
  }
  const cats = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name]) => name);
  return [ALL, ...cats];
}

export function FeaturedProducts() {
  const { products: allProducts, categories: allCategories } = useCatalog();
  const tabs = useMemo(
    () => buildTabs(allProducts, allCategories),
    [allProducts, allCategories]
  );
  const [activeTab, setActiveTab] = useState(ALL);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const base =
      activeTab === ALL
        ? allProducts
        : allProducts.filter(
            (p) => p.category.toLowerCase() === activeTab.toLowerCase()
          );
    return base.slice(0, 8);
  }, [activeTab, allProducts]);

  return (
    <section
      style={{
        background: '#0B0A08',
        padding: 'clamp(84px, 9vw, 136px) 0',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(244, 239, 230, 0.06)',
      }}
    >
      {/* Subtle Ambient Architectural Light */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-8%',
          left: '-6%',
          width: 580,
          height: 580,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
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
              marginBottom: 42,
            }}
          >
            <div>
              <div className="arch-eyebrow" style={{ marginBottom: 16 }}>
                Curated Catalogue
              </div>

              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.1rem, 4vw, 3.5rem)',
                  fontWeight: 300,
                  color: '#F4EFE6',
                  lineHeight: 1.06,
                  letterSpacing: '-0.025em',
                }}
              >
                Signature{' '}
                <span className="font-editorial" style={{ color: '#E8D5A3' }}>
                  Collections
                </span>
              </h2>

              <p
                style={{
                  marginTop: 14,
                  fontSize: '0.98rem',
                  color: 'rgba(244, 239, 230, 0.56)',
                  lineHeight: 1.7,
                  maxWidth: 500,
                }}
              >
                Architectural desks, ergonomic seating, and modular systems
                crafted for decisive modern enterprises.
              </p>
            </div>

            <MagneticButton to="/products" variant="outline" size="md">
              View All {allProducts.length} Pieces <ArrowRight size={14} />
            </MagneticButton>
          </div>
        </Reveal>

        {/* ── Animated Architectural Category Tabs ── */}
        <div
          className="featured-tabs-container"
          role="tablist"
          aria-label="Filter signature collections"
          style={{
            marginBottom: 40,
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            paddingBottom: 16,
            borderBottom: '1px solid rgba(244, 239, 230, 0.08)',
          }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveTab(tab)}
                style={{
                  position: 'relative',
                  padding: '9px 18px',
                  borderRadius: 'var(--radius-sm)',
                  border: isActive
                    ? '1px solid rgba(201,168,76,0.65)'
                    : '1px solid rgba(244,239,230,0.09)',
                  background: isActive ? 'transparent' : 'rgba(244,239,230,0.02)',
                  color: isActive ? '#090807' : 'rgba(244,239,230,0.62)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.78rem',
                  fontWeight: isActive ? 700 : 400,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'color 0.25s ease, border-color 0.25s ease',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="featured-tab-bg"
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(135deg, #D8B863 0%, #B8923A 100%)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{tab}</span>
              </button>
            );
          })}
        </div>

        {/* ── Products Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="featured-products-grid"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
              gap: 22,
            }}
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  padding: '64px 20px',
                  color: 'rgba(244,239,230,0.68)',
                  background: '#11100E',
                  borderRadius: 'var(--radius-md)',
                  border: '1px dashed rgba(201,168,76,0.28)',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 600,
                    color: '#F4EFE6',
                    marginBottom: 8,
                  }}
                >
                  New pieces arriving soon in {activeTab}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'rgba(244,239,230,0.5)',
                  }}
                >
                  Explore our other collections or commission a bespoke build to
                  your exact specifications.
                </p>
              </div>
            ) : (
              filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </motion.div>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom Architectural CTA Strip ── */}
        <Reveal delay={0.14}>
          <div
            style={{
              marginTop: 64,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 24,
              padding: 'clamp(24px, 3vw, 36px)',
              background: '#11100E',
              border: '1px solid rgba(244,239,230,0.08)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                  marginBottom: 6,
                }}
              >
                Bespoke Manufacturing
              </div>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: '#F4EFE6',
                  maxWidth: 540,
                }}
              >
                Need custom dimensions, corporate color matching, or bulk
                floor-plate pricing?
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <MagneticButton to="/products" variant="gold" size="md">
                Browse Full Catalogue <ArrowRight size={14} />
              </MagneticButton>
              <MagneticButton to="/custom-furniture" variant="outline" size="md">
                Request Custom Build
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Interactive Quick Inspect Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Phone, Check, Compass } from 'lucide-react';
import type { Product } from '../../products/services/catalogService';
import { MagneticButton } from '../ui/MagneticButton';

export function ProductQuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const images = product
    ? Array.from(
        new Set(
          [product.hero, product.thumbnail, ...(product.images || [])].filter(
            Boolean
          ) as string[]
        )
      )
    : [];

  const firstImg = images[0] || '';
  const [activeImg, setActiveImg] = useState<string>(firstImg);

  useEffect(() => {
    setActiveImg(firstImg);
  }, [product?.id, firstImg]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  const features =
    product?.features && product.features.length > 0
      ? product.features.slice(0, 4)
      : [
          'Commercial-Grade Engineered Wood & Metal',
          'Integrated Cable & Wire Management',
          'Scratch-Resistant Architectural Finish',
          'Backed by Magnus Commercial Warranty',
        ];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick inspect ${product.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 600,
            background: 'rgba(5, 5, 4, 0.84)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(14px, 3vw, 32px)',
          }}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="pqv-modal"
            style={{
              width: '100%',
              maxWidth: 960,
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#11100E',
              border: '1px solid rgba(201, 168, 76, 0.3)',
              borderRadius: 'var(--radius-md)',
              boxShadow: '0 40px 100px rgba(0, 0, 0, 0.72)',
              display: 'grid',
              gridTemplateColumns: '1.05fr 1fr',
              position: 'relative',
            }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick inspect"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 10,
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(9, 8, 7, 0.82)',
                border: '1px solid rgba(244, 239, 230, 0.16)',
                color: '#F4EFE6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>

            {/* Left: Studio Plinth Image Stage */}
            <div
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, #FAF7F2 0%, #E7E0D3 100%)',
                padding: 'clamp(22px, 3vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 340,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 260,
                }}
              >
                {activeImg ? (
                  <img
                    src={activeImg}
                    alt={product.name}
                    style={{
                      width: '100%',
                      maxHeight: 380,
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 16px 32px rgba(15,12,8,0.16))',
                    }}
                  />
                ) : (
                  <div style={{ color: '#6F675E', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    Preview Unavailable
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginTop: 18,
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  {images.slice(0, 4).map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImg(src)}
                      style={{
                        width: 56,
                        height: 56,
                        padding: 4,
                        borderRadius: 4,
                        background: '#FFFFFF',
                        border:
                          activeImg === src
                            ? '2px solid #C9A84C'
                            : '1px solid rgba(17,16,14,0.14)',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={src}
                        alt=""
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Telemetry & Specs */}
            <div
              style={{
                padding: 'clamp(24px, 3.2vw, 38px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: '#C9A84C',
                    }}
                  >
                    {product.category}
                  </span>
                  <span style={{ color: 'rgba(244,239,230,0.2)' }}>·</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      color: 'rgba(244,239,230,0.42)',
                    }}
                  >
                    {product.id}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.75rem',
                    fontWeight: 600,
                    color: '#F4EFE6',
                    marginBottom: 12,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {product.name}
                </h3>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'rgba(244,239,230,0.62)',
                    lineHeight: 1.72,
                    marginBottom: 20,
                  }}
                >
                  {product.description ||
                    product.shortDescription ||
                    'Architectural office furniture engineered by Magnus for executive distinction and commercial longevity.'}
                </p>

                {/* Dimensions & Material */}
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
                        color: '#C9A84C',
                        marginBottom: 4,
                      }}
                    >
                      Dimensions
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#F4EFE6' }}>
                      {product.dimensions || 'Standard & Custom Sizes'}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: '#C9A84C',
                        marginBottom: 4,
                      }}
                    >
                      Material
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#F4EFE6' }}>
                      {product.material || 'Commercial Wood & Steel'}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    marginBottom: 26,
                  }}
                >
                  {features.map((f, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: '0.84rem',
                        color: 'rgba(244,239,230,0.74)',
                      }}
                    >
                      <Check size={13} color="#C9A84C" style={{ flexShrink: 0 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <MagneticButton
                  to={`/products/${product.slug}`}
                  variant="gold"
                  size="md"
                  style={{ width: '100%' }}
                  onClick={onClose}
                >
                  Open Full Specification <ArrowUpRight size={15} />
                </MagneticButton>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <a
                    href={`https://wa.me/919090626207?text=${encodeURIComponent(
                      `Hello Magnus, I would like a quote for ${product.name} (${product.id}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 7,
                      padding: '11px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid rgba(201,168,76,0.34)',
                      color: '#E8D5A3',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Phone size={13} /> Enquire Now
                  </a>
                  <Link
                    to="/designer"
                    onClick={onClose}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 7,
                      padding: '11px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid rgba(244,239,230,0.16)',
                      color: '#F4EFE6',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Compass size={13} color="#C9A84C" /> Customize 3D
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          <style>{`
            @media (max-width: 780px) {
              .pqv-modal {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

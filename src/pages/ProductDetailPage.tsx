import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Shield,
  Truck,
  Settings,
  Phone,
  MessageCircle,
  Compass,
  Send,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { useCatalog } from '../products/services/catalogService';
import { leadsService } from '../admin/services/leads.service';
import { ProductCard } from '../components/product/ProductCard';
import { MagneticButton } from '../components/ui/MagneticButton';

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'><rect width='100%' height='100%' fill='%23f5f1e8'/><text x='50%' y='50%' font-family='sans-serif' font-size='22' font-weight='600' fill='%238c8277' text-anchor='middle'>MAGNUS STUDIO</text></svg>";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { getProductBySlug, getProductsByCategory } = useCatalog();
  const product = getProductBySlug(slug!);
  const passedImage = (location.state as { image?: string } | null)?.image;

  const uniqueImages = useMemo(() => {
    const raw = product
      ? [
          passedImage,
          product.hero,
          product.thumbnail,
          ...(product.images || []),
        ].filter(Boolean) as string[]
      : passedImage
        ? [passedImage]
        : [];
    return Array.from(new Set(raw));
  }, [product, passedImage]);

  const [activeImage, setActiveImage] = useState(
    passedImage || uniqueImages[0] || ''
  );
  const [imgError, setImgError] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(
    null
  );

  // Direct Quote Enquiry Drawer State
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqNotes, setEnqNotes] = useState('');
  const [enqSubmitting, setEnqSubmitting] = useState(false);
  const [enqSuccess, setEnqSuccess] = useState(false);
  const [enqError, setEnqError] = useState<string | null>(null);

  useEffect(() => {
    const target = passedImage || uniqueImages[0] || '';
    setActiveImage(target);
    setImgError(false);
    setEnqSuccess(false);
    setEnqError(null);
  }, [product?.id, slug, passedImage, uniqueImages]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return getProductsByCategory(product.categorySlug)
      .filter((p) => p.id !== product.id)
      .slice(0, 4);
  }, [product, getProductsByCategory]);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || enqSubmitting) return;
    setEnqSubmitting(true);
    setEnqError(null);
    try {
      await leadsService.create({
        name: enqName.trim(),
        email: enqEmail.trim().toLowerCase(),
        phone: enqPhone.trim(),
        source: 'website',
        productInterest: `${product.name} (${product.id})`,
        message:
          enqNotes.trim() ||
          `Requesting pricing & availability for ${product.name}.`,
        status: 'new',
        notes: '',
      });
      setEnqSuccess(true);
      setEnqName('');
      setEnqPhone('');
      setEnqEmail('');
      setEnqNotes('');
    } catch (err) {
      setEnqError(
        err instanceof Error
          ? err.message
          : 'Could not send enquiry right now. Please call 9090 626 207.'
      );
    } finally {
      setEnqSubmitting(false);
    }
  };

  if (!product) {
    return (
      <div
        style={{
          background: '#090807',
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 20,
          padding: '40px 20px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ color: '#F4EFE6' }}>Piece not found in catalogue</h2>
        <MagneticButton onClick={() => navigate('/products')} variant="gold">
          Return to Catalogue
        </MagneticButton>
      </div>
    );
  }

  const currentImgSrc =
    imgError || !activeImage ? PLACEHOLDER_IMAGE : activeImage;
  const displayFeatures =
    product.features && product.features.length > 0
      ? product.features
      : [
          'Ergonomic & Architectural Office Design',
          'Commercial-Grade Engineered Wood & Metal Build',
          'Integrated Concealed Cable & Power Routing',
          'Scratch-Resistant Executive Surface Finish',
        ];

  return (
    <div style={{ background: '#090807', minHeight: '100vh', paddingBottom: 112 }}>
      {/* Breadcrumb Bar */}
      <div
        style={{
          background: '#11100E',
          borderBottom: '1px solid rgba(244, 239, 230, 0.08)',
        }}
      >
        <div
          className="container"
          style={{
            paddingTop: 16,
            paddingBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <Link to="/" style={{ color: 'rgba(244,239,230,0.48)' }}>
            Home
          </Link>
          <ChevronRight size={11} color="rgba(244,239,230,0.3)" />
          <Link to="/products" style={{ color: 'rgba(244,239,230,0.48)' }}>
            Products
          </Link>
          <ChevronRight size={11} color="rgba(244,239,230,0.3)" />
          <Link
            to={`/categories/${product.categorySlug}`}
            style={{ color: 'rgba(244,239,230,0.58)' }}
          >
            {product.category}
          </Link>
          <ChevronRight size={11} color="rgba(244,239,230,0.3)" />
          <span style={{ color: '#E8D5A3' }}>{product.name}</span>
        </div>
      </div>

      <div className="container" style={{ marginTop: 36 }}>
        <Link
          to="/products"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: 'rgba(244,239,230,0.58)',
            marginBottom: 28,
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          <ArrowLeft size={14} color="#C9A84C" /> Back to Collection
        </Link>

        {/* Main 2-Column Stage */}
        <div
          className="product-detail-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: 'clamp(32px, 5vw, 68px)',
            alignItems: 'start',
          }}
        >
          {/* Left: Interactive Studio Plinth Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'sticky', top: 108 }}
            className="pdp-sticky-gallery"
          >
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setZoomOrigin({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                });
              }}
              onMouseLeave={() => setZoomOrigin(null)}
              data-cursor="ZOOM"
              style={{
                width: '100%',
                aspectRatio: '4 / 3.6',
                borderRadius: 'var(--radius-md)',
                background:
                  'radial-gradient(circle at 50% 44%, #FAF7F2 0%, #E5DDD0 100%)',
                border: '1px solid rgba(201, 168, 76, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
                position: 'relative',
                overflow: 'hidden',
                cursor: 'zoom-in',
                boxShadow: '0 28px 72px rgba(0, 0, 0, 0.45)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImgSrc}
                  src={currentImgSrc}
                  alt={product.name}
                  loading="eager"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onError={() => {
                    if (activeImage !== product.hero && product.hero) {
                      setActiveImage(product.hero);
                    } else {
                      setImgError(true);
                    }
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    padding: 28,
                    filter: 'drop-shadow(0 18px 34px rgba(15, 12, 8, 0.16))',
                    transformOrigin: zoomOrigin
                      ? `${zoomOrigin.x}% ${zoomOrigin.y}%`
                      : '50% 50%',
                    transform: zoomOrigin ? 'scale(1.45)' : 'scale(1)',
                    transition: 'transform 0.22s ease-out',
                  }}
                />
              </AnimatePresence>

              {product.badge && (
                <span
                  style={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    background: '#090807',
                    color: '#E8D5A3',
                    border: '1px solid rgba(201,168,76,0.45)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    padding: '6px 12px',
                    borderRadius: 3,
                    zIndex: 2,
                  }}
                >
                  {product.badge}
                </span>
              )}

              <span
                style={{
                  position: 'absolute',
                  bottom: 14,
                  right: 16,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '9.5px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'rgba(17, 16, 14, 0.45)',
                  pointerEvents: 'none',
                }}
              >
                Hover to Magnify
              </span>
            </div>

            {uniqueImages.length > 1 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 12,
                }}
              >
                {uniqueImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setActiveImage(img);
                      setImgError(false);
                    }}
                    style={{
                      aspectRatio: '1',
                      borderRadius: 'var(--radius-sm)',
                      background:
                        'radial-gradient(circle, #FAF7F2 0%, #E7E0D3 100%)',
                      border: `2px solid ${
                        activeImage === img
                          ? '#C9A84C'
                          : 'rgba(244,239,230,0.12)'
                      }`,
                      overflow: 'hidden',
                      padding: 8,
                      transition: 'border-color 0.2s ease',
                    }}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                      }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right: Editorial Specs & Enquiry */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                }}
              >
                {product.category}
              </span>
              <span style={{ color: 'rgba(244,239,230,0.22)' }}>·</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'rgba(244,239,230,0.4)',
                }}
              >
                SKU: {product.id}
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                fontWeight: 600,
                color: '#F4EFE6',
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                marginBottom: 18,
              }}
            >
              {product.name}
            </h1>

            <p
              style={{
                fontSize: '1.02rem',
                color: 'rgba(244,239,230,0.66)',
                lineHeight: 1.8,
                marginBottom: 28,
              }}
            >
              {product.description ||
                product.shortDescription ||
                'Engineered by Magnus Office Furniture for contemporary executive suites, balancing sculptural form with enduring commercial performance.'}
            </p>

            {/* Primary Enquiry Actions */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                }}
                className="pdp-action-row"
              >
                <MagneticButton
                  variant="gold"
                  size="lg"
                  style={{ width: '100%' }}
                  onClick={() => setEnquiryOpen((v) => !v)}
                >
                  <Send size={14} /> Request Quote
                </MagneticButton>

                <MagneticButton
                  href={`https://wa.me/919090626207?text=${encodeURIComponent(
                    `Hello Magnus, I'm interested in ${product.name} (${product.id}).`
                  )}`}
                  target="_blank"
                  variant="outline"
                  size="lg"
                  style={{
                    width: '100%',
                    borderColor: 'rgba(37, 211, 102, 0.45)',
                    color: '#86EFAC',
                  }}
                >
                  <MessageCircle size={15} /> WhatsApp Enquiry
                </MagneticButton>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                }}
                className="pdp-action-row"
              >
                <a
                  href="tel:9090626207"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '13px 18px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(244,239,230,0.14)',
                    background: '#11100E',
                    color: '#F4EFE6',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.78rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Phone size={14} color="#C9A84C" /> Call 9090 626 207
                </a>
                <Link
                  to="/designer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '13px 18px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(201,168,76,0.28)',
                    background: 'rgba(201,168,76,0.06)',
                    color: '#E8D5A3',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.78rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Compass size={14} /> Customize in 3D
                </Link>
              </div>
            </div>

            {/* Expandable Direct Quote Enquiry Form */}
            <AnimatePresence>
              {enquiryOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden', marginBottom: 28 }}
                >
                  <div
                    style={{
                      padding: 24,
                      background: '#11100E',
                      border: '1px solid rgba(201,168,76,0.35)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    {enqSuccess ? (
                      <div style={{ textAlign: 'center', padding: '16px 0' }}>
                        <CheckCircle2
                          size={34}
                          color="#6EE7B7"
                          style={{ margin: '0 auto 10px' }}
                        />
                        <h4 style={{ color: '#F4EFE6', marginBottom: 6 }}>
                          Enquiry Received
                        </h4>
                        <p style={{ fontSize: '0.88rem', color: 'rgba(244,239,230,0.6)' }}>
                          Our Kondapur showroom specialist will share tailored
                          pricing for {product.name} shortly.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleEnquirySubmit}>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: '#C9A84C',
                            marginBottom: 14,
                          }}
                        >
                          Direct Pricing &amp; Specification Request
                        </div>

                        {enqError && (
                          <div
                            style={{
                              padding: '10px 12px',
                              marginBottom: 14,
                              borderRadius: 4,
                              background: 'rgba(192,57,43,0.16)',
                              border: '1px solid rgba(192,57,43,0.45)',
                              color: '#FCA5A5',
                              fontSize: '0.82rem',
                            }}
                          >
                            {enqError}
                          </div>
                        )}

                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 12,
                            marginBottom: 12,
                          }}
                        >
                          <input
                            type="text"
                            required
                            placeholder="Your Name *"
                            value={enqName}
                            onChange={(e) => setEnqName(e.target.value)}
                            style={inputStyle}
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Phone Number *"
                            value={enqPhone}
                            onChange={(e) => setEnqPhone(e.target.value)}
                            style={inputStyle}
                          />
                        </div>
                        <input
                          type="email"
                          required
                          placeholder="Work Email *"
                          value={enqEmail}
                          onChange={(e) => setEnqEmail(e.target.value)}
                          style={{ ...inputStyle, width: '100%', marginBottom: 12 }}
                        />
                        <textarea
                          rows={2}
                          placeholder="Quantity, custom dimensions, or finish preference..."
                          value={enqNotes}
                          onChange={(e) => setEnqNotes(e.target.value)}
                          style={{
                            ...inputStyle,
                            width: '100%',
                            marginBottom: 14,
                            resize: 'vertical',
                          }}
                        />
                        <MagneticButton
                          type="submit"
                          variant="gold"
                          size="md"
                          disabled={enqSubmitting}
                          style={{ width: '100%' }}
                        >
                          {enqSubmitting ? 'Sending Request...' : 'Submit Quote Request'}
                        </MagneticButton>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Technical Specifications Matrix */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
                padding: 22,
                background: '#11100E',
                border: '1px solid rgba(244,239,230,0.08)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 24,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: '#C9A84C',
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    marginBottom: 6,
                  }}
                >
                  Dimensions
                </div>
                <div style={{ color: '#F4EFE6', fontSize: '0.92rem' }}>
                  {product.dimensions || 'Standard & Custom Sizes Available'}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: '#C9A84C',
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    marginBottom: 6,
                  }}
                >
                  Materials
                </div>
                <div style={{ color: '#F4EFE6', fontSize: '0.92rem' }}>
                  {product.material || 'Commercial Engineered Wood & Steel'}
                </div>
              </div>
            </div>

            {/* Key Engineering Features */}
            <div
              style={{
                padding: 24,
                background: '#11100E',
                border: '1px solid rgba(244,239,230,0.08)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 24,
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#E8D5A3',
                  marginBottom: 16,
                }}
              >
                Engineering Highlights
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {displayFeatures.map((f, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      color: 'rgba(244,239,230,0.78)',
                      fontSize: '0.92rem',
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: 'rgba(201,168,76,0.14)',
                        border: '1px solid rgba(201,168,76,0.35)',
                        color: '#C9A84C',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Check size={12} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Guarantees Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 10,
              }}
              className="pdp-guarantees"
            >
              {[
                { icon: Shield, label: 'Commercial Warranty' },
                { icon: Truck, label: 'White-Glove Delivery' },
                { icon: Settings, label: 'On-Site Assembly' },
              ].map((g) => (
                <div
                  key={g.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 14px',
                    background: 'rgba(244,239,230,0.03)',
                    border: '1px solid rgba(244,239,230,0.08)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.78rem',
                    color: 'rgba(244,239,230,0.72)',
                  }}
                >
                  <g.icon size={15} color="#C9A84C" style={{ flexShrink: 0 }} />
                  <span>{g.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Pieces */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: 96, paddingTop: 64, borderTop: '1px solid rgba(244,239,230,0.08)' }}>
            <div style={{ marginBottom: 32 }}>
              <div className="arch-eyebrow" style={{ marginBottom: 12 }}>
                More in {product.category}
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                  fontWeight: 300,
                  color: '#F4EFE6',
                }}
              >
                Complementary{' '}
                <span className="font-editorial" style={{ color: '#E8D5A3' }}>
                  Pieces
                </span>
              </h2>
            </div>

            <div className="products-grid">
              {relatedProducts.map((rp) => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 960px) {
          .product-detail-grid {
            grid-template-columns: 1fr !important;
          }
          .pdp-sticky-gallery {
            position: static !important;
          }
        }
        @media (max-width: 560px) {
          .pdp-action-row,
          .pdp-guarantees {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '11px 14px',
  borderRadius: '4px',
  border: '1px solid rgba(244,239,230,0.14)',
  background: '#090807',
  color: '#F4EFE6',
  fontFamily: 'var(--font-body)',
  fontSize: '0.88rem',
};

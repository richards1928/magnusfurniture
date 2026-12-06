import { Link } from 'react-router-dom';
import { Eye, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '../../products/services/catalogService';
import { MagnusMonogram } from '../ui/MagnusLogo';

export function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
}) {
  const [loaded, setLoaded] = useState(false);

  const imgSrc = product.hero || product.thumbnail || '';

  return (
    <Link
      to={`/products/${product.slug}`}
      state={{ image: imgSrc }}
      className="premium-product-card"
      data-cursor="VIEW"
    >
      {/* Image Stage */}
      <div className="premium-product-card__image-wrap">
        <div
          className={`premium-product-card__image-bg${imgSrc && !loaded ? ' is-loading' : ''}`}
        >
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={product.name}
              loading="lazy"
              ref={(el) => {
                if (el && el.complete && !loaded) {
                  setLoaded(true);
                }
              }}
              onLoad={() => setLoaded(true)}
            />
          ) : (
            <div className="premium-product-card__image-icon">
              <MagnusMonogram size={42} color="gold" />
            </div>
          )}
        </div>

        {/* Category Badge */}
        <span className="premium-product-card__badge">{product.category}</span>

        {/* Product Badge */}
        {product.badge && (
          <span className="premium-product-card__product-badge">
            {product.badge}
          </span>
        )}

        {/* Quick Inspect Action */}
        <div className="premium-product-card__overlay">
          {onQuickView ? (
            <button
              type="button"
              className="premium-product-card__quick-view"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView(product);
              }}
            >
              <Eye size={13} />
              Quick Inspect
            </button>
          ) : (
            <span className="premium-product-card__quick-view">
              <Eye size={13} />
              Inspect Piece
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="premium-product-card__body">
        <div className="premium-product-card__meta-row">
          <span className="premium-product-card__category">
            {product.category}
          </span>
          <span className="premium-product-card__sku">{product.id}</span>
        </div>

        <h3 className="premium-product-card__name">{product.name}</h3>

        <p className="premium-product-card__desc">
          {product.shortDescription ||
            product.description ||
            'Engineered commercial office furniture crafted for executive spaces.'}
        </p>

        {/* Footer */}
        <div className="premium-product-card__footer">
          <span className="premium-product-card__spec-note">
            {product.dimensions ? product.dimensions.split(',')[0] : 'Custom Sizing'}
          </span>
          <span className="premium-product-card__quote-btn">
            Details <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}

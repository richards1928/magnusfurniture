import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Search } from 'lucide-react';
import { useCatalog, type Product } from '../products/services/catalogService';
import { ProductCard } from '../components/product/ProductCard';
import { ProductQuickViewModal } from '../components/product/ProductQuickViewModal';
import '../styles/ProductsPage.css';

type SortOrder = 'recommended' | 'name-asc' | 'name-desc';

export function ProductsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { products, categories, getCategoryBySlug, getProductsByCategory } =
    useCatalog();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOrder>('recommended');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const currentCategory = slug ? getCategoryBySlug(slug) : null;
  const baseProducts = currentCategory
    ? getProductsByCategory(slug!)
    : products;

  const displayProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? baseProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.id.toLowerCase().includes(q) ||
            (p.description || '').toLowerCase().includes(q)
        )
      : baseProducts;

    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }
    return filtered;
  }, [baseProducts, searchQuery, sortBy]);

  const description = currentCategory?.description
    ? currentCategory.description
    : 'Explore our complete architectural range of executive desks, ergonomic seating, and modular corporate systems.';

  return (
    <div style={{ background: '#090807', minHeight: '100vh' }}>
      {/* ── Architectural Hero Banner ── */}
      <div className="products-hero">
        <div className="products-hero__inner container">
          {/* Breadcrumb */}
          <motion.nav
            className="products-breadcrumb"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>
            <ChevronRight size={11} className="products-breadcrumb__separator" />
            {currentCategory ? (
              <>
                <Link to="/products">Products</Link>
                <ChevronRight
                  size={11}
                  className="products-breadcrumb__separator"
                />
                <span className="products-breadcrumb__current">
                  {currentCategory.name}
                </span>
              </>
            ) : (
              <span className="products-breadcrumb__current">Collection</span>
            )}
          </motion.nav>

          {/* Overline */}
          <motion.div
            className="products-hero__overline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <span className="products-hero__overline-bar" />
            Magnus Architectural Catalogue
            <span className="products-hero__overline-bar" />
          </motion.div>

          {/* Title */}
          <motion.h1
            className="products-hero__title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
          >
            {currentCategory ? currentCategory.name : 'Office Furniture'}{' '}
            <strong>Collection</strong>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="products-hero__subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            {description}
          </motion.p>
        </div>
      </div>

      {/* ── Mobile / Tablet Horizontal Category Selector ── */}
      <div className="container">
        <div className="products-mobile-cats" aria-label="Category filter">
          <Link
            to="/products"
            className={`products-mobile-cat-pill${!slug ? ' products-mobile-cat-pill--active' : ''}`}
          >
            All ({products.length})
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categories/${cat.slug}`}
              className={`products-mobile-cat-pill${slug === cat.slug ? ' products-mobile-cat-pill--active' : ''}`}
            >
              {cat.name} ({cat.productCount})
            </Link>
          ))}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="products-layout container">
        {/* Desktop Sidebar Filter Panel */}
        <aside className="products-filter-panel">
          <div className="products-filter-panel__header">
            <div className="products-filter-panel__accent-bar" />
            <span className="products-filter-panel__title">Collections</span>
          </div>
          <ul className="products-filter-list">
            <li>
              <Link
                to="/products"
                className={`products-filter-item${!slug ? ' products-filter-item--active' : ''}`}
              >
                <span>All Products</span>
                <span className="products-filter-item__count">
                  {products.length}
                </span>
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/categories/${cat.slug}`}
                  className={`products-filter-item${slug === cat.slug ? ' products-filter-item--active' : ''}`}
                >
                  <span>{cat.name}</span>
                  <span className="products-filter-item__count">
                    {cat.productCount}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Product Grid Column */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Search + Sort Bar */}
          <div className="products-sort-bar">
            <div className="products-sort-bar__count">
              Showing <strong>{displayProducts.length}</strong>{' '}
              {displayProducts.length === 1 ? 'piece' : 'pieces'}
              {currentCategory && (
                <>
                  {' '}
                  in <strong>{currentCategory.name}</strong>
                </>
              )}
            </div>

            <div className="products-controls">
              <div className="products-search-wrap">
                <Search
                  size={14}
                  color="#C9A84C"
                  style={{
                    position: 'absolute',
                    left: 12,
                    pointerEvents: 'none',
                  }}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search models or SKU..."
                  aria-label="Search products"
                  className="products-search-input"
                />
              </div>

              <select
                className="products-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOrder)}
                aria-label="Sort products"
              >
                <option value="recommended">Recommended</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>

          {displayProducts.length > 0 ? (
            <div className="products-grid">
              {displayProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(i * 0.03, 0.3),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="products-empty">
              <p style={{ color: '#F4EFE6', marginBottom: 8, fontWeight: 500 }}>
                No matching pieces found.
              </p>
              <p style={{ fontSize: '0.88rem', color: 'rgba(244,239,230,0.48)' }}>
                Try clearing your search or browse another collection.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Optional Interactive Quick Inspect Modal */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

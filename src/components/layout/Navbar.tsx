import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Compass } from 'lucide-react';
import { MagnusWordmark } from '../ui/MagnusLogo';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Custom Furniture', path: '/custom-furniture' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = isScrolled || !isHome || mobileOpen;

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 'var(--nav-height)',
          zIndex: 'var(--z-sticky)' as unknown as number,
          background: solidHeader
            ? 'rgba(9, 8, 7, 0.88)'
            : 'linear-gradient(180deg, rgba(9, 8, 7, 0.72) 0%, rgba(9, 8, 7, 0) 100%)',
          backdropFilter: solidHeader ? 'blur(20px) saturate(160%)' : 'none',
          WebkitBackdropFilter: solidHeader ? 'blur(20px) saturate(160%)' : 'none',
          borderBottom: solidHeader
            ? '1px solid rgba(201, 168, 76, 0.16)'
            : '1px solid rgba(244, 239, 230, 0.06)',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: solidHeader ? '0 8px 32px rgba(0, 0, 0, 0.42)' : 'none',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '100%',
            gap: 20,
          }}
        >
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <MagnusWordmark height={36} color="white" />
          </Link>

          {/* Desktop Links */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(16px, 2vw, 30px)',
            }}
            className="nav-desktop"
          >
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path !== '/' && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.76rem',
                    fontWeight: isActive ? 600 : 400,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: isActive ? '#E8D5A3' : 'rgba(244, 239, 230, 0.72)',
                    textDecoration: 'none',
                    position: 'relative',
                    padding: '6px 0',
                    transition: 'color 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 1.5,
                        background:
                          'linear-gradient(90deg, transparent, #C9A84C, transparent)',
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Actions + Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link
              to="/designer"
              className="nav-desktop"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 16px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(244, 239, 230, 0.16)',
                background: 'rgba(244, 239, 230, 0.04)',
                color: '#F4EFE6',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(201, 168, 76, 0.55)';
                e.currentTarget.style.color = '#E8D5A3';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(244, 239, 230, 0.16)';
                e.currentTarget.style.color = '#F4EFE6';
              }}
            >
              <Compass size={13} color="#C9A84C" />
              3D Studio
            </Link>

            <a
              href="tel:9090626207"
              className="nav-desktop btn-sheen"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontFamily: 'var(--font-heading)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#090807',
                background: 'linear-gradient(135deg, #D8B863 0%, #B8923A 100%)',
                padding: '10px 20px',
                borderRadius: 'var(--radius-sm)',
                transition: 'all 0.25s ease',
                boxShadow: '0 4px 18px rgba(201, 168, 76, 0.26)',
                whiteSpace: 'nowrap',
              }}
            >
              <Phone size={12} />
              Get a Quote
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="nav-mobile-toggle"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              style={{
                display: 'none',
                width: 44,
                height: 44,
                alignItems: 'center',
                justifyContent: 'center',
                color: '#F4EFE6',
                background: 'rgba(244, 239, 230, 0.05)',
                border: '1px solid rgba(201, 168, 76, 0.25)',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Architectural Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 'var(--nav-height)',
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(9, 8, 7, 0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              zIndex: 'var(--z-overlay)' as unknown as number,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '28px var(--side-padding) 36px',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {navLinks.map((link, i) => {
                const isActive =
                  location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path));
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      to={link.path}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px 0',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.3rem',
                        fontWeight: isActive ? 600 : 300,
                        color: isActive ? '#E8D5A3' : '#F4EFE6',
                        borderBottom: '1px solid rgba(244, 239, 230, 0.08)',
                        letterSpacing: '0.02em',
                      }}
                    >
                      <span>{link.label}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          color: isActive
                            ? '#C9A84C'
                            : 'rgba(244, 239, 230, 0.3)',
                        }}
                      >
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginTop: 28,
              }}
            >
              <Link
                to="/designer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '15px 24px',
                  border: '1px solid rgba(201, 168, 76, 0.4)',
                  borderRadius: 'var(--radius-sm)',
                  color: '#E8D5A3',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  fontSize: '0.82rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                <Compass size={16} /> Launch 3D Workspace Studio
              </Link>
              <a
                href="tel:9090626207"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '15px 24px',
                  background: 'linear-gradient(135deg, #D8B863 0%, #B8923A 100%)',
                  color: '#090807',
                  borderRadius: 'var(--radius-sm)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                <Phone size={15} /> Call 9090 626 207
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1120px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }
        @media (min-width: 1121px) {
          .nav-mobile-toggle { display: none !important; }
        }
      `}</style>
    </>
  );
}

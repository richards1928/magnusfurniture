import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, ArrowUp, MessageCircle } from 'lucide-react';
import { MagnusWordmark } from '../ui/MagnusLogo';
import { InstagramIcon, YoutubeIcon, LinkedinIcon, FacebookIcon } from '../ui/SocialIcons';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Categories', path: '/categories' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Custom Furniture', path: '/custom-furniture' },
  { label: '3D Workspace Studio', path: '/designer' },
  { label: 'Contact', path: '/contact' },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/magnusofficefurniture?igsh=dnFiNG92NWt0d3Vs', icon: InstagramIcon },
  { label: 'YouTube', href: 'https://youtube.com/@magnusofficefurniture?si=zBJOfreHx3hGS2Lv', icon: YoutubeIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/magnus-office-furniture/', icon: LinkedinIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/magnusofficefurniture/', icon: FacebookIcon },
  { label: 'WhatsApp', href: 'https://wa.me/919090626207', icon: MessageCircle },
];

const MAPS_URL = 'https://maps.app.goo.gl/sarkq9UVLQWZoDXJ9';

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        fontWeight: 500,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: '#C9A84C',
        marginBottom: 22,
        lineHeight: 1,
      }}
    >
      {children}
    </p>
  );
}

function BlockLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.66rem',
        fontWeight: 500,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: '#C9A84C',
        marginBottom: 6,
        lineHeight: 1,
      }}
    >
      {children}
    </p>
  );
}

function FooterNavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const [hov, setHov] = useState(false);
  return (
    <li>
      <Link
        to={to}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          fontSize: '0.92rem',
          lineHeight: 1.2,
          color: hov ? '#E8D5A3' : 'rgba(244,239,230,0.62)',
          transform: hov ? 'translateX(4px)' : 'translateX(0)',
          transition: 'color 0.2s ease, transform 0.2s ease',
          textDecoration: 'none',
        }}
      >
        {children}
      </Link>
    </li>
  );
}

function ContactLine({
  href,
  icon,
  children,
}: {
  href?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const [hov, setHov] = useState(false);
  const baseStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 14,
    fontSize: '0.92rem',
    lineHeight: 1.7,
    color: hov && href ? '#E8D5A3' : 'rgba(244,239,230,0.66)',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    cursor: href ? 'pointer' : 'default',
  };

  const iconWrap: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 'var(--radius-sm)',
    background: 'rgba(201,168,76,0.08)',
    border: '1px solid rgba(201,168,76,0.22)',
    color: '#C9A84C',
    flexShrink: 0,
    marginTop: 2,
  };

  const inner = (
    <>
      <span style={iconWrap}>{icon}</span>
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={baseStyle}
      >
        {inner}
      </a>
    );
  }
  return <div style={baseStyle}>{inner}</div>;
}

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const h = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <>
      <style>{`
        .mf-social:hover {
          background: #C9A84C !important;
          color: #090807 !important;
          border-color: #C9A84C !important;
          transform: translateY(-2px) !important;
        }
        @media (max-width: 1060px) {
          .mf-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .mf-col-brand {
            grid-column: 1 / -1 !important;
            padding-right: 0 !important;
            border-right: none !important;
            padding-bottom: 44px !important;
            border-bottom: 1px solid rgba(244,239,230,0.08) !important;
          }
          .mf-col-links,
          .mf-col-contact {
            padding-top: 40px !important;
          }
        }
        @media (max-width: 640px) {
          .mf-grid {
            grid-template-columns: 1fr !important;
            padding-top: 56px !important;
            padding-bottom: 56px !important;
          }
          .mf-col-brand {
            grid-column: auto !important;
            padding-bottom: 40px !important;
          }
          .mf-col-links,
          .mf-col-contact {
            border-right: none !important;
            padding-right: 0 !important;
            padding-top: 36px !important;
          }
          .mf-bottom-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
          .mf-social {
            width: 44px !important;
            height: 44px !important;
          }
        }
      `}</style>

      <footer
        style={{
          background: '#060505',
          color: 'rgba(244,239,230,0.65)',
          borderTop: '1px solid rgba(201,168,76,0.2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle top brass ambient light */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 75% 240px at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Three-column main content */}
        <div
          className="container mf-grid"
          style={{
            maxWidth: 1360,
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.8fr 1fr',
            columnGap: 'clamp(32px, 5vw, 80px)',
            paddingTop: 84,
            paddingBottom: 72,
            alignItems: 'start',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* COLUMN 1 — BRAND + CONTACT */}
          <div
            className="mf-col-brand"
            style={{
              paddingRight: 'clamp(20px, 4vw, 60px)',
              borderRight: '1px solid rgba(244,239,230,0.08)',
            }}
          >
            <Link to="/" style={{ display: 'inline-block', marginBottom: 24 }}>
              <MagnusWordmark height={48} color="white" />
            </Link>

            <p
              style={{
                fontSize: '0.95rem',
                lineHeight: 1.8,
                color: 'rgba(244,239,230,0.58)',
                maxWidth: 360,
                marginBottom: 34,
              }}
            >
              Architectural office furniture engineered for executive presence,
              ergonomic endurance, and enduring corporate distinction.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 36 }}>
              <ContactLine href="tel:9090626207" icon={<Phone size={14} />}>
                9090626207
              </ContactLine>

              <ContactLine href="mailto:magnusofficefurniture@gmail.com" icon={<Mail size={14} />}>
                magnusofficefurniture@gmail.com
              </ContactLine>

              <ContactLine href={MAPS_URL} icon={<MapPin size={14} />}>
                M R Elite, 3rd Floor,
                <br />
                Above BKP Homes, Opposite Sarath City,
                <br />
                Ratnadeep Right Side Lane, Kondapur,
                <br />
                Hyderabad, Telangana – 500084
              </ContactLine>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="mf-social"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(201,168,76,0.06)',
                    border: '1px solid rgba(201,168,76,0.22)',
                    color: '#C9A84C',
                    textDecoration: 'none',
                    transition: 'all 0.25s ease',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2 — QUICK LINKS */}
          <div
            className="mf-col-links"
            style={{
              paddingRight: 'clamp(16px, 3vw, 48px)',
              borderRight: '1px solid rgba(244,239,230,0.08)',
            }}
          >
            <ColHeading>Navigation</ColHeading>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              {quickLinks.map((l) => (
                <FooterNavLink key={l.path} to={l.path}>
                  {l.label}
                </FooterNavLink>
              ))}
            </ul>
          </div>

          {/* COLUMN 3 — SHOWROOM & HOURS */}
          <div className="mf-col-contact">
            <ColHeading>Showroom &amp; Studio</ColHeading>

            <div style={{ marginBottom: 28 }}>
              <BlockLabel>Flagship Showroom</BlockLabel>
              <p
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 600,
                  color: '#F4EFE6',
                  marginBottom: 4,
                }}
              >
                Magnus Office Furniture
              </p>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'rgba(244,239,230,0.48)',
                  marginBottom: 10,
                }}
              >
                Kondapur / Gachibowli, Hyderabad
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                  textDecoration: 'none',
                }}
              >
                View Directions <ArrowUpRight size={13} />
              </a>
            </div>

            <div
              style={{
                height: 1,
                background: 'rgba(244,239,230,0.07)',
                marginBottom: 24,
              }}
            />

            <div style={{ marginBottom: 22 }}>
              <BlockLabel>Direct Line</BlockLabel>
              <a
                href="tel:9090626207"
                style={{
                  fontSize: '0.98rem',
                  color: 'rgba(244,239,230,0.78)',
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                +91 9090 626 207
              </a>
            </div>

            <div style={{ marginBottom: 24 }}>
              <BlockLabel>Corporate Desk</BlockLabel>
              <a
                href="mailto:magnusofficefurniture@gmail.com"
                style={{
                  fontSize: '0.9rem',
                  color: 'rgba(244,239,230,0.72)',
                  textDecoration: 'none',
                  display: 'block',
                  wordBreak: 'break-word',
                }}
              >
                magnusofficefurniture@gmail.com
              </a>
            </div>

            <div
              style={{
                height: 1,
                background: 'rgba(244,239,230,0.07)',
                marginBottom: 24,
              }}
            />

            <div>
              <BlockLabel>Showroom Hours</BlockLabel>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div>
                  <p style={{ fontSize: '0.9rem', color: '#F4EFE6', fontWeight: 500 }}>
                    Monday – Saturday
                  </p>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(244,239,230,0.46)' }}>
                    10:00 AM – 7:30 PM
                  </p>
                </div>
                <p style={{ fontSize: '0.84rem', color: '#C9A84C', fontWeight: 500 }}>
                  Corporate Visits — By Appointment
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark Band */}
        <div
          aria-hidden="true"
          style={{
            textAlign: 'center',
            overflow: 'hidden',
            userSelect: 'none',
            padding: '4px 0 8px',
            borderTop: '1px solid rgba(244,239,230,0.05)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3.2rem, 11vw, 10rem)',
              fontWeight: 800,
              letterSpacing: '0.26em',
              lineHeight: 0.9,
              color: 'rgba(244,239,230,0.03)',
              textTransform: 'uppercase',
            }}
          >
            MAGNUS
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div
          style={{
            borderTop: '1px solid rgba(244,239,230,0.07)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            className="container mf-bottom-bar"
            style={{
              maxWidth: 1360,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              paddingTop: 20,
              paddingBottom: 22,
              gap: 12,
            }}
          >
            <p
              style={{
                fontSize: '0.8rem',
                color: 'rgba(244,239,230,0.38)',
              }}
            >
              © {new Date().getFullYear()} Magnus Office Furniture.{' '}
              <span style={{ color: 'rgba(244,239,230,0.22)' }}>
                Architectural Workspaces Across India.
              </span>
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Link
                to="/privacy-policy"
                style={{
                  fontSize: '0.8rem',
                  color: 'rgba(244,239,230,0.42)',
                }}
              >
                Privacy Policy
              </Link>
              <span
                style={{
                  width: 1,
                  height: 12,
                  background: 'rgba(244,239,230,0.16)',
                  display: 'inline-block',
                }}
              />
              <Link
                to="/terms-and-conditions"
                style={{
                  fontSize: '0.8rem',
                  color: 'rgba(244,239,230,0.42)',
                }}
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Back-to-top architectural button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        style={{
          position: 'fixed',
          bottom: 28,
          right: 28,
          width: 44,
          height: 44,
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(12, 11, 10, 0.9)',
          color: '#E8D5A3',
          border: '1px solid rgba(201,168,76,0.45)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 990,
          boxShadow: '0 8px 28px rgba(0,0,0,0.48)',
          transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
          opacity: showTop ? 1 : 0,
          pointerEvents: showTop ? 'auto' : 'none',
          transform: showTop ? 'translateY(0)' : 'translateY(12px)',
        }}
      >
        <ArrowUp size={17} />
      </button>
    </>
  );
}

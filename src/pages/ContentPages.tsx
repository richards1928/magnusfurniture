import { useState, type ReactNode } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Globe,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Award,
  Send,
  ChevronDown,
} from 'lucide-react';
import { MagnusMonogram } from '../components/ui/MagnusLogo';
import {
  InstagramIcon,
  YoutubeIcon,
  LinkedinIcon,
  FacebookIcon,
} from '../components/ui/SocialIcons';
import { MagneticButton } from '../components/ui/MagneticButton';
import { leadsService } from '../admin/services/leads.service';
import { testimonials } from '../data/content';

function ArchitecturalPageShell({
  eyebrow,
  title,
  accent,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div
      className="simple-page-wrapper"
      style={{
        background: '#090807',
        minHeight: '100vh',
        paddingBottom: 100,
        width: '100%',
        overflowX: 'hidden',
      }}
    >
      <div
        className="simple-page-header"
        style={{
          background: 'linear-gradient(180deg, #090807 0%, #11100E 100%)',
          paddingTop: 72,
          paddingBottom: 56,
          marginBottom: 48,
          borderBottom: '1px solid rgba(244,239,230,0.08)',
        }}
      >
        <div className="container">
          <div className="arch-eyebrow" style={{ marginBottom: 16 }}>
            {eyebrow}
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)',
              fontWeight: 300,
              color: '#F4EFE6',
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              marginBottom: 14,
            }}
          >
            {title}{' '}
            {accent && (
              <span className="font-editorial" style={{ color: '#E8D5A3' }}>
                {accent}
              </span>
            )}
          </h1>
          <p
            style={{
              fontSize: '1.02rem',
              color: 'rgba(244,239,230,0.58)',
              maxWidth: 620,
              lineHeight: 1.75,
            }}
          >
            {description}
          </p>
        </div>
      </div>

      <div className="container">{children}</div>
    </div>
  );
}

export const AboutPage = () => (
  <ArchitecturalPageShell
    eyebrow="Heritage"
    title="About Magnus"
    accent="Office Furniture"
    description="Learn about our journey crafting architectural workspace solutions for modern enterprises."
  >
    <div
      style={{
        maxWidth: 820,
        background: '#11100E',
        border: '1px solid rgba(244,239,230,0.08)',
        borderRadius: 'var(--radius-md)',
        padding: 36,
      }}
    >
      <h3 style={{ marginBottom: 16, color: '#F4EFE6' }}>Our Story</h3>
      <p style={{ lineHeight: 1.85, marginBottom: 18 }}>
        Magnus Office Furniture is a trusted architectural furniture studio for
        modern businesses in Hyderabad and across India. We engineer executive
        desks, ergonomic chairs, boardroom tables, and modular workstations that
        elevate corporate identity and daily performance.
      </p>
      <p style={{ lineHeight: 1.85 }}>
        From boutique founder cabins to 500-seat enterprise floors, our
        commitment is uncompromising structural integrity, refined material
        craftsmanship, and white-glove project execution.
      </p>
    </div>
  </ArchitecturalPageShell>
);

export { ServicesPage } from './ServicesPage';
export { GalleryPage } from './GalleryPage';

export const TestimonialsPage = () => (
  <ArchitecturalPageShell
    eyebrow="Verified Reviews"
    title="Client"
    accent="Endorsements"
    description="Hear from founders, facility heads, and enterprises who transformed their workspaces with Magnus."
  >
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
        gap: 22,
      }}
    >
      {testimonials.map((t) => (
        <div
          key={t.id}
          style={{
            padding: 30,
            background: '#11100E',
            border: '1px solid rgba(244,239,230,0.08)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ display: 'flex', gap: 3 }}>
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} size={14} fill="#C9A84C" color="#C9A84C" />
            ))}
          </div>
          <p style={{ color: '#EAE3D5', lineHeight: 1.8, flex: 1 }}>
            “{t.quote}”
          </p>
          <div
            style={{
              paddingTop: 16,
              borderTop: '1px solid rgba(244,239,230,0.08)',
            }}
          >
            <div style={{ fontWeight: 600, color: '#F4EFE6' }}>{t.name}</div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                marginTop: 4,
              }}
            >
              {t.role} · {t.location}
            </div>
          </div>
        </div>
      ))}
    </div>
  </ArchitecturalPageShell>
);

const FAQ_ITEMS = [
  {
    q: 'Do you handle full turnkey corporate office fit-outs?',
    a: 'Yes. From 2D/3D spatial planning and custom CNC manufacturing in our Hyderabad workshop to white-glove delivery and on-site installation, we manage projects from 10-seat offices to 500+ seat corporate floors.',
  },
  {
    q: 'Can desks, conference tables, and workstations be customized to exact room dimensions?',
    a: 'Absolutely. Every piece can be engineered to exact millimeter dimensions with your choice of wood veneers, laminates, acoustic screens, and integrated concealed power/data modules.',
  },
  {
    q: 'What warranty do Magnus Office Furniture products carry?',
    a: 'All commercial Magnus furniture carries a 3-to-5 year structural and hardware warranty supported by our dedicated post-installation care team.',
  },
  {
    q: 'Can we visit the showroom before placing a corporate order?',
    a: 'Yes. Visit our flagship showroom at M R Elite, 3rd Floor, Opposite Sarath City Capital Mall, Kondapur, Hyderabad — open Monday through Saturday from 10:00 AM to 7:30 PM.',
  },
  {
    q: 'How fast is delivery and installation?',
    a: 'Ready-to-ship executive pieces deliver within 3–7 business days in Hyderabad. Bespoke and bulk corporate orders typically execute in 14–21 days with milestone tracking.',
  },
];

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <ArchitecturalPageShell
      eyebrow="Support"
      title="Frequently Asked"
      accent="Questions"
      description="Clear answers on custom engineering, bulk corporate execution, warranties, and showroom consultations."
    >
      <div style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              style={{
                background: '#11100E',
                border: isOpen
                  ? '1px solid rgba(201,168,76,0.45)'
                  : '1px solid rgba(244,239,230,0.08)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
              }}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                style={{
                  width: '100%',
                  padding: '22px 26px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  textAlign: 'left',
                  color: '#F4EFE6',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.05rem',
                  fontWeight: 500,
                }}
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={18}
                  color="#C9A84C"
                  style={{
                    flexShrink: 0,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease',
                  }}
                />
              </button>
              {isOpen && (
                <div
                  style={{
                    padding: '0 26px 24px',
                    fontSize: '0.94rem',
                    color: 'rgba(244,239,230,0.64)',
                    lineHeight: 1.8,
                  }}
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </ArchitecturalPageShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Executive Office Fit-Out');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await leadsService.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        source: 'website',
        productInterest: interest,
        message: message.trim(),
        status: 'new',
        notes: '',
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please call us directly at 9090 626 207.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ArchitecturalPageShell
      eyebrow="Flagship Studio · Kondapur, Hyderabad"
      title="Start a"
      accent="Conversation"
      description="Connect with our corporate workspace specialists for turnkey office planning, bespoke furniture pricing, or a private showroom consultation."
    >
      {/* TOP GRID: INTERACTIVE CONTACT FORM + DIRECT CHANNELS */}
      <div
        className="contact-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.08fr 0.92fr',
          gap: 32,
          marginBottom: 48,
          alignItems: 'stretch',
        }}
      >
        {/* Left: Working Consultation & Lead Enquiry Form */}
        <div
          style={{
            background: '#11100E',
            border: '1px solid rgba(201,168,76,0.24)',
            borderRadius: 'var(--radius-md)',
            padding: 'clamp(24px, 3vw, 40px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                  marginBottom: 6,
                }}
              >
                Direct Enquiry
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.65rem',
                  fontWeight: 500,
                  color: '#F4EFE6',
                }}
              >
                Request a Corporate Consultation
              </h2>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 4,
                background: 'rgba(201,168,76,0.1)',
                border: '1px solid rgba(201,168,76,0.28)',
                fontSize: '0.8rem',
                color: '#E8D5A3',
              }}
            >
              <Star size={14} fill="#C9A84C" color="#C9A84C" />
              <strong>4.9 / 5</strong>
              <span style={{ color: 'rgba(244,239,230,0.55)' }}>(17 Reviews)</span>
            </div>
          </div>

          {submitted ? (
            <div
              style={{
                padding: '48px 20px',
                textAlign: 'center',
                background: 'rgba(45,138,78,0.08)',
                border: '1px solid rgba(45,138,78,0.35)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <CheckCircle2
                size={42}
                color="#6EE7B7"
                style={{ margin: '0 auto 14px' }}
              />
              <h3 style={{ color: '#F4EFE6', marginBottom: 8 }}>
                Consultation Request Sent
              </h3>
              <p
                style={{
                  color: 'rgba(244,239,230,0.68)',
                  maxWidth: 420,
                  margin: '0 auto 24px',
                }}
              >
                Thank you for reaching out to Magnus Office Furniture. Our
                specialist will connect with you within 2 business hours.
              </p>
              <MagneticButton
                variant="outline"
                size="sm"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </MagneticButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {error && (
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: 4,
                    background: 'rgba(192,57,43,0.16)',
                    border: '1px solid rgba(192,57,43,0.45)',
                    color: '#FCA5A5',
                    fontSize: '0.86rem',
                  }}
                >
                  {error}
                </div>
              )}

              <div className="contact-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <label style={labelWrapStyle}>
                  <span style={labelTextStyle}>Full Name *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Reddy"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={fieldStyle}
                  />
                </label>
                <label style={labelWrapStyle}>
                  <span style={labelTextStyle}>Phone Number *</span>
                  <input
                    type="tel"
                    required
                    placeholder="+91 90906 26207"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={fieldStyle}
                  />
                </label>
              </div>

              <div className="contact-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <label style={labelWrapStyle}>
                  <span style={labelTextStyle}>Work Email *</span>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={fieldStyle}
                  />
                </label>
                <label style={labelWrapStyle}>
                  <span style={labelTextStyle}>Project Scope</span>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    style={fieldStyle}
                  >
                    <option value="Executive Office Fit-Out">Executive Office Fit-Out</option>
                    <option value="Modular Workstations">Modular Workstations</option>
                    <option value="Boardroom & Conference">Boardroom & Conference</option>
                    <option value="Ergonomic Seating">Ergonomic Seating</option>
                    <option value="Custom Bespoke Furniture">Custom Bespoke Furniture</option>
                  </select>
                </label>
              </div>

              <label style={labelWrapStyle}>
                <span style={labelTextStyle}>Project Details *</span>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your team size, workspace location, or furniture requirements..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{ ...fieldStyle, resize: 'vertical' }}
                />
              </label>

              <MagneticButton
                type="submit"
                variant="gold"
                size="lg"
                disabled={submitting}
                style={{ width: '100%', marginTop: 6 }}
              >
                <Send size={15} />
                {submitting ? 'Submitting Enquiry...' : 'Submit Consultation Request'}
              </MagneticButton>
            </form>
          )}
        </div>

        {/* Right: Showroom Location Map Card */}
        <div
          className="magnus-map-card"
          style={{
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(201,168,76,0.28)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            background: '#11100E',
            minHeight: 460,
          }}
        >
          <div
            className="map-card-header"
            style={{
              background: '#0C0B09',
              borderBottom: '1px solid rgba(201,168,76,0.18)',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <MagnusMonogram size={28} borderRadius={4} />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#C9A84C',
                  }}
                >
                  Magnus Showroom
                </div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'rgba(244,239,230,0.62)',
                  }}
                >
                  Kondapur, Hyderabad
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Magnus+Office+Furniture+Kondapur+Hyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="map-header-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 13px',
                background: 'rgba(201,168,76,0.12)',
                border: '1px solid rgba(201,168,76,0.34)',
                borderRadius: 4,
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#E8D5A3',
              }}
            >
              Google Maps <ExternalLink size={11} />
            </a>
          </div>

          <iframe
            src="https://maps.google.com/maps?q=Magnus%20Office%20Furniture%20Kondapur%20Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="map-iframe"
            style={{
              border: 0,
              width: '100%',
              flex: 1,
              minHeight: 320,
              display: 'block',
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Magnus Office Furniture Showroom Location Map"
          />

          <div
            className="map-card-bottom"
            style={{
              padding: '16px 20px',
              background: '#0C0B09',
              borderTop: '1px solid rgba(244,239,230,0.08)',
              fontSize: '0.84rem',
              color: 'rgba(244,239,230,0.68)',
              lineHeight: 1.6,
            }}
          >
            BP Raju Marg, M R Elite, 3rd Floor, Opposite Sarath City Capital
            Mall, Kondapur, Hyderabad – 500084
          </div>
        </div>
      </div>

      {/* DIRECT CONTACT DETAILS & AMENITIES */}
      <div
        className="info-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          marginBottom: 48,
        }}
      >
        <div
          className="contact-info-card"
          style={{
            padding: 32,
            background: '#11100E',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(244,239,230,0.08)',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              color: '#F4EFE6',
              marginBottom: 22,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Award size={18} color="#C9A84C" /> Showroom Contact
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Phone size={16} color="#C9A84C" />
              <a href="tel:9090626207" style={{ color: '#F4EFE6', fontWeight: 500 }}>
                +91 9090 626 207
              </a>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Mail size={16} color="#C9A84C" />
              <a
                href="mailto:magnusofficefurniture@gmail.com"
                style={{ color: '#F4EFE6', wordBreak: 'break-word' }}
              >
                magnusofficefurniture@gmail.com
              </a>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Globe size={16} color="#C9A84C" />
              <a
                href="https://magnusofficefurniture.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#F4EFE6' }}
              >
                magnusofficefurniture.com
              </a>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Clock size={16} color="#C9A84C" />
              <span style={{ color: 'rgba(244,239,230,0.72)' }}>
                Mon – Sat: 10:00 AM – 7:30 PM
              </span>
            </div>
          </div>

          <div
            className="contact-social-buttons"
            style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 26 }}
          >
            <a
              href="https://wa.me/919090626207"
              target="_blank"
              rel="noopener noreferrer"
              style={socialPillStyle}
            >
              <MessageSquare size={14} color="#25D366" /> WhatsApp
            </a>
            <a
              href="https://www.instagram.com/magnusofficefurniture?igsh=dnFiNG92NWt0d3Vs"
              target="_blank"
              rel="noopener noreferrer"
              style={socialPillStyle}
            >
              <InstagramIcon size={14} /> Instagram
            </a>
            <a
              href="https://youtube.com/@magnusofficefurniture?si=zBJOfreHx3hGS2Lv"
              target="_blank"
              rel="noopener noreferrer"
              style={socialPillStyle}
            >
              <YoutubeIcon size={14} /> YouTube
            </a>
            <a
              href="https://www.linkedin.com/company/magnus-office-furniture/"
              target="_blank"
              rel="noopener noreferrer"
              style={socialPillStyle}
            >
              <LinkedinIcon size={14} /> LinkedIn
            </a>
            <a
              href="https://www.facebook.com/magnusofficefurniture/"
              target="_blank"
              rel="noopener noreferrer"
              style={socialPillStyle}
            >
              <FacebookIcon size={14} /> Facebook
            </a>
          </div>
        </div>

        <div
          className="contact-info-card"
          style={{
            padding: 32,
            background: '#11100E',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(244,239,230,0.08)',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              color: '#F4EFE6',
              marginBottom: 22,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <MapPin size={18} color="#C9A84C" /> Corporate &amp; Showroom Services
          </h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              'Dedicated Corporate & Bulk Floor-Plate Quotations',
              'Complimentary 2D / 3D Workspace Layout Consultations',
              'Live Material Swatches: Veneers, Laminates & Italian Leathers',
              'White-Glove Pan-Hyderabad & Pan-India Delivery',
              '3-to-5 Year Commercial Structural Warranty',
            ].map((item, i) => (
              <li
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  color: 'rgba(244,239,230,0.74)',
                  fontSize: '0.92rem',
                }}
              >
                <CheckCircle2 size={15} color="#C9A84C" style={{ flexShrink: 0 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* VERIFIED GOOGLE REVIEWS */}
      <div>
        <div style={{ marginBottom: 24 }}>
          <div className="arch-eyebrow" style={{ marginBottom: 10 }}>
            4.9 ★ Google Rating
          </div>
          <h3 style={{ fontSize: '1.6rem', color: '#F4EFE6' }}>
            Verified Client Reviews
          </h3>
        </div>
        <div
          className="reviews-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}
        >
          {[
            {
              name: 'Sameer Kumar',
              review:
                'The quality of the furniture is exceptional – sturdy, stylish, and ergonomically designed. It has completely transformed our workspace.',
            },
            {
              name: 'Jyothsna Sree',
              review:
                'Wide variety of office furniture with zero compromise on quality. Prompt and welcoming responses throughout.',
            },
            {
              name: 'Mohan Varma Penumetsa',
              review:
                'Customer service is very nice. The staff is patient and helped us choose the exact right furniture for our office.',
            },
          ].map((rev, idx) => (
            <div
              key={idx}
              className="contact-review-card"
              style={{
                padding: 24,
                background: '#11100E',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(244,239,230,0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: 3, marginBottom: 12 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="#C9A84C" color="#C9A84C" />
                  ))}
                </div>
                <p
                  style={{
                    color: 'rgba(244,239,230,0.74)',
                    fontSize: '0.9rem',
                    lineHeight: 1.75,
                  }}
                >
                  “{rev.review}”
                </p>
              </div>
              <div
                style={{
                  fontWeight: 600,
                  color: '#E8D5A3',
                  fontSize: '0.88rem',
                }}
              >
                {rev.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid,
          .info-grid,
          .reviews-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .contact-form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </ArchitecturalPageShell>
  );
}

const labelWrapStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
};

const labelTextStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: '10px',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: 'rgba(244,239,230,0.58)',
};

const fieldStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '4px',
  border: '1px solid rgba(244,239,230,0.14)',
  background: '#090807',
  color: '#F4EFE6',
  fontFamily: 'var(--font-body)',
  fontSize: '0.92rem',
};

const socialPillStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 7,
  padding: '9px 14px',
  borderRadius: '4px',
  background: 'rgba(244,239,230,0.04)',
  border: '1px solid rgba(244,239,230,0.12)',
  color: '#F4EFE6',
  fontSize: '0.82rem',
  textDecoration: 'none',
};

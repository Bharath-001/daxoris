'use client';

// ============================================================
// Navigation Header — Client Component
// ============================================================

import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Case Studies', href: '#case-study' },
  { label: 'Process', href: '#roadmap' },
  { label: 'FAQ', href: '#faq' },
];

export default function Header(): React.JSX.Element {
  return (
    <header
      role="banner"
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        background: 'rgba(11,15,25,0.95)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(249,250,251,0.06)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '68px',
        }}>

         <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link href="/" aria-label="Daxoris home" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{ 
              width: 32, height: 32, borderRadius: 8, 
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(16,185,129,0.3)'
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0B0F19" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '0.05em', color: '#F9FAFB' }}>
              DAXORIS
            </span>
          </Link>
        </div>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex" style={{ gap: 4 }}>
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} style={{
                padding: '8px 16px',
                borderRadius: 8,
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#9CA3AF',
                textDecoration: 'none',
                transition: 'color 0.15s, background 0.15s',
              }}
              onMouseEnter={e => { (e.target as HTMLAnchorElement).style.color = '#F9FAFB'; (e.target as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.05)'; }}
              onMouseLeave={e => { (e.target as HTMLAnchorElement).style.color = '#9CA3AF'; (e.target as HTMLAnchorElement).style.background = 'transparent'; }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Phone */}
          <a href="tel:+18885072824" id="nav-support-phone" aria-label="Call support: +1-888-507-2824" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 16px',
            borderRadius: 8,
            border: '1px solid rgba(16,185,129,0.25)',
            background: 'rgba(16,185,129,0.06)',
            color: '#10B981',
            textDecoration: 'none',
            fontSize: '0.8125rem',
            fontWeight: 600,
            transition: 'all 0.2s',
            whiteSpace: 'nowrap',
          }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 2.5C2 2.22 2.22 2 2.5 2h2.294a.5.5 0 01.488.386l.86 3.87a.5.5 0 01-.25.544l-1.3.65a7.03 7.03 0 003.453 3.453l.65-1.3a.5.5 0 01.544-.25l3.87.86a.5.5 0 01.386.488V13.5c0 .828-.672 1.5-1.5 1.5C5.104 15 1 10.896 1 5.984 1 4.047 1.55 2.5 2.5 2.5z" fill="currentColor"/>
            </svg>
            <span className="hidden sm:inline">+1-888-507-2824</span>
            <span className="sm:hidden">Call Us</span>
          </a>
        </div>
      </div>
    </header>
  );
}

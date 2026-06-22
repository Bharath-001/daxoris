// ============================================================
// Navigation Header — Server Component
// Left: Brand typography linking to root
// Right: Regional support phone anchor
// Lightweight RSC for optimal initial paint (LCP) performance
// ============================================================

import Link from 'next/link';
import type { Metadata } from 'next';

// Static nav config — no client-side hydration needed
const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Case Studies', href: '#case-study' },
  { label: 'Process', href: '#roadmap' },
  { label: 'FAQ', href: '#faq' },
];

/**
 * Header — Server Component
 * Renders the global navigation bar. Coded as an RSC to maximize
 * initial paint speed. No dynamic data — no client hydration required.
 */
export default function Header(): React.JSX.Element {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{
        background: 'rgba(11,15,25,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* ------------------------------------------------
              LEFT NODE — Brand Typography Block
              Links safely to root with keyboard & ARIA support
              ------------------------------------------------ */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Aetheris Technical Architecture — Home"
          >
            {/* Brand mark */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              }}
              aria-hidden="true"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z"
                  stroke="#0B0F19"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 5L11 6.75V10.25L8 12L5 10.25V6.75L8 5Z"
                  fill="#0B0F19"
                />
              </svg>
            </div>

            {/* Wordmark */}
            <span className="font-bold text-[#F9FAFB] tracking-widest uppercase text-sm lg:text-base transition-colors duration-200 group-hover:text-[#10B981]">
              AETHERIS
            </span>
          </Link>

          {/* ------------------------------------------------
              CENTER — Navigation Links (Desktop)
              Hidden on mobile for clean responsive behavior
              ------------------------------------------------ */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* ------------------------------------------------
              RIGHT NODE — Regional Office Support Line
              Explicit communication anchor for high-tier accounts
              ------------------------------------------------ */}
          <div className="flex items-center gap-4">
            {/* Phone anchor */}
            <a
              href="tel:+18885072824"
              id="nav-support-phone"
              className="flex items-center gap-2 text-sm font-medium text-[#9CA3AF] hover:text-[#10B981] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] rounded-lg px-3 py-1.5"
              aria-label="Call Regional Office Support Line: 1-888-507-2824"
            >
              {/* Phone icon */}
              <svg
                className="w-3.5 h-3.5 flex-shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2 2.5C2 2.22 2.22 2 2.5 2h2.294a.5.5 0 01.488.386l.86 3.87a.5.5 0 01-.25.544l-1.3.65a7.03 7.03 0 003.453 3.453l.65-1.3a.5.5 0 01.544-.25l3.87.86a.5.5 0 01.386.488V13.5c0 .828-.672 1.5-1.5 1.5C5.104 15 1 10.896 1 5.984 1 4.047 1.55 2.5 2.5 2.5z"
                  fill="currentColor"
                />
              </svg>
              <span className="hidden sm:inline whitespace-nowrap">
                Regional Office Support Line:&nbsp;
                <span className="font-semibold text-[#F9FAFB]">+1-888-507-2824</span>
              </span>
              <span className="sm:hidden font-semibold text-[#F9FAFB]">+1-888-507-2824</span>
            </a>

            {/* Mobile menu placeholder — expand if needed */}
            <button
              className="lg:hidden p-2 rounded-lg text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-white/5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              aria-label="Open navigation menu"
              aria-expanded="false"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}

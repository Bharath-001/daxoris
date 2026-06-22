// ============================================================
// Hero Section — Server Component
// H1/H2 semantic typography, MUI CTA buttons, SVG diagram embed
// ============================================================

import dynamic from 'next/dynamic';
import Button from '@mui/material/Button';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

// Lazy-load the interactive SVG (client component) with skeleton fallback
const CloudArchitectureSVG = dynamic(
  () => import('@/components/Hero/CloudArchitectureSVG'),
  {
    loading: () => (
      <SkeletonLoader className="w-full h-[400px] lg:h-[500px] rounded-2xl" />
    ),
    ssr: false, // SVG uses client-only hover state
  }
);

/**
 * HeroSection — Server Component
 * Primary conversion surface: headline, sub-headline, CTAs, architecture diagram.
 */
export default function HeroSection(): React.JSX.Element {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 pb-16 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Ambient background gradients */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #10B981 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249,250,251,0.015) 1px, transparent 1px),
              linear-gradient(90deg, rgba(249,250,251,0.015) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ------------------------------------------------
              LEFT COLUMN — Typography & CTAs
              ------------------------------------------------ */}
          <div className="flex flex-col gap-8">
            {/* Trust badge */}
            <div className="flex items-center gap-2 w-fit">
              <div className="flex items-center gap-1.5 bg-[#111827] border border-[#10B981]/20 rounded-full px-4 py-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#10B981] tracking-wide uppercase">
                  Enterprise-Grade Infrastructure
                </span>
              </div>
            </div>

            {/* H1 — Primary Semantic Heading */}
            <div>
              <h1
                id="hero-heading"
                className="font-extrabold leading-[1.08] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
              >
                <span className="text-gradient-white">Engineered to Scale.</span>
                <br />
                <span className="text-gradient-accent">Secured for Enterprise.</span>
                <br />
                <span className="text-[#F9FAFB]">Managed for Certainty.</span>
              </h1>
            </div>

            {/* H2 — Sub-headline */}
            <h2
              className="text-[#9CA3AF] leading-relaxed max-w-xl"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.1875rem)', fontWeight: 400 }}
            >
              Aetheris designs, deploys, and manages high-performance multi-cloud
              environments, zero-trust cybersecurity architectures, and intelligent
              automation systems for mid-market healthcare, financial, and logistics
              platforms.
            </h2>

            {/* CTA Block */}
            <div className="flex flex-col gap-4">
              {/* Primary CTA — MUI Button */}
              <div>
                <a href="#lead-capture" className="inline-block">
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    id="hero-primary-cta"
                    className="!text-[#0B0F19] !font-bold !py-4 !px-8 !text-base"
                    aria-label="Schedule your free live system architecture review"
                    sx={{
                      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                      color: '#0B0F19',
                      fontWeight: 700,
                      fontSize: '1rem',
                      padding: '14px 32px',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 12px 35px rgba(16,185,129,0.4)',
                      },
                      transition: 'all 0.2s ease',
                    }}
                  >
                    Schedule Your Live System Architecture Review
                  </Button>
                </a>

                {/* Legal caption micro-copy */}
                <p className="mt-2.5 text-xs text-[#6B7280] leading-relaxed">
                  Assessment is completely free. Zero sales pitch. Receive your custom
                  diagnostic report in 15 minutes.
                </p>
              </div>

              {/* Secondary CTA — Text link */}
              <a
                href="#case-study"
                id="hero-secondary-cta"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#9CA3AF] hover:text-[#10B981] transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] rounded w-fit"
              >
                Explore Our Client Success Portfolio
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Micro-stats */}
            <div className="flex flex-wrap gap-6 pt-2 border-t border-white/8">
              {[
                { value: '99.99%', label: 'Operational Uptime SLA' },
                { value: '30%', label: 'Avg. Cloud Cost Reduction' },
                { value: '< 6 wks', label: 'Time-to-Production' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-bold text-[#10B981]">{stat.value}</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ------------------------------------------------
              RIGHT COLUMN — Architecture Diagram
              ------------------------------------------------ */}
          <div
            className="relative glass-card p-6 lg:p-8"
            style={{
              background: 'rgba(17,24,39,0.6)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Diagram header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-[#F9FAFB]">
                  Multi-Cloud Architecture Overview
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Hover over nodes to explore connections
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]" aria-hidden="true" />
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                <span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" />
              </div>
            </div>

            {/* SVG Diagram (lazy-loaded client component) */}
            <CloudArchitectureSVG />
          </div>

        </div>
      </div>
    </section>
  );
}

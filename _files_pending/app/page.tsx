// ============================================================
// Homepage — Server Component
// Root page assembling all 8 sections in sequence.
// All heavy sections use lazy-loading where needed.
// ============================================================

import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/Navigation/Header';
import HeroSection from '@/components/Hero/HeroSection';
import AuthorityRibbon from '@/components/AuthorityRibbon/AuthorityRibbon';
import ServicesGrid from '@/components/ServicesGrid/ServicesGrid';
import CaseStudySection from '@/components/CaseStudy/CaseStudySection';
import RoadmapTimeline from '@/components/Roadmap/RoadmapTimeline';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

// FAQ and Lead Capture are Client Components — lazy-load for code splitting
const FAQSection = dynamic(
  () => import('@/components/FAQ/FAQSection'),
  {
    loading: () => (
      <div className="py-24 max-w-3xl mx-auto px-6">
        <SkeletonLoader lines={6} className="space-y-4" />
      </div>
    ),
  }
);

const LeadCaptureForm = dynamic(
  () => import('@/components/LeadCapture/LeadCaptureForm'),
  {
    loading: () => (
      <div className="py-24 max-w-2xl mx-auto px-6">
        <SkeletonLoader lines={8} className="space-y-4" />
      </div>
    ),
  }
);

// Page-level metadata
export const metadata: Metadata = {
  title: 'Home',
};

/**
 * Homepage — Root Server Component
 * Assembles all 8 sections of the Aetheris Technical Architecture portal.
 *
 * Rendering strategy:
 *   - Header, Hero, AuthorityRibbon, ServicesGrid, CaseStudy, Roadmap → RSC (no JS overhead)
 *   - FAQSection, LeadCaptureForm → dynamic (client, lazy-loaded for code splitting)
 */
export default function HomePage(): React.JSX.Element {
  return (
    <>
      {/* A. Global Navigation & Accessibility Header */}
      <Header />

      {/* Primary content — skip-nav target */}
      <main id="main-content" tabIndex={-1}>

        {/* B. Hero Block & Embedded Architecture Diagram */}
        <HeroSection />

        {/* C. Static Authority Validation Ribbon */}
        <AuthorityRibbon />

        {/* D. Core Offerings Capability Grid (FAB Framework) */}
        <ServicesGrid />

        {/* E. Metric-Driven Case Study Container */}
        <CaseStudySection />

        {/* F. Technical Modernization Roadmap Engine */}
        <RoadmapTimeline />

        {/* G. FAQ Matrix (MUI Accordion, dynamically loaded) */}
        <FAQSection />

        {/* H. Advanced Multi-Step Lead Capture Form */}
        <LeadCaptureForm />

      </main>

      {/* Footer */}
      <footer
        className="border-t border-white/5 bg-[#0B0F19] py-12"
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

            {/* Brand column */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                  aria-hidden="true"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="#0B0F19" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M8 5L11 6.75V10.25L8 12L5 10.25V6.75L8 5Z" fill="#0B0F19"/>
                  </svg>
                </div>
                <span className="font-bold text-[#F9FAFB] tracking-widest uppercase text-sm">
                  AETHERIS
                </span>
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed max-w-xs">
                Enterprise multi-cloud infrastructure, zero-trust security, and intelligent
                automation for regulated industries.
              </p>
            </div>

            {/* Compliance column */}
            <div>
              <h3 className="text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mb-4">
                Certifications
              </h3>
              <ul className="flex flex-col gap-2 text-xs text-[#6B7280]">
                {['SOC 2 Type II Compliant', 'ISO 27001 Registered', 'HIPAA Certified'].map((cert) => (
                  <li key={cert} className="flex items-center gap-2">
                    <svg className="w-3 h-3 text-[#10B981]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact column */}
            <div>
              <h3 className="text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mb-4">
                Contact
              </h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href="tel:+18885072824"
                    className="text-xs text-[#6B7280] hover:text-[#10B981] transition-colors duration-200"
                    aria-label="Regional Office Support Line: 1-888-507-2824"
                  >
                    Regional Support: +1-888-507-2824
                  </a>
                </li>
                <li>
                  <a
                    href="#lead-capture"
                    className="text-xs text-[#10B981] hover:underline transition-colors duration-200"
                  >
                    Schedule Architecture Review →
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Legal bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
            <p className="text-[10px] text-[#4B5563]">
              © {new Date().getFullYear()} Aetheris Technical Architecture. All rights reserved.
            </p>
            <p className="text-[10px] text-[#4B5563]">
              All client engagements are governed by strict NDA and data privacy agreements.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

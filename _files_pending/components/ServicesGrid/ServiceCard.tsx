// ============================================================
// Service Card — Server Component
// FAB Framework: Feature → Advantage → Benefit card
// ============================================================

import type { ServiceCardProps } from '@/types';
import Link from 'next/link';

/**
 * ServiceCard — Renders a single FAB (Feature/Advantage/Benefit) service card.
 * Used within the 3-column ServicesGrid.
 */
export default function ServiceCard({
  title,
  feature,
  advantage,
  benefit,
  href,
  icon,
}: ServiceCardProps): React.JSX.Element {
  return (
    <article
      className="
        group relative flex flex-col glass-card p-8 h-full
        hover:border-[#10B981]/30 hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)]
        transition-all duration-300
      "
      aria-label={`Service: ${title}`}
    >
      {/* Hover gradient accent */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top left, rgba(16,185,129,0.06) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Icon Badge */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 flex-shrink-0"
        style={{
          background: 'rgba(16,185,129,0.1)',
          border: '1px solid rgba(16,185,129,0.2)',
        }}
        aria-hidden="true"
      >
        {icon ? (
          <span className="text-[#10B981] text-xl">{icon}</span>
        ) : (
          <svg
            className="w-6 h-6 text-[#10B981]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        )}
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-[#F9FAFB] mb-6 leading-snug group-hover:text-[#10B981] transition-colors duration-200">
        {title}
      </h3>

      {/* FAB Breakdown */}
      <div className="flex flex-col gap-4 flex-1">

        {/* Feature */}
        <div>
          <p className="text-[10px] font-bold text-[#10B981] uppercase tracking-widest mb-1">
            Feature
          </p>
          <p className="text-sm text-[#9CA3AF] leading-relaxed">{feature}</p>
        </div>

        {/* Advantage */}
        <div>
          <p className="text-[10px] font-bold text-[#F59E0B] uppercase tracking-widest mb-1">
            Advantage
          </p>
          <p className="text-sm text-[#9CA3AF] leading-relaxed">{advantage}</p>
        </div>

        {/* Benefit */}
        <div
          className="rounded-lg p-3 mt-1"
          style={{
            background: 'rgba(16,185,129,0.06)',
            border: '1px solid rgba(16,185,129,0.12)',
          }}
        >
          <p className="text-[10px] font-bold text-[#10B981] uppercase tracking-widest mb-1">
            Business Benefit
          </p>
          <p className="text-sm text-[#D1D5DB] leading-relaxed font-medium">{benefit}</p>
        </div>

      </div>

      {/* CTA Anchor */}
      <div className="mt-6 pt-6 border-t border-white/8">
        <a
          href={href}
          className="
            inline-flex items-center gap-2 text-sm font-semibold text-[#10B981]
            hover:gap-3 transition-all duration-200 group/link
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]
            focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] rounded
          "
          aria-label={`${title} — view details`}
        >
          {href.includes('cloud') && 'View Cloud Architecture Frameworks'}
          {href.includes('security') && 'View Security Protocols'}
          {href.includes('ai') && 'View AI Implementation Strategy'}
          <svg
            className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1"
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

    </article>
  );
}

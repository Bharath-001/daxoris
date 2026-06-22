// ============================================================
// Roadmap Timeline — Server Component
// 3-step staggered semantic customer lifecycle states
// ============================================================

import SectionWrapper from '@/components/ui/SectionWrapper';
import type { RoadmapStep } from '@/types';

// Exact spec data
const ROADMAP_STEPS: RoadmapStep[] = [
  {
    step: '01',
    title: 'Diagnostic Assessment',
    description:
      'Our senior architects conduct comprehensive system deep-dives across your current infrastructure stack — analyzing performance bottlenecks, security surface vulnerabilities, and cloud cost inefficiencies to establish a quantitative baseline.',
    deliverable: 'System Health Scorecard & Technical Audit Report',
  },
  {
    step: '02',
    title: 'Architecture Blueprinting',
    description:
      'Custom configurations are engineered based on diagnostic findings. Our team designs modular infrastructure blueprints aligned to your compliance requirements, scalability targets, and operational team capabilities.',
    deliverable: 'Modular Implementation Strategy & Cloud Cost Optimization Model',
  },
  {
    step: '03',
    title: 'Managed Integration',
    description:
      'Full phased migration paths are executed by Aetheris — handling all coding, staging, and deployment. Your team retains high-level review authority while we manage the complete operational transition.',
    deliverable: 'Fully Managed Infrastructure with 24/7 Monitoring',
  },
];

/**
 * RoadmapTimeline — Server Component
 * Staggered semantic 3-step process timeline.
 */
export default function RoadmapTimeline(): React.JSX.Element {
  return (
    <SectionWrapper id="roadmap" dark divider>
      {/* Section header */}
      <div className="text-center mb-16">
        <p className="text-xs font-bold text-[#10B981] uppercase tracking-widest mb-3">
          Engagement Lifecycle
        </p>
        <h2
          className="font-bold text-[#F9FAFB] mb-4"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
        >
          Technical Modernization{' '}
          <span className="text-gradient-accent">Roadmap</span>
        </h2>
        <p className="text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
          A structured, risk-minimized 3-phase engagement model delivering measurable
          outcomes at every milestone.
        </p>
      </div>

      {/* Steps */}
      <ol
        className="relative flex flex-col lg:flex-row gap-0 lg:gap-8"
        aria-label="Technical modernization roadmap steps"
      >
        {/* Connecting line (desktop) */}
        <div
          className="hidden lg:block absolute top-[52px] left-0 right-0 h-px z-0"
          style={{
            background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.3) 20%, rgba(16,185,129,0.3) 80%, transparent)',
          }}
          aria-hidden="true"
        />

        {/* Connecting lines (mobile) */}
        <div
          className="lg:hidden absolute left-6 top-16 bottom-16 w-px z-0"
          style={{ background: 'rgba(16,185,129,0.2)' }}
          aria-hidden="true"
        />

        {ROADMAP_STEPS.map((step, i) => (
          <li
            key={step.step}
            className="relative flex-1 flex flex-col lg:items-center gap-0 pl-16 lg:pl-0 pb-12 lg:pb-0"
          >
            {/* Step number badge */}
            <div
              className="
                absolute left-0 lg:static lg:mb-8
                w-12 h-12 rounded-full flex items-center justify-center
                z-10 flex-shrink-0
                font-black text-sm text-[#0B0F19]
              "
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                boxShadow: '0 0 0 4px rgba(16,185,129,0.15), 0 0 0 8px rgba(16,185,129,0.05)',
              }}
              aria-label={`Step ${step.step}`}
            >
              {step.step}
            </div>

            {/* Content card */}
            <div
              className="
                flex flex-col gap-4 rounded-2xl p-6 w-full
                border border-white/8
                hover:border-[#10B981]/20 transition-all duration-300
              "
              style={{ background: 'rgba(17,24,39,0.6)' }}
            >
              {/* Title */}
              <h3 className="font-bold text-[#F9FAFB] text-lg leading-snug">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {step.description}
              </p>

              {/* Deliverable */}
              <div
                className="flex items-start gap-3 rounded-xl p-4"
                style={{
                  background: 'rgba(16,185,129,0.06)',
                  border: '1px solid rgba(16,185,129,0.15)',
                }}
              >
                <svg
                  className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div>
                  <p className="text-[10px] font-bold text-[#10B981] uppercase tracking-widest mb-1">
                    Deliverable
                  </p>
                  <p className="text-xs text-[#D1D5DB] font-medium leading-relaxed">
                    {step.deliverable}
                  </p>
                </div>
              </div>

            </div>
          </li>
        ))}
      </ol>

    </SectionWrapper>
  );
}

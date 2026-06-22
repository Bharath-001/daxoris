// ============================================================
// Case Study Section — Server Component
// Apex Global Logistics — metrics, narrative, testimonial
// ============================================================

import SectionWrapper from '@/components/ui/SectionWrapper';
import type { CaseStudy } from '@/types';

// Exact spec data
const CASE_STUDY: CaseStudy = {
  clientName: 'Apex Global Logistics',
  metrics: [
    { value: '-43%', label: 'REDUCTION IN SYSTEM LATENCY' },
    { value: '$580k', label: 'ANNUAL CLOUD SPEND SAVED' },
  ],
  challenge:
    'Peak traffic legacy latency crashes were crippling Apex Global Logistics\' core operations. Their monolithic infrastructure could not dynamically scale during demand surges, resulting in cascading system failures during critical shipping windows and significant revenue loss.',
  solution:
    'Aetheris deployed auto-scaling container architectures across a multi-cloud Kubernetes environment, replacing the legacy monolith with microservices orchestrated via Helm and managed through GitOps IaC pipelines. A zero-trust perimeter was simultaneously implemented across all nodes.',
  outcome:
    'Within 6 weeks of managed migration, Apex achieved a 43% reduction in system latency and eliminated all peak-traffic outages. Cloud operational spend was reduced by $580,000 annually through right-sizing and reserved capacity optimization.',
  testimonial: {
    quote:
      'Partnering with Aetheris allowed us to migrate our legacy infrastructure with zero operational downtime, transforming our logistics platform into a major competitive advantage.',
    author: 'Marcus Vance',
    title: 'Chief Technology Officer',
    company: 'Apex Global Logistics',
  },
};

/**
 * CaseStudySection — Server Component
 * Left: high-contrast performance metrics
 * Right: challenge/solution/outcome narrative + testimonial blockquote
 */
export default function CaseStudySection(): React.JSX.Element {
  return (
    <SectionWrapper id="case-study" divider>
      {/* Section header */}
      <div className="mb-16">
        <p className="text-xs font-bold text-[#10B981] uppercase tracking-widest mb-3">
          Client Case Study
        </p>
        <h2
          className="font-bold text-[#F9FAFB]"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
        >
          {CASE_STUDY.clientName}
        </h2>
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

        {/* LEFT — High-contrast metrics */}
        <div className="flex flex-col gap-8">

          {/* Metric cards */}
          <div className="flex flex-col gap-6">
            {CASE_STUDY.metrics.map((metric, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl p-8"
                style={{
                  background: i === 0
                    ? 'linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0.04) 100%)'
                    : 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0.04) 100%)',
                  border: `1px solid ${i === 0 ? 'rgba(16,185,129,0.2)' : 'rgba(59,130,246,0.2)'}`,
                }}
              >
                {/* Value */}
                <p
                  className="metric-number font-black"
                  style={{
                    color: i === 0 ? '#10B981' : '#3B82F6',
                    textShadow: i === 0
                      ? '0 0 40px rgba(16,185,129,0.3)'
                      : '0 0 40px rgba(59,130,246,0.3)',
                  }}
                  aria-label={`${metric.value} ${metric.label}`}
                >
                  {metric.value}
                </p>

                {/* Label */}
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-widest mt-2">
                  {metric.label}
                </p>

                {/* Decorative */}
                <div
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-6xl opacity-10 select-none"
                  aria-hidden="true"
                >
                  {i === 0 ? '⚡' : '💰'}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial blockquote */}
          <blockquote
            className="relative p-8 rounded-2xl"
            style={{
              background: 'rgba(17,24,39,0.8)',
              border: '1px solid rgba(249,250,251,0.08)',
              borderLeft: '4px solid #10B981',
            }}
          >
            {/* Quote mark */}
            <span
              className="absolute top-4 right-6 text-6xl text-[#10B981] opacity-20 font-serif leading-none select-none"
              aria-hidden="true"
            >
              "
            </span>

            <p className="text-[#D1D5DB] leading-relaxed italic text-base relative z-10">
              "{CASE_STUDY.testimonial.quote}"
            </p>

            <footer className="mt-5 flex items-center gap-3">
              {/* Avatar placeholder */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-[#0B0F19]"
                style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}
                aria-hidden="true"
              >
                MV
              </div>
              <div>
                <cite className="not-italic font-semibold text-[#F9FAFB] text-sm">
                  {CASE_STUDY.testimonial.author}
                </cite>
                <p className="text-xs text-[#9CA3AF] mt-0.5">
                  {CASE_STUDY.testimonial.title},{' '}
                  <span className="text-[#10B981]">{CASE_STUDY.testimonial.company}</span>
                </p>
              </div>
            </footer>
          </blockquote>

        </div>

        {/* RIGHT — Narrative: Challenge / Solution / Outcome */}
        <div className="flex flex-col gap-8">

          {/* Timeline narrative */}
          {[
            {
              label: 'The Challenge',
              color: '#EF4444',
              bgColor: 'rgba(239,68,68,0.08)',
              borderColor: 'rgba(239,68,68,0.2)',
              icon: '⚠',
              content: CASE_STUDY.challenge,
            },
            {
              label: 'The Solution',
              color: '#10B981',
              bgColor: 'rgba(16,185,129,0.08)',
              borderColor: 'rgba(16,185,129,0.2)',
              icon: '⚙',
              content: CASE_STUDY.solution,
            },
            {
              label: 'The Outcome',
              color: '#3B82F6',
              bgColor: 'rgba(59,130,246,0.08)',
              borderColor: 'rgba(59,130,246,0.2)',
              icon: '✓',
              content: CASE_STUDY.outcome,
            },
          ].map((block, i) => (
            <div
              key={i}
              className="relative pl-6"
            >
              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                style={{ background: block.color }}
                aria-hidden="true"
              />

              {/* Content */}
              <div
                className="rounded-xl p-6"
                style={{
                  background: block.bgColor,
                  border: `1px solid ${block.borderColor}`,
                }}
              >
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2"
                  style={{ color: block.color }}
                >
                  <span aria-hidden="true">{block.icon}</span>
                  {block.label}
                </p>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {block.content}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </SectionWrapper>
  );
}

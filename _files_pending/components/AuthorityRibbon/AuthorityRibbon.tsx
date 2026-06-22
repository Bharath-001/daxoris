// ============================================================
// Authority Validation Ribbon — Server Component
// Static 6-element responsive CSS Grid — zero CLS
// Enterprise client names + compliance badges
// ============================================================

// Static data — no async fetching, ensures zero layout shift
const AUTHORITY_ITEMS = [
  {
    type: 'client' as const,
    name: 'Apex Global Logistics',
    detail: 'Enterprise Client',
    bgClass: 'bg-slate-800/60',
    borderClass: 'border-slate-700/50',
    textClass: 'text-slate-300',
    detailClass: 'text-slate-500',
  },
  {
    type: 'badge' as const,
    name: 'SOC 2 TYPE II COMPLIANT',
    detail: 'Security & Availability',
    bgClass: 'bg-slate-800/80',
    borderClass: 'border-slate-600/40',
    textClass: 'text-slate-200',
    detailClass: 'text-slate-400',
  },
  {
    type: 'client' as const,
    name: 'Sovereign Healthcare Systems',
    detail: 'Enterprise Client',
    bgClass: 'bg-gray-800/60',
    borderClass: 'border-gray-700/50',
    textClass: 'text-gray-300',
    detailClass: 'text-gray-500',
  },
  {
    type: 'badge' as const,
    name: 'ISO 27001 REGISTERED',
    detail: 'Information Security',
    bgClass: 'bg-gray-800/80',
    borderClass: 'border-gray-600/40',
    textClass: 'text-gray-200',
    detailClass: 'text-gray-400',
  },
  {
    type: 'client' as const,
    name: 'Prime Wealth Management',
    detail: 'Enterprise Client',
    bgClass: 'bg-emerald-900/20',
    borderClass: 'border-emerald-800/30',
    textClass: 'text-emerald-200',
    detailClass: 'text-emerald-600',
  },
  {
    type: 'badge' as const,
    name: 'HIPAA CERTIFIED',
    detail: 'Healthcare Compliance',
    bgClass: 'bg-emerald-900/30',
    borderClass: 'border-emerald-700/40',
    textClass: 'text-emerald-100',
    detailClass: 'text-emerald-500',
  },
] as const;

/**
 * AuthorityRibbon — Server Component
 * Static 6-element grid preventing content layout shifts (CLS).
 * Shows client names and compliance badges with semantic distinction.
 */
export default function AuthorityRibbon(): React.JSX.Element {
  return (
    <section
      className="relative py-8 border-y border-white/5 overflow-hidden"
      aria-label="Client authority and compliance certifications"
    >
      {/* Subtle background differentiation */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(17,24,39,0.4) 0%, rgba(11,15,25,0.6) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section label */}
        <p className="text-center text-xs font-medium text-[#4B5563] uppercase tracking-widest mb-6">
          Trusted by enterprise organizations across regulated industries
        </p>

        {/* 6-element CSS Grid — static, no hydration, zero CLS */}
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
          role="list"
          aria-label="Enterprise clients and compliance certifications"
        >
          {AUTHORITY_ITEMS.map((item) => (
            <div
              key={item.name}
              className={`
                relative flex flex-col items-center justify-center text-center
                px-4 py-4 rounded-xl border
                ${item.bgClass} ${item.borderClass}
                transition-transform duration-200 hover:-translate-y-0.5
              `}
              role="listitem"
            >
              {/* Type indicator */}
              <div className="flex items-center gap-1.5 mb-2">
                {item.type === 'badge' ? (
                  /* Shield icon for compliance badges */
                  <svg
                    className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  /* Building icon for enterprise clients */
                  <svg
                    className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>

              {/* Name */}
              <p className={`text-xs font-semibold leading-tight ${item.textClass}`}>
                {item.name}
              </p>

              {/* Detail */}
              <p className={`text-[10px] mt-1 ${item.detailClass}`}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

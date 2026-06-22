// ============================================================
// UI Shared — SectionWrapper
// Consistent section padding, max-width, and optional decorators
// ============================================================

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** Reduces vertical padding for tighter sections */
  compact?: boolean;
  /** Apply a darker surface background */
  dark?: boolean;
  /** Show a top divider line */
  divider?: boolean;
}

/**
 * SectionWrapper — Shared layout component
 * Enforces consistent section structure across the entire page:
 *   - Constrained max-width (7xl)
 *   - Responsive horizontal padding
 *   - Consistent vertical rhythm (py-24 / py-16)
 */
export default function SectionWrapper({
  id,
  children,
  className = '',
  compact = false,
  dark = false,
  divider = false,
}: SectionWrapperProps): React.JSX.Element {
  return (
    <section
      id={id}
      className={`
        relative w-full
        ${dark ? 'bg-[#111827]' : 'bg-[#0B0F19]'}
        ${compact ? 'py-16' : 'py-24'}
        ${className}
      `}
    >
      {divider && <div className="section-divider absolute top-0 left-0 right-0" aria-hidden="true" />}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

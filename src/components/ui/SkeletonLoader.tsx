// ============================================================
// UI Shared — SkeletonLoader
// Tailwind pulse animation skeleton for async content blocks
// ============================================================

interface SkeletonLoaderProps {
  className?: string;
  lines?: number;
  showAvatar?: boolean;
}

/**
 * SkeletonLoader — Shared UI Component
 * Renders a pulsing skeleton placeholder for asynchronous content.
 * Used in: Form screens, metric grids, API-driven sections.
 */
export function SkeletonLoader({
  className = '',
  lines = 3,
  showAvatar = false,
}: SkeletonLoaderProps): React.JSX.Element {
  return (
    <div
      className={`${className}`}
      role="status"
      aria-label="Loading content..."
      aria-busy="true"
    >
      {showAvatar && (
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full skeleton animate-pulse" />
          <div className="flex-1">
            <div className="h-3 skeleton animate-pulse rounded mb-2 w-1/3" />
            <div className="h-2.5 skeleton animate-pulse rounded w-1/4" />
          </div>
        </div>
      )}
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={`h-3 skeleton animate-pulse rounded ${
              i === lines - 1 ? 'w-2/3' : 'w-full'
            }`}
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * CardSkeleton — Skeleton for service/feature cards
 */
export function CardSkeleton(): React.JSX.Element {
  return (
    <div
      className="glass-card p-6 rounded-xl"
      role="status"
      aria-label="Loading card..."
      aria-busy="true"
    >
      <div className="w-10 h-10 rounded-lg skeleton animate-pulse mb-4" />
      <div className="h-4 skeleton animate-pulse rounded mb-3 w-3/4" />
      <div className="space-y-2">
        <div className="h-3 skeleton animate-pulse rounded" />
        <div className="h-3 skeleton animate-pulse rounded" />
        <div className="h-3 skeleton animate-pulse rounded w-4/5" />
      </div>
      <div className="mt-6 h-3 skeleton animate-pulse rounded w-1/3" />
    </div>
  );
}

/**
 * MetricSkeleton — Skeleton for the case study metrics
 */
export function MetricSkeleton(): React.JSX.Element {
  return (
    <div
      className="p-8"
      role="status"
      aria-label="Loading metrics..."
      aria-busy="true"
    >
      <div className="h-16 skeleton animate-pulse rounded mb-3 w-1/2" />
      <div className="h-4 skeleton animate-pulse rounded w-3/4" />
    </div>
  );
}

'use client';

// ============================================================
// SVGLoader — Client Component
// Wraps the lazy-loaded CloudArchitectureSVG with a skeleton fallback.
// Extracted from HeroSection (a Server Component) so that
// next/dynamic can be used correctly in a Client Component context.
// ============================================================

import dynamic from 'next/dynamic';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

const CloudArchitectureSVG = dynamic(
  () => import('@/components/Hero/CloudArchitectureSVG'),
  {
    loading: () => (
      <SkeletonLoader className="w-full h-[400px] lg:h-[500px] rounded-2xl" />
    ),
    ssr: false, // Interactive SVG uses client-only hover/focus state
  }
);

/**
 * SVGLoader — Client Component wrapper
 * Lazily loads the interactive CloudArchitectureSVG with a skeleton
 * placeholder during network loading. Isolates client-side code
 * from the parent HeroSection Server Component.
 */
export default function SVGLoader(): React.JSX.Element {
  return <CloudArchitectureSVG />;
}

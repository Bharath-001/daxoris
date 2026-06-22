import type { NextConfig } from 'next';

/**
 * Daxoris Software — Next.js Configuration
 * Optimizations for Turbopack, standalone builds, and asset caching.
 */
const nextConfig: NextConfig = {
  // Output standalone for Docker / Kubernetes containerization
  output: 'standalone',

  // Experimental flags for React 19 / Turbopack
  experimental: {
    // optimizeCss: true, // Only if Critters is explicitly needed
    optimizePackageImports: ['@mui/material', 'lucide-react'],
  },

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Environment variable exposures
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://api.daxoris.com',
    NEXT_PUBLIC_APP_NAME: 'Daxoris Software',
  },

  // Static Asset Image Optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.daxoris.com',
      },
    ],
  },
};

export default nextConfig;

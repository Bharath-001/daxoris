// ============================================================
// Daxoris Software — Next.js Root Layout
// Server Component — Optimizes initial paint speed.
// Sets up fonts, metadata, ThemeProvider, and global structure.
// ============================================================

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/providers/ThemeProvider';
import './globals.css';

// ----------------------------------------------------------
// Google Font — Inter (Variable Weight)
// Next.js font optimization: loaded as Server Component
// ----------------------------------------------------------
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

// ----------------------------------------------------------
// SEO Metadata
// ----------------------------------------------------------
export const metadata: Metadata = {
  title: {
    default: 'Daxoris Software | Enterprise Full-Stack & AI Architecture',
    template: '%s | Daxoris Software',
  },
  description:
    'Daxoris Software designs, deploys, and manages high-performance custom software, autonomous AI agent workflows, and intelligent automation systems for B2B enterprises.',
  keywords: [
    'custom software engineering',
    'autonomous ai agents',
    'intelligent automation',
    'RAG pipelines',
    'devops infrastructure',
    'data engineering',
    'ui ux prototyping',
  ],
  authors: [{ name: 'Daxoris Software Private Limited' }],
  creator: 'Daxoris Software',
  publisher: 'Daxoris Software Private Limited',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Daxoris Software | Enterprise Full-Stack & AI Architecture',
    description:
      'Enterprise-grade custom software, AI agent orchestration, and intelligent automation solutions for B2B platforms.',
    siteName: 'Daxoris Software',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daxoris Software',
    description:
      'Enterprise custom software, AI agent orchestration, and robust automation solutions.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0F19',
};

// ----------------------------------------------------------
// Root Layout
// ----------------------------------------------------------
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="bg-[#0B0F19] text-[#F9FAFB] antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

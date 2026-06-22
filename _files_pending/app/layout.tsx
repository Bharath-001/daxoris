// ============================================================
// Aetheris Technical Architecture — Next.js Root Layout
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
    default: 'Aetheris Technical Architecture | Enterprise Multi-Cloud & Cybersecurity Solutions',
    template: '%s | Aetheris Technical Architecture',
  },
  description:
    'Aetheris designs, deploys, and manages high-performance multi-cloud environments, zero-trust cybersecurity architectures, and intelligent automation systems for mid-market healthcare, financial, and logistics platforms.',
  keywords: [
    'enterprise cloud architecture',
    'multi-cloud infrastructure',
    'zero-trust security',
    'managed cloud services',
    'Kubernetes deployment',
    'HIPAA compliance',
    'SOC 2 Type II',
    'intelligent automation',
    'AI implementation',
    'cloud cost optimization',
  ],
  authors: [{ name: 'Aetheris Technical Architecture' }],
  creator: 'Aetheris Technical Architecture',
  publisher: 'Aetheris Technical Architecture',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Aetheris Technical Architecture | Enterprise Multi-Cloud & Cybersecurity Solutions',
    description:
      'Enterprise-grade multi-cloud, zero-trust security, and intelligent automation solutions for healthcare, financial, and logistics platforms.',
    siteName: 'Aetheris Technical Architecture',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aetheris Technical Architecture',
    description:
      'Enterprise multi-cloud, zero-trust security, and AI automation solutions.',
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

// ============================================================
// Services Grid — Server Component
// 3-column responsive card matrix (exact spec data)
// ============================================================

import ServiceCard from '@/components/ServicesGrid/ServiceCard';
import SectionWrapper from '@/components/ui/SectionWrapper';
import type { ServiceCardProps } from '@/types';

// Exact spec data — typed against ServiceCardProps interface
const SERVICES: ServiceCardProps[] = [
  {
    title: 'Platform Engineering & Managed Multi-Cloud Environments',
    feature:
      'Deployment of containerized Kubernetes clusters across multi-cloud infrastructure via IaC.',
    advantage:
      'Replaces fragmented, manual engineering workflows with standardized, automated templates.',
    benefit:
      'Reduces average cloud hosting spend by 30% while securing 99.99% operational uptime.',
    href: '/services/cloud-architecture',
    icon: '⬡',
  },
  {
    title: 'Zero-Trust Cyber Defense & Regulatory Compliance',
    feature:
      'Continuous perimeter surveillance, role-based identity verification pipelines, and automated scans.',
    advantage:
      'Executes continuous identity validation checks across every operational network node.',
    benefit:
      'Immunizes critical databases against unauthorized breaches and enforces 100% HIPAA/GDPR alignment.',
    href: '/services/security-protocols',
    icon: '🔐',
  },
  {
    title: 'Intelligent Automation & Custom Agentic AI Implementations',
    feature:
      'Integration of secure retrieval-augmented generation (RAG) models and autonomous runtime agents.',
    advantage:
      'Segregates processing tasks within isolated, high-security cloud parameters.',
    benefit:
      'Slashes data handling bottlenecks by 40% and automates high-volume tier-1 operations.',
    href: '/services/ai-implementation',
    icon: '⚡',
  },
];

/**
 * ServicesGrid — Server Component
 * Renders the full 3-column responsive card matrix.
 */
export default function ServicesGrid(): React.JSX.Element {
  return (
    <SectionWrapper id="services" dark divider>
      {/* Section header */}
      <div className="text-center mb-16">
        <p className="text-xs font-bold text-[#10B981] uppercase tracking-widest mb-3">
          Core Service Capabilities
        </p>
        <h2
          className="font-bold text-[#F9FAFB] mb-4"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
        >
          Enterprise Infrastructure,{' '}
          <span className="text-gradient-accent">Engineered Precisely</span>
        </h2>
        <p className="text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
          From multi-cloud platform engineering to zero-trust security and AI-driven automation
          — mapped to measurable business outcomes for your organization.
        </p>
      </div>

      {/* 3-column responsive grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        role="list"
        aria-label="Core service offerings"
      >
        {SERVICES.map((service) => (
          <div key={service.title} role="listitem">
            <ServiceCard {...service} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

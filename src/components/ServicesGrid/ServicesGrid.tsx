'use client';

// ============================================================
// ServicesGrid — 7-Category Taxonomy & Filter Matrix
// ============================================================

import React, { useState } from 'react';
import type { ServiceCategory } from '@/types';

const CATEGORIES: ServiceCategory[] = [
  {
    id: 'custom-software',
    label: 'Custom Software Engineering',
    services: [
      {
        title: 'Full-Stack Web Application Development',
        feature: 'Leveraging modern server-side architectures, Next.js, React, TypeScript, Tailwind CSS, and optimized Python backend layers.',
        benefit: 'Delivers scalable, high-performance web platforms that handle heavy data loads with zero latency drops.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Mobile Product Engineering',
        feature: 'High-performance cross-platform and native application architectures.',
        benefit: 'Provides seamless, native-feeling user experiences across all devices while sharing core business logic.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'SaaS & MVP Development',
        feature: 'Accelerated 6-to-8 week production-ready code deployment for funded startups and innovation teams.',
        benefit: 'Brings your core product to market rapidly without sacrificing enterprise-grade architectural integrity.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Robust API Design & Architecture',
        feature: 'High-velocity RESTful and GraphQL pipelines built using Python/FastAPI.',
        benefit: 'Ensures flawless, instantaneous data exchange between disjointed enterprise microservices.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
    ]
  },
  {
    id: 'autonomous-ai',
    label: 'Autonomous AI Agents',
    services: [
      {
        title: 'Multi-Agent Workflow Design',
        feature: 'Coordinating independent, specialized AI agent networks for complex corporate problem-solving.',
        benefit: 'Automates multi-step cognitive tasks that previously required entire human departments to execute.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Tool-Use & Function Calling Integration',
        feature: 'Empowering models to securely interact with database layers, external webhooks, and third-party APIs.',
        benefit: 'Transforms static LLMs into active systems capable of reading, writing, and executing operational commands.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Human-in-the-Loop (HITL) Workflows',
        feature: 'Designing collaborative UI states that seamlessly blend automated AI execution with manual supervisor approvals.',
        benefit: 'Maintains strict human oversight and compliance validation on all AI-generated actions.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
    ]
  },
  {
    id: 'intelligent-automation',
    label: 'Intelligent Automation & RPA',
    services: [
      {
        title: 'API-Driven Workflow Automation',
        feature: 'Eliminating manual operational silos through secure, system-wide triggers and backend hooks.',
        benefit: 'Slashes operational overhead by automating repetitive data-entry and synchronization tasks.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Intelligent Document Processing (IDP)',
        feature: 'Automated data extraction, parsing, and structured database storage from unstructured corporate documents.',
        benefit: 'Eliminates 90% of manual data entry errors and accelerates document processing timelines by 10x.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Legacy System Automation',
        feature: 'Retrofitting programmatic hooks and scripts onto outdated, closed business software ecosystems.',
        benefit: 'Breathes new life and API connectivity into mission-critical legacy mainframes without full migration risks.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
    ]
  },
  {
    id: 'rag-pipelines',
    label: 'RAG Pipelines',
    services: [
      {
        title: 'AI Guardrails & Governance',
        feature: 'Enforcing strict semantic boundaries, safety constraints, and enterprise security layers on LLM interaction.',
        benefit: 'Guarantees that your AI systems never hallucinate dangerous commands or leak restricted PII.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Model Fine-Tuning & Prompt Engineering',
        feature: 'Optimizing proprietary weights and context tokens to specialize model performance for strict industry domains.',
        benefit: 'Dramatically increases the accuracy and relevance of AI outputs for your specific niche.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
    ]
  },
  {
    id: 'advanced-devops',
    label: 'Advanced DevOps',
    services: [
      {
        title: 'Cloud Architecture & Migration',
        feature: 'Refactoring rigid monolithic platforms into secure, auto-scaling container networks via AWS/Azure/GCP.',
        benefit: 'Reduces cloud overhead by 30% while securing 99.99% operational uptime.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'CI/CD Pipeline Automation',
        feature: 'Establishing ironclad, automated testing and zero-downtime deployment runners.',
        benefit: 'Accelerates your release cycle from months to minutes safely.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Performance & Network Observability',
        feature: 'Deep, server-side monitoring to eliminate latency bottlenecks and slash infrastructure bills.',
        benefit: 'Provides total visibility into your system health, preventing outages before they happen.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Self-Healing Infrastructure',
        feature: 'Automated orchestration scripts that detect, isolate, and remediate system faults instantly.',
        benefit: 'Automatically recovers from tier-1 crashes without paging your engineering team at 3 AM.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
      {
        title: 'Automated Testing & Security Pipelines',
        feature: 'Continuous security posture scanning and automated code-coverage enforcement.',
        benefit: 'Blocks vulnerabilities from ever reaching production.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
    ]
  },
  {
    id: 'data-engineering',
    label: 'Data Engineering',
    services: [
      {
        title: 'Data Engineering & Operations',
        feature: 'Structured engineering pipelines, data warehousing architecture, and real-time analytical business intelligence synchronization.',
        benefit: 'Transforms siloed raw data into real-time, actionable corporate intelligence dashboards.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
    ]
  },
  {
    id: 'ui-ux',
    label: 'UI/UX Design',
    services: [
      {
        title: 'Design Systems Engineering',
        feature: 'Developing highly reusable component libraries built on strict token structures via Tailwind and custom MUI wrappers.',
        benefit: 'Ensures absolute visual consistency across your entire product suite while speeding up front-end development.',
        cta: 'Initiate Architecture Diagnostic Review →',
      },
    ]
  },
];

export default function ServicesGrid(): React.JSX.Element {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(CATEGORIES[0].id);

  const activeCategory = CATEGORIES.find(c => c.id === activeCategoryId) || CATEGORIES[0];

  return (
    <section id="services" style={{ background: '#0B0F19', padding: '96px 0', minHeight: '800px' }}>
      {/* Divider */}
      <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.2) 50%, transparent)', marginBottom: 80 }} aria-hidden="true" />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ margin: '0 0 12px', fontSize: '0.6875rem', fontWeight: 700, color: '#10B981', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Systematic Service Catalog
          </p>
          <h2 style={{ margin: '0 0 16px', fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.625rem)', color: '#F9FAFB', lineHeight: 1.2 }}>
            Enterprise Architecture,{' '}
            <span className="text-gradient-accent">Engineered Precisely</span>
          </h2>
          <p style={{ margin: 0, color: '#9CA3AF', maxWidth: 640, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7, fontSize: '1rem' }}>
            Explore our 7 core technical categories. From custom software engineering to autonomous AI agents—everything is built on flawless logic and unshakeable stability.
          </p>
        </div>

        {/* Filter Matrix (Tabs) */}
        <div 
          role="tablist" 
          aria-label="Service Categories"
          style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 12, 
            justifyContent: 'center', 
            marginBottom: 64 
          }}
        >
          {CATEGORIES.map(category => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                id={`tab-${category.id}`}
                onClick={() => setActiveCategoryId(category.id)}
                style={{
                  padding: '10px 20px',
                  borderRadius: 999,
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background: isActive ? 'rgba(16,185,129,0.1)' : 'rgba(17,24,39,0.6)',
                  border: isActive ? '1px solid rgba(16,185,129,0.4)' : '1px solid rgba(249,250,251,0.08)',
                  color: isActive ? '#10B981' : '#9CA3AF',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.color = '#F9FAFB';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,250,251,0.2)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.color = '#9CA3AF';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,250,251,0.08)';
                  }
                }}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        {/* Active Category Content Grid */}
        <div
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 24,
            alignItems: 'stretch',
            animation: 'fadeIn 0.4s ease forwards',
          }}
        >
          {activeCategory.services.map((service, idx) => (
            <article
              key={idx}
              aria-label={`Service: ${service.title}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                background: '#111827',
                border: '1px solid rgba(249,250,251,0.07)',
                borderRadius: 14,
                padding: '32px',
                height: '100%',
                transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(16,185,129,0.3)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 48px rgba(0,0,0,0.4)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,250,251,0.07)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              <h3 style={{ margin: '0 0 24px', fontWeight: 700, fontSize: '1.125rem', color: '#F9FAFB', lineHeight: 1.35 }}>
                {service.title}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
                
                {/* Feature */}
                <div style={{ padding: '16px', background: 'rgba(16,185,129,0.04)', border: '1px solid rgba(16,185,129,0.12)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    <span style={{ fontSize: '0.6875rem', fontWeight: 800, color: '#10B981', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Technical Execution</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: '#D1D5DB', lineHeight: 1.6 }}>{service.feature}</p>
                </div>

                {/* Benefit */}
                <div style={{ padding: '16px', background: 'rgba(245,158,11,0.04)', border: '1px solid rgba(245,158,11,0.12)', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span style={{ fontSize: '0.6875rem', fontWeight: 800, color: '#F59E0B', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Business Benefit</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: '#D1D5DB', lineHeight: 1.6 }}>{service.benefit}</p>
                </div>

              </div>

              {/* CTA */}
              <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(249,250,251,0.07)' }}>
                <a href="#lead-capture" style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#10B981', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {service.cta}
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

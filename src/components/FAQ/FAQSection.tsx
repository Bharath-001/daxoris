'use client';

// ============================================================
// FAQSection — Client Component (MUI Accordion)
// ============================================================

import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

const FAQS = [
  {
    id: 'panel1',
    question: 'How does Daxoris Software ensure zero downtime during legacy system migrations?',
    answer: 'We utilize a blue-green deployment strategy combined with containerized microservices orchestration. Your legacy monolith continues serving production traffic while we build, sync, and load-test the new environment in parallel. Traffic routing is flipped only when the new environment achieves 100% health-check verification.',
  },
  {
    id: 'panel2',
    question: 'Are your multi-cloud architectures compliant with SOC 2 and HIPAA?',
    answer: 'Yes. Compliance is baked into our Infrastructure-as-Code (IaC) templates. We implement strict data-at-rest and data-in-transit encryption, centralized audit logging, and role-based access control (RBAC) by default, fully satisfying SOC 2 Type II, HIPAA, and ISO 27001 requirements.',
  },
  {
    id: 'panel3',
    question: 'What is the typical timeline from diagnostic assessment to full production?',
    answer: 'While enterprise complexities vary, our standardized deployment frameworks allow us to move from the initial diagnostic assessment to a fully operational, managed production environment in an average of 4 to 6 weeks.',
  },
  {
    id: 'panel4',
    question: 'How do you handle ongoing maintenance and incident response?',
    answer: 'Daxoris Software provides 24/7/365 managed services. Our automated monitoring systems detect anomalies and trigger self-healing protocols for tier-1 issues. For complex escalations, our dedicated senior site reliability engineering (SRE) team responds within a strict 15-minute SLA.',
  },
];

export default function FAQSection(): React.JSX.Element {
  const [expanded, setExpanded] = useState<string | false>('panel1');

  const handleChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <section id="faq" style={{ background: '#0B0F19', padding: '96px 0', position: 'relative' }}>
      <div style={{ height: 1, position: 'absolute', top: 0, left: 0, right: 0, background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.2) 50%, transparent)' }} aria-hidden="true" />

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ margin: '0 0 12px', fontSize: '0.6875rem', fontWeight: 700, color: '#10B981', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Technical FAQ
          </p>
          <h2 style={{ margin: '0 0 16px', fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.625rem)', color: '#F9FAFB' }}>
            Common Architecture <span className="text-gradient-accent">Inquiries</span>
          </h2>
        </div>

        {/* Accordions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map((faq) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleChange(faq.id)}
              disableGutters
              elevation={0}
              square
              sx={{
                background: 'transparent',
                border: expanded === faq.id ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(249,250,251,0.08)',
                borderRadius: '12px !important',
                overflow: 'hidden',
                transition: 'all 0.2s',
                '&:before': { display: 'none' },
                ...(expanded === faq.id && {
                  boxShadow: '0 8px 30px rgba(0,0,0,0.3), 0 0 0 1px rgba(16,185,129,0.05)',
                }),
              }}
            >
              <AccordionSummary
                expandIcon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={expanded === faq.id ? '#10B981' : '#6B7280'} strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                }
                aria-controls={`${faq.id}-content`}
                id={`${faq.id}-header`}
                sx={{
                  padding: '20px 24px',
                  minHeight: 'auto',
                  '& .MuiAccordionSummary-content': { margin: 0 },
                  ...(expanded === faq.id && {
                    background: 'rgba(16,185,129,0.04)',
                  }),
                }}
              >
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: expanded === faq.id ? '#10B981' : '#F9FAFB', transition: 'color 0.2s' }}>
                  {faq.question}
                </h3>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 24px 24px', background: expanded === faq.id ? 'rgba(16,185,129,0.04)' : 'transparent' }}>
                <p style={{ margin: 0, fontSize: '0.9375rem', color: '#9CA3AF', lineHeight: 1.7 }}>
                  {faq.answer}
                </p>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>

      </div>
    </section>
  );
}

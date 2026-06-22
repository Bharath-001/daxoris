'use client';

// ============================================================
// FAQ Section — Client Component
// MUI Accordion with full ARIA: aria-expanded, aria-controls,
// tabIndex, and keyboard navigation support
// ============================================================

import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SectionWrapper from '@/components/ui/SectionWrapper';
import type { FAQItem } from '@/types';

// Exact spec data
const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-migration-timeline',
    question: 'How long does a typical system migration take?',
    answer:
      'Most enterprise system migrations are completed within a structured 4 to 6-week engagement window. Aetheris employs a phased integration methodology — staging environments are deployed and validated before any production traffic is transitioned. This deliberate, sequenced approach eliminates application downtime risk entirely. Complex multi-system migrations involving legacy ERP or healthcare record systems may extend to 8 weeks, with each phase gated by signed-off technical validation milestones.',
  },
  {
    id: 'faq-it-team',
    question: 'Will our internal IT team be overwhelmed during the migration?',
    answer:
      'No. Aetheris assumes full operational responsibility for all technical execution — including discovery auditing, infrastructure coding, staging environment setup, QA validation, and production deployment. Your internal IT staff are required only for high-level architectural review sessions (typically 2–3 hours per week) and final go-live sign-off. We embed alongside your team, not on top of them, ensuring your staff remain focused on core business operations throughout the engagement.',
  },
  {
    id: 'faq-pricing',
    question: 'How are Aetheris service engagements priced?',
    answer:
      'Aetheris operates on a transparent fixed-fee engagement model, established following the initial complimentary diagnostic review. All deliverables, timelines, and costs are codified upfront within a formal Statement of Work before any billable work begins. Ongoing managed infrastructure engagements transition into clearly defined Service Level Agreements (SLAs) with guaranteed performance thresholds, eliminating variable cost surprises common in traditional consulting arrangements. No hourly billing. No scope creep surprises.',
  },
];

/**
 * FAQSection — Client Component
 * MUI Accordion with comprehensive ARIA compliance.
 * Each Accordion has aria-expanded, aria-controls, and tabIndex.
 */
export default function FAQSection(): React.JSX.Element {
  // Track expanded panel state for controlled Accordion behavior
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange =
    (panelId: string) =>
    (_event: React.SyntheticEvent, isExpanded: boolean): void => {
      setExpanded(isExpanded ? panelId : false);
    };

  return (
    <SectionWrapper id="faq" divider>
      {/* Section header */}
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-[#10B981] uppercase tracking-widest mb-3">
            Frequently Asked Questions
          </p>
          <h2
            className="font-bold text-[#F9FAFB] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          >
            Addressing Your{' '}
            <span className="text-gradient-accent">Technical Concerns</span>
          </h2>
          <p className="text-[#9CA3AF] leading-relaxed">
            Enterprise IT decisions carry significant operational risk. Here we address
            the most critical questions our clients raise before engagement.
          </p>
        </div>

        {/* MUI Accordion Matrix */}
        <div
          role="region"
          aria-label="Frequently asked questions"
        >
          {FAQ_ITEMS.map((item, index) => {
            const isExpanded = expanded === item.id;
            const panelContentId = `${item.id}-content`;
            const panelHeaderId = `${item.id}-header`;

            return (
              <Accordion
                key={item.id}
                expanded={isExpanded}
                onChange={handleChange(item.id)}
                // aria-expanded is handled by MUI natively via expanded prop
              >
                <AccordionSummary
                  expandIcon={
                    <ExpandMoreIcon
                      sx={{
                        color: isExpanded ? '#10B981' : '#9CA3AF',
                        transition: 'color 0.2s ease',
                      }}
                      aria-hidden="true"
                    />
                  }
                  aria-controls={panelContentId}
                  id={panelHeaderId}
                  aria-expanded={isExpanded}
                  tabIndex={0}
                >
                  <div className="flex items-center gap-4 pr-4">
                    {/* Question number */}
                    <span
                      className="
                        flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                        text-xs font-bold
                      "
                      style={{
                        background: isExpanded
                          ? 'rgba(16,185,129,0.15)'
                          : 'rgba(249,250,251,0.05)',
                        color: isExpanded ? '#10B981' : '#6B7280',
                        border: `1px solid ${isExpanded ? 'rgba(16,185,129,0.3)' : 'rgba(249,250,251,0.08)'}`,
                        transition: 'all 0.2s ease',
                      }}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    {/* Question text */}
                    <span
                      className="font-semibold text-left"
                      style={{
                        color: isExpanded ? '#F9FAFB' : '#D1D5DB',
                        fontSize: '0.9375rem',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {item.question}
                    </span>
                  </div>
                </AccordionSummary>

                <AccordionDetails
                  id={panelContentId}
                  role="region"
                  aria-labelledby={panelHeaderId}
                >
                  <p className="text-sm text-[#9CA3AF] leading-relaxed pl-11">
                    {item.answer}
                  </p>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-10">
          <p className="text-sm text-[#6B7280]">
            Have a specific technical question?{' '}
            <a
              href="#lead-capture"
              className="text-[#10B981] hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded"
            >
              Book a diagnostic session
            </a>{' '}
            or call{' '}
            <a
              href="tel:+18885072824"
              className="text-[#10B981] hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded"
            >
              +1-888-507-2824
            </a>
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

'use client';

// ============================================================
// Success Modal — Client Component
// MUI Dialog confirming lead submission with post-conversion roadmap
// ============================================================

import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Button from '@mui/material/Button';

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  email?: string;
}

// Post-conversion touchpoint steps shown in the modal
const NEXT_STEPS = [
  {
    step: '1',
    title: 'Confirmation Email Dispatched',
    description: 'A detailed intake summary has been sent to your business email.',
    eta: 'Within 5 minutes',
  },
  {
    step: '2',
    title: 'Senior Architect Assignment',
    description:
      'A dedicated Aetheris senior architect will review your technical profile before the session.',
    eta: 'Within 2 business hours',
  },
  {
    step: '3',
    title: 'Live Architecture Review',
    description:
      'A 15-minute focused diagnostic session will be scheduled at your availability.',
    eta: 'Within 24 hours',
  },
  {
    step: '4',
    title: 'Custom Diagnostic Report Delivered',
    description:
      'Your personalized System Health Scorecard and cost optimization model are delivered post-session.',
    eta: 'Same-day delivery',
  },
];

/**
 * SuccessModal — Client Component
 * Elegant MUI Dialog displayed on successful lead form submission.
 * Details the post-conversion touchpoint roadmap.
 */
export default function SuccessModal({
  open,
  onClose,
  email,
}: SuccessModalProps): React.JSX.Element {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="success-modal-title"
      aria-describedby="success-modal-description"
    >
      <DialogTitle id="success-modal-title">
        <div className="flex items-center gap-4">
          {/* Success icon */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.1) 100%)',
              border: '1px solid rgba(16,185,129,0.3)',
            }}
            aria-hidden="true"
          >
            <svg
              className="w-6 h-6 text-[#10B981]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div>
            <p className="text-xl font-bold text-[#F9FAFB]">
              Assessment Request Received
            </p>
            {email && (
              <p className="text-sm font-normal text-[#9CA3AF] mt-0.5">
                Confirmation sent to{' '}
                <span className="text-[#10B981] font-medium">{email}</span>
              </p>
            )}
          </div>
        </div>
      </DialogTitle>

      <DialogContent id="success-modal-description">
        <p className="text-sm text-[#9CA3AF] mb-6 leading-relaxed">
          Your technical assessment profile has been securely received. Here is exactly
          what happens next:
        </p>

        {/* Next steps */}
        <ol className="flex flex-col gap-4" aria-label="Post-submission next steps">
          {NEXT_STEPS.map((step, i) => (
            <li key={i} className="flex gap-4">
              {/* Step number */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5"
                style={{
                  background: 'rgba(16,185,129,0.15)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  color: '#10B981',
                }}
                aria-hidden="true"
              >
                {step.step}
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#F9FAFB]">{step.title}</p>
                <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">
                  {step.description}
                </p>
                <p className="text-[10px] font-medium text-[#10B981] mt-1.5 uppercase tracking-wide">
                  ⏱ {step.eta}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Privacy assurance */}
        <div
          className="flex items-start gap-3 mt-6 p-4 rounded-xl"
          style={{
            background: 'rgba(16,185,129,0.05)',
            border: '1px solid rgba(16,185,129,0.12)',
          }}
        >
          <svg
            className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-xs text-[#9CA3AF] leading-relaxed">
            Your technical assessments are secured under strict non-disclosure terms.
            All data is encrypted and never shared with third parties.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-8">
          <Button
            variant="contained"
            onClick={onClose}
            fullWidth
            id="success-modal-close-btn"
            aria-label="Close this confirmation dialog"
            sx={{
              background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
              color: '#0B0F19',
              fontWeight: 700,
              '&:hover': {
                background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
              },
            }}
          >
            Understood — I&#39;ll await contact
          </Button>
        </div>

        {/* Direct contact */}
        <p className="text-center text-xs text-[#4B5563] mt-4">
          Need immediate assistance?{' '}
          <a
            href="tel:+18885072824"
            className="text-[#10B981] hover:underline"
          >
            Call +1-888-507-2824
          </a>
        </p>
      </DialogContent>
    </Dialog>
  );
}

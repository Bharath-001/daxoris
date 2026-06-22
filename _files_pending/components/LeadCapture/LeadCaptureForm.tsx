'use client';

// ============================================================
// Lead Capture Form — Client Component (State Machine)
// Multi-step form with:
//   Step 1: Technical Profiling (challenges + server count)
//   Step 2: Contact Attribution (business email + phone)
// State machine: IDLE → IS_SUBMITTING → SUBMIT_SUCCESS | SUBMIT_ERROR
// Full inline validation (business email, international phone)
// ============================================================

import React, { useState, useCallback } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import SectionWrapper from '@/components/ui/SectionWrapper';
import ErrorFallback from '@/components/ui/ErrorFallback';
import SuccessModal from '@/components/LeadCapture/SuccessModal';
import { validateStep1, validateStep2 } from '@/lib/validation';
import { submitLead, isApiError } from '@/lib/api-client';
import type {
  FormStep1Data,
  FormStep2Data,
  SubmitState,
  OperationalChallenge,
  ServerCountRange,
} from '@/types';

// ----------------------------------------------------------
// Constants
// ----------------------------------------------------------
const CHALLENGE_OPTIONS: { id: OperationalChallenge; label: string; description: string }[] = [
  {
    id: 'cloud-cost-latency',
    label: 'Cloud Infrastructure Cost & Latency',
    description: 'Over-provisioned resources, slow response times, unpredictable cloud bills.',
  },
  {
    id: 'zero-trust-compliance',
    label: 'Zero-Trust Security & Compliance Hardening',
    description: 'HIPAA, SOC 2, GDPR compliance gaps and identity perimeter vulnerabilities.',
  },
  {
    id: 'legacy-modernization-ai',
    label: 'Legacy Platform Modernization & AI Integration',
    description: 'Monolithic systems blocking scalability and preventing AI/automation adoption.',
  },
];

const SERVER_COUNT_OPTIONS: { id: ServerCountRange; label: string }[] = [
  { id: 'under-50', label: 'Under 50' },
  { id: '50-250', label: '50 – 250' },
  { id: 'more-than-250', label: 'More than 250' },
];

// ----------------------------------------------------------
// Step Indicator Component
// ----------------------------------------------------------
interface StepIndicatorProps {
  currentStep: 1 | 2;
}

function StepIndicator({ currentStep }: StepIndicatorProps): React.JSX.Element {
  return (
    <div className="flex items-center gap-4 mb-8" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={2} aria-label={`Form step ${currentStep} of 2`}>
      {[1, 2].map((step) => (
        <React.Fragment key={step}>
          <div className="flex items-center gap-2">
            <div
              className={`
                w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                transition-all duration-300 form-step-indicator
                ${currentStep === step ? 'active' : ''}
                ${currentStep > step ? 'completed' : ''}
              `}
              style={{
                background: currentStep > step
                  ? '#10B981'
                  : currentStep === step
                  ? 'transparent'
                  : 'transparent',
                border: `2px solid ${
                  currentStep > step
                    ? '#10B981'
                    : currentStep === step
                    ? '#10B981'
                    : 'rgba(249,250,251,0.15)'
                }`,
                color: currentStep > step
                  ? '#0B0F19'
                  : currentStep === step
                  ? '#10B981'
                  : '#6B7280',
              }}
              aria-hidden="true"
            >
              {currentStep > step ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                step
              )}
            </div>
            <span
              className="text-xs font-medium hidden sm:block"
              style={{
                color: currentStep >= step ? '#F9FAFB' : '#6B7280',
              }}
            >
              {step === 1 ? 'Technical Profile' : 'Contact Details'}
            </span>
          </div>

          {step === 1 && (
            <div
              className="flex-1 h-px"
              style={{
                background: currentStep > 1
                  ? '#10B981'
                  : 'rgba(249,250,251,0.1)',
                transition: 'background 0.3s ease',
              }}
              aria-hidden="true"
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ----------------------------------------------------------
// Main Form Component
// ----------------------------------------------------------
/**
 * LeadCaptureForm — Client Component
 * Multi-step form with full state machine and inline validation.
 */
export default function LeadCaptureForm(): React.JSX.Element {
  // Form step navigation
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);

  // Step 1 state
  const [step1Data, setStep1Data] = useState<FormStep1Data>({
    challenges: [],
    serverCount: '',
  });

  // Step 2 state
  const [step2Data, setStep2Data] = useState<FormStep2Data>({
    businessEmail: '',
    businessPhone: '',
  });

  // Validation errors
  const [step1Errors, setStep1Errors] = useState<{
    challengesError: string | null;
    serverCountError: string | null;
  }>({ challengesError: null, serverCountError: null });

  const [step2Errors, setStep2Errors] = useState<{
    emailError: string | null;
    phoneError: string | null;
  }>({ emailError: null, phoneError: null });

  // Submission state machine
  const [submitState, setSubmitState] = useState<SubmitState>('IDLE');
  const [submitError, setSubmitError] = useState<{ message: string } | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // ----------------------------------------------------------
  // Step 1 Handlers
  // ----------------------------------------------------------
  const toggleChallenge = useCallback((challengeId: OperationalChallenge) => {
    setStep1Data((prev) => ({
      ...prev,
      challenges: prev.challenges.includes(challengeId)
        ? prev.challenges.filter((c) => c !== challengeId)
        : [...prev.challenges, challengeId],
    }));
    // Clear challenge error on interaction
    setStep1Errors((prev) => ({ ...prev, challengesError: null }));
  }, []);

  const selectServerCount = useCallback((count: ServerCountRange) => {
    setStep1Data((prev) => ({ ...prev, serverCount: count }));
    setStep1Errors((prev) => ({ ...prev, serverCountError: null }));
  }, []);

  // ----------------------------------------------------------
  // Step Navigation with Validation Gate
  // ----------------------------------------------------------
  const handleStep1Next = useCallback(() => {
    const result = validateStep1(step1Data);
    if (!result.isValid) {
      setStep1Errors({
        challengesError: result.challengesError,
        serverCountError: result.serverCountError,
      });
      return; // Block transition
    }
    setCurrentStep(2);
  }, [step1Data]);

  const handleStep2Back = useCallback(() => {
    setCurrentStep(1);
    setStep2Errors({ emailError: null, phoneError: null });
  }, []);

  // ----------------------------------------------------------
  // Form Submission — State Machine
  // ----------------------------------------------------------
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate Step 2 before submitting
    const result = validateStep2(step2Data);
    if (!result.isValid) {
      setStep2Errors({
        emailError: result.emailError,
        phoneError: result.phoneError,
      });
      return;
    }

    // Transition: IDLE → IS_SUBMITTING
    setSubmitState('IS_SUBMITTING');
    setSubmitError(null);

    try {
      await submitLead({
        challenges: step1Data.challenges,
        serverCount: step1Data.serverCount as ServerCountRange,
        businessEmail: step2Data.businessEmail,
        businessPhone: step2Data.businessPhone,
      });

      // Transition: IS_SUBMITTING → SUBMIT_SUCCESS
      setSubmitState('SUBMIT_SUCCESS');
      setShowSuccessModal(true);

    } catch (error: unknown) {
      // Transition: IS_SUBMITTING → SUBMIT_ERROR
      setSubmitState('SUBMIT_ERROR');

      if (isApiError(error)) {
        setSubmitError({ message: error.message });
      } else {
        setSubmitError({ message: 'An unexpected error occurred. Please try again.' });
      }
    }
  }, [step1Data, step2Data]);

  const handleRetry = useCallback(() => {
    setSubmitState('IDLE');
    setSubmitError(null);
  }, []);

  // ----------------------------------------------------------
  // Render
  // ----------------------------------------------------------
  return (
    <SectionWrapper id="lead-capture" dark divider>
      <div className="max-w-2xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-10">
          <p className="text-xs font-bold text-[#10B981] uppercase tracking-widest mb-3">
            Schedule Your Assessment
          </p>
          <h2
            className="font-bold text-[#F9FAFB] mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          >
            Get Your Free{' '}
            <span className="text-gradient-accent">System Architecture Review</span>
          </h2>
          <p className="text-[#9CA3AF] leading-relaxed">
            15 minutes. No sales pitch. Receive a custom diagnostic report built around
            your specific infrastructure challenges.
          </p>
        </div>

        {/* Form Card */}
        <div
          className="rounded-2xl p-8 lg:p-10"
          style={{
            background: 'rgba(17,24,39,0.8)',
            border: '1px solid rgba(249,250,251,0.08)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Step Indicator */}
          <StepIndicator currentStep={currentStep} />

          {/* SUBMIT_ERROR fallback */}
          {submitState === 'SUBMIT_ERROR' && submitError && (
            <div className="mb-6">
              <ErrorFallback
                error={submitError}
                onRetry={handleRetry}
                title="Submission Failed"
                compact
              />
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="System architecture assessment request form"
          >

            {/* ============================================
                STEP 1 — Technical Profiling
                ============================================ */}
            {currentStep === 1 && (
              <div className="flex flex-col gap-8 animate-fade-in">

                {/* Challenge Multi-Select */}
                <fieldset>
                  <legend className="text-sm font-semibold text-[#F9FAFB] mb-1">
                    Primary Operational Challenges{' '}
                    <span className="text-[#EF4444] text-xs" aria-hidden="true">*</span>
                  </legend>
                  <p className="text-xs text-[#6B7280] mb-4">
                    Select all challenges relevant to your current environment.
                  </p>

                  <div className="flex flex-col gap-3" role="group" aria-required="true">
                    {CHALLENGE_OPTIONS.map((option) => {
                      const isSelected = step1Data.challenges.includes(option.id);
                      return (
                        <button
                          type="button"
                          key={option.id}
                          id={`challenge-${option.id}`}
                          onClick={() => toggleChallenge(option.id)}
                          aria-pressed={isSelected}
                          className={`
                            relative w-full text-left rounded-xl p-4 border transition-all duration-200
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]
                            focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]
                          `}
                          style={{
                            background: isSelected
                              ? 'rgba(16,185,129,0.08)'
                              : 'rgba(249,250,251,0.02)',
                            borderColor: isSelected
                              ? 'rgba(16,185,129,0.4)'
                              : 'rgba(249,250,251,0.08)',
                          }}
                        >
                          <div className="flex items-start gap-3">
                            {/* Checkbox indicator */}
                            <div
                              className={`
                                w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5
                                transition-all duration-200
                              `}
                              style={{
                                background: isSelected ? '#10B981' : 'transparent',
                                border: `2px solid ${isSelected ? '#10B981' : 'rgba(249,250,251,0.2)'}`,
                              }}
                              aria-hidden="true"
                            >
                              {isSelected && (
                                <svg className="w-3 h-3 text-[#0B0F19]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>

                            <div>
                              <p className={`text-sm font-semibold transition-colors duration-200 ${isSelected ? 'text-[#F9FAFB]' : 'text-[#D1D5DB]'}`}>
                                {option.label}
                              </p>
                              <p className="text-xs text-[#6B7280] mt-0.5 leading-relaxed">
                                {option.description}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Challenge validation error */}
                  {step1Errors.challengesError && (
                    <p
                      className="text-xs text-red-400 mt-2 flex items-center gap-1.5"
                      role="alert"
                      aria-live="polite"
                    >
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {step1Errors.challengesError}
                    </p>
                  )}
                </fieldset>

                {/* Server Count Radio */}
                <fieldset>
                  <legend className="text-sm font-semibold text-[#F9FAFB] mb-1">
                    Current Server Count{' '}
                    <span className="text-[#EF4444] text-xs" aria-hidden="true">*</span>
                  </legend>
                  <p className="text-xs text-[#6B7280] mb-4">
                    Approximate number of servers in your current infrastructure.
                  </p>

                  <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-required="true">
                    {SERVER_COUNT_OPTIONS.map((option) => {
                      const isSelected = step1Data.serverCount === option.id;
                      return (
                        <button
                          type="button"
                          key={option.id}
                          id={`server-count-${option.id}`}
                          onClick={() => selectServerCount(option.id)}
                          role="radio"
                          aria-checked={isSelected}
                          className={`
                            py-3 px-4 rounded-xl border text-sm font-semibold
                            transition-all duration-200 text-center
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]
                            focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]
                          `}
                          style={{
                            background: isSelected ? 'rgba(16,185,129,0.12)' : 'rgba(249,250,251,0.02)',
                            borderColor: isSelected ? 'rgba(16,185,129,0.5)' : 'rgba(249,250,251,0.08)',
                            color: isSelected ? '#10B981' : '#9CA3AF',
                          }}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Server count validation error */}
                  {step1Errors.serverCountError && (
                    <p
                      className="text-xs text-red-400 mt-2 flex items-center gap-1.5"
                      role="alert"
                      aria-live="polite"
                    >
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {step1Errors.serverCountError}
                    </p>
                  )}
                </fieldset>

                {/* Step 1 → Step 2 transition button */}
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  onClick={handleStep1Next}
                  fullWidth
                  id="form-step1-next-btn"
                  aria-label="Continue to contact details step"
                  endIcon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  }
                  sx={{
                    background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                    color: '#0B0F19',
                    fontWeight: 700,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
                    },
                  }}
                >
                  Continue to Contact Details
                </Button>
              </div>
            )}

            {/* ============================================
                STEP 2 — Contact Attribution
                ============================================ */}
            {currentStep === 2 && (
              <div className="flex flex-col gap-6 animate-fade-in">

                {/* Business Email */}
                <TextField
                  id="form-business-email"
                  label="Business Email"
                  type="email"
                  value={step2Data.businessEmail}
                  onChange={(e) => {
                    setStep2Data((prev) => ({ ...prev, businessEmail: e.target.value }));
                    setStep2Errors((prev) => ({ ...prev, emailError: null }));
                  }}
                  error={Boolean(step2Errors.emailError)}
                  helperText={step2Errors.emailError ?? 'Use your corporate email address (not Gmail, Yahoo, etc.)'}
                  fullWidth
                  required
                  autoComplete="email"
                  inputProps={{
                    'aria-label': 'Business email address',
                    'aria-describedby': step2Errors.emailError ? 'email-error' : undefined,
                    'aria-invalid': Boolean(step2Errors.emailError),
                  }}
                  placeholder="name@yourcompany.com"
                />

                {/* Business Phone */}
                <TextField
                  id="form-business-phone"
                  label="Business Phone Number"
                  type="tel"
                  value={step2Data.businessPhone}
                  onChange={(e) => {
                    setStep2Data((prev) => ({ ...prev, businessPhone: e.target.value }));
                    setStep2Errors((prev) => ({ ...prev, phoneError: null }));
                  }}
                  error={Boolean(step2Errors.phoneError)}
                  helperText={step2Errors.phoneError ?? 'Include country code for international numbers (e.g., +1-888-507-2824)'}
                  fullWidth
                  required
                  autoComplete="tel"
                  inputProps={{
                    'aria-label': 'Business phone number',
                    'aria-invalid': Boolean(step2Errors.phoneError),
                  }}
                  placeholder="+1-888-507-2824"
                />

                {/* Summary of Step 1 selections */}
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: 'rgba(16,185,129,0.05)',
                    border: '1px solid rgba(16,185,129,0.1)',
                  }}
                  aria-label="Summary of your technical profile selections"
                >
                  <p className="text-xs font-semibold text-[#10B981] mb-2 uppercase tracking-widest">
                    Your Technical Profile Summary
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {step1Data.challenges.map((c) => {
                      const opt = CHALLENGE_OPTIONS.find((o) => o.id === c);
                      return (
                        <span
                          key={c}
                          className="text-[10px] font-medium rounded-md px-2 py-1 text-[#10B981]"
                          style={{
                            background: 'rgba(16,185,129,0.1)',
                            border: '1px solid rgba(16,185,129,0.2)',
                          }}
                        >
                          {opt?.label}
                        </span>
                      );
                    })}
                    {step1Data.serverCount && (
                      <span
                        className="text-[10px] font-medium rounded-md px-2 py-1 text-[#9CA3AF]"
                        style={{
                          background: 'rgba(249,250,251,0.05)',
                          border: '1px solid rgba(249,250,251,0.1)',
                        }}
                      >
                        {SERVER_COUNT_OPTIONS.find((o) => o.id === step1Data.serverCount)?.label} servers
                      </span>
                    )}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Back button */}
                  <Button
                    type="button"
                    variant="outlined"
                    onClick={handleStep2Back}
                    id="form-step2-back-btn"
                    aria-label="Go back to technical profile step"
                    disabled={submitState === 'IS_SUBMITTING'}
                    sx={{
                      borderColor: 'rgba(249,250,251,0.15)',
                      color: '#9CA3AF',
                      '&:hover': {
                        borderColor: 'rgba(16,185,129,0.4)',
                        color: '#10B981',
                        background: 'rgba(16,185,129,0.05)',
                      },
                    }}
                    startIcon={
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                      </svg>
                    }
                  >
                    Back
                  </Button>

                  {/* Submit button */}
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    id="form-submit-btn"
                    disabled={submitState === 'IS_SUBMITTING'}
                    aria-label="Submit your architecture assessment request"
                    aria-busy={submitState === 'IS_SUBMITTING'}
                    sx={{
                      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                      color: '#0B0F19',
                      fontWeight: 700,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
                      },
                      '&:disabled': {
                        background: 'rgba(16,185,129,0.3)',
                        color: 'rgba(11,15,25,0.5)',
                      },
                    }}
                    startIcon={
                      submitState === 'IS_SUBMITTING' ? (
                        <CircularProgress size={16} sx={{ color: '#0B0F19' }} aria-hidden="true" />
                      ) : undefined
                    }
                  >
                    {submitState === 'IS_SUBMITTING'
                      ? 'Submitting Your Assessment...'
                      : 'Request My Free Architecture Review'}
                  </Button>
                </div>

                {/* Immutable privacy disclaimer */}
                <p
                  className="text-xs text-[#4B5563] text-center leading-relaxed"
                  aria-label="Data privacy disclaimer"
                >
                  🔒 Aetheris guarantees absolute data privacy. Your technical assessments
                  are secured under strict non-disclosure terms.
                </p>

              </div>
            )}

          </form>
        </div>

      </div>

      {/* Success Modal */}
      <SuccessModal
        open={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        email={step2Data.businessEmail}
      />
    </SectionWrapper>
  );
}

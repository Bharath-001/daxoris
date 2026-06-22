// ============================================================
// Aetheris Technical Architecture — Core Type System
// All shared interfaces. Strict mode: no `any` allowed.
// ============================================================

// ------------------------------------------------------------
// Service Card (FAB Framework)
// ------------------------------------------------------------
export interface ServiceCardProps {
  title: string;
  feature: string;
  advantage: string;
  benefit: string;
  href: string;
  icon?: string; // SVG path or icon identifier
}

// ------------------------------------------------------------
// Case Study
// ------------------------------------------------------------
export interface CaseStudyMetric {
  value: string;  // e.g. "-43%"
  label: string;  // e.g. "REDUCTION IN SYSTEM LATENCY"
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  company: string;
}

export interface CaseStudy {
  clientName: string;
  metrics: CaseStudyMetric[];
  challenge: string;
  solution: string;
  outcome: string;
  testimonial: Testimonial;
}

// ------------------------------------------------------------
// FAQ
// ------------------------------------------------------------
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// ------------------------------------------------------------
// Roadmap
// ------------------------------------------------------------
export interface RoadmapStep {
  step: string;         // "01"
  title: string;
  description: string;
  deliverable: string;
}

// ------------------------------------------------------------
// Lead Capture Form — Multi-Step State Machine
// ------------------------------------------------------------
export type OperationalChallenge =
  | 'cloud-cost-latency'
  | 'zero-trust-compliance'
  | 'legacy-modernization-ai';

export type ServerCountRange =
  | 'under-50'
  | '50-250'
  | 'more-than-250';

export interface FormStep1Data {
  challenges: OperationalChallenge[];
  serverCount: ServerCountRange | '';
}

export interface FormStep2Data {
  businessEmail: string;
  businessPhone: string;
}

export type FormData = FormStep1Data & FormStep2Data;

export type SubmitState =
  | 'IDLE'
  | 'IS_SUBMITTING'
  | 'SUBMIT_SUCCESS'
  | 'SUBMIT_ERROR';

// ------------------------------------------------------------
// API Layer
// ------------------------------------------------------------

/** Standard structured error returned by our API client */
export interface ApiError {
  status: number;
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

/** Generic paginated API response wrapper */
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page: number;
    total: number;
    perPage: number;
  };
}

/** JWT auth token schema */
export interface AuthToken {
  accessToken: string;
  tokenType: 'Bearer';
  expiresIn: number; // seconds
}

/** Lead capture submission payload */
export interface LeadSubmissionPayload {
  challenges: OperationalChallenge[];
  serverCount: ServerCountRange;
  businessEmail: string;
  businessPhone: string;
}

/** Lead capture API response */
export interface LeadSubmissionResponse {
  id: string;
  message: string;
  nextSteps: string[];
}

// ------------------------------------------------------------
// Navigation
// ------------------------------------------------------------
export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

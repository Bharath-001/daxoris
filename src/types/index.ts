// Daxoris Software - Core Type System

// ------------------------------------------------------------
// Services Taxonomy
// ------------------------------------------------------------
export interface ServiceItem {
  title: string;
  feature: string;
  benefit: string;
  cta: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  services: ServiceItem[];
}

// ------------------------------------------------------------
// Validation
// ------------------------------------------------------------
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface AuthToken {
  accessToken: string;
  tokenType: string;
}

export interface LeadSubmissionPayload {
  services: string[];
  firstName: string;
  lastName: string;
  businessEmail: string;
  businessPhone: string;
}

export interface LeadSubmissionResponse {
  success: boolean;
  trackingId: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
}

export interface FormStep1Data {
  selectedServices: string[];
}

export interface FormStep2Data {
  firstName: string;
  lastName: string;
  businessEmail: string;
  businessPhone: string;
}

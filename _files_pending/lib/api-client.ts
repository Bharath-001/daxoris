// ============================================================
// Aetheris Technical Architecture — API Client
// Axios instance with:
//   • Bearer JWT authentication interceptor
//   • Standard CORS header mapping
//   • Structured 500-error interceptor returning ApiError
//   • Exponential backoff retry logic (max 3 attempts)
// ============================================================

import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import type { ApiError, AuthToken, LeadSubmissionPayload, LeadSubmissionResponse, ApiResponse } from '@/types';

// ------------------------------------------------------------
// Token Storage Abstraction
// In production, integrate with a secure HTTP-only cookie store.
// ------------------------------------------------------------
let _authToken: AuthToken | null = null;

export const setAuthToken = (token: AuthToken): void => {
  _authToken = token;
};

export const clearAuthToken = (): void => {
  _authToken = null;
};

// ------------------------------------------------------------
// Retry Configuration
// ------------------------------------------------------------
const MAX_RETRY_ATTEMPTS = 3;
const RETRY_STATUS_CODES = [500, 502, 503, 504];

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const getRetryDelay = (attempt: number): number =>
  Math.min(1000 * Math.pow(2, attempt), 8000); // 1s, 2s, 4s (capped at 8s)

// ------------------------------------------------------------
// Error Normalizer
// Converts any Axios error into a structured ApiError object
// ------------------------------------------------------------
const normalizeError = (error: AxiosError): ApiError => {
  if (error.response) {
    // Server responded with a non-2xx status
    const responseData = error.response.data as Record<string, unknown>;
    return {
      status: error.response.status,
      code: (responseData?.code as string) ?? `HTTP_${error.response.status}`,
      message:
        (responseData?.message as string) ??
        (responseData?.detail as string) ??
        `Server error: ${error.response.status}`,
      details: responseData?.details as Record<string, string[]> | undefined,
    };
  }

  if (error.request) {
    // Request was made but no response received (network disconnect)
    return {
      status: 0,
      code: 'NETWORK_ERROR',
      message:
        'Unable to reach the server. Please check your connection and try again.',
    };
  }

  // Request setup error
  return {
    status: 0,
    code: 'CLIENT_ERROR',
    message: error.message ?? 'An unexpected client-side error occurred.',
  };
};

// ------------------------------------------------------------
// Axios Instance Factory
// ------------------------------------------------------------
const createApiClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? '/api',
    timeout: 15000, // 15 second request timeout
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      // Standard CORS header — backend must echo this back
      'X-Requested-With': 'XMLHttpRequest',
    },
  });

  // ----------------------------------------------------------
  // REQUEST INTERCEPTOR: Inject Bearer JWT
  // ----------------------------------------------------------
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
      if (_authToken?.accessToken) {
        config.headers.set(
          'Authorization',
          `${_authToken.tokenType} ${_authToken.accessToken}`
        );
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(normalizeError(error))
  );

  // ----------------------------------------------------------
  // RESPONSE INTERCEPTOR: Normalize errors + retry on 5xx
  // ----------------------------------------------------------
  instance.interceptors.response.use(
    (response: AxiosResponse): AxiosResponse => response,
    async (error: AxiosError) => {
      const config = error.config as AxiosRequestConfig & {
        _retryCount?: number;
      };

      // Initialize retry counter
      if (config._retryCount === undefined) {
        config._retryCount = 0;
      }

      const shouldRetry =
        error.response !== undefined &&
        RETRY_STATUS_CODES.includes(error.response.status) &&
        config._retryCount < MAX_RETRY_ATTEMPTS;

      if (shouldRetry) {
        config._retryCount += 1;
        const delay = getRetryDelay(config._retryCount);
        console.warn(
          `[API Client] Retry attempt ${config._retryCount}/${MAX_RETRY_ATTEMPTS} after ${delay}ms for ${config.url}`
        );
        await sleep(delay);
        return instance(config);
      }

      // Normalize and reject with structured ApiError
      return Promise.reject(normalizeError(error));
    }
  );

  return instance;
};

// Singleton API client instance
export const apiClient: AxiosInstance = createApiClient();

// ------------------------------------------------------------
// Typed API Method Helpers
// ------------------------------------------------------------

/**
 * Submit a lead capture form payload to the backend.
 * POST /leads
 */
export const submitLead = async (
  payload: LeadSubmissionPayload
): Promise<ApiResponse<LeadSubmissionResponse>> => {
  const response = await apiClient.post<ApiResponse<LeadSubmissionResponse>>(
    '/leads',
    payload
  );
  return response.data;
};

/**
 * Type guard: checks if a caught error is our structured ApiError.
 */
export const isApiError = (error: unknown): error is ApiError =>
  typeof error === 'object' &&
  error !== null &&
  'status' in error &&
  'code' in error &&
  'message' in error;

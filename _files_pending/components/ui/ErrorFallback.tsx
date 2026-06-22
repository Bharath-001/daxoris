'use client';

// ============================================================
// UI Shared — ErrorFallback
// Clean, non-disruptive 500-error fallback UI with retry mechanism
// ============================================================

import React from 'react';
import Button from '@mui/material/Button';

interface ErrorFallbackProps {
  /** Error object or message (from API or rendering) */
  error?: { message?: string } | null;
  /** Callback triggered when user clicks "Try Again" */
  onRetry?: () => void;
  /** Optional title override */
  title?: string;
  /** Optional compact display mode */
  compact?: boolean;
}

/**
 * ErrorFallback — Client Component
 * Displays a clean, accessible error state for API disconnects (500 errors),
 * server crashes, or component rendering failures.
 * Includes a retry mechanism that calls the provided onRetry callback.
 */
export default function ErrorFallback({
  error,
  onRetry,
  title = 'Unable to Load Content',
  compact = false,
}: ErrorFallbackProps): React.JSX.Element {
  return (
    <div
      className={`
        flex flex-col items-center justify-center text-center
        border border-red-500/10 rounded-xl bg-red-500/5
        ${compact ? 'p-6 gap-3' : 'p-12 gap-6'}
      `}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      {/* Error Icon */}
      <div
        className={`
          flex items-center justify-center rounded-full bg-red-500/10
          ${compact ? 'w-10 h-10' : 'w-16 h-16'}
        `}
        aria-hidden="true"
      >
        <svg
          className={compact ? 'w-5 h-5' : 'w-8 h-8'}
          fill="none"
          viewBox="0 0 24 24"
          stroke="#EF4444"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      </div>

      {/* Title */}
      <div>
        <h3
          className={`font-semibold text-[#F9FAFB] ${compact ? 'text-sm' : 'text-lg'}`}
        >
          {title}
        </h3>

        {/* Error detail — only show if not sensitive */}
        {error?.message && (
          <p className={`text-[#9CA3AF] mt-1 ${compact ? 'text-xs' : 'text-sm'}`}>
            {error.message.includes('500') || error.message.includes('Internal')
              ? 'Our servers encountered an unexpected issue. This is temporary.'
              : error.message}
          </p>
        )}

        {!error?.message && (
          <p className={`text-[#9CA3AF] mt-1 ${compact ? 'text-xs' : 'text-sm'}`}>
            A server error occurred. Our team has been notified. Please try again in a moment.
          </p>
        )}
      </div>

      {/* Retry Button */}
      {onRetry && (
        <Button
          variant="outlined"
          onClick={onRetry}
          size={compact ? 'small' : 'medium'}
          id="error-retry-btn"
          aria-label="Retry loading content"
          sx={{
            borderColor: 'rgba(239,68,68,0.3)',
            color: '#EF4444',
            '&:hover': {
              borderColor: '#EF4444',
              background: 'rgba(239,68,68,0.08)',
            },
          }}
          startIcon={
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          }
        >
          Try Again
        </Button>
      )}

      {/* Fallback contact */}
      {!compact && (
        <p className="text-xs text-[#6B7280]">
          If this issue persists, call us directly:{' '}
          <a
            href="tel:+18885072824"
            className="text-[#10B981] hover:underline"
          >
            +1-888-507-2824
          </a>
        </p>
      )}
    </div>
  );
}

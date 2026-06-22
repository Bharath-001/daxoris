// ============================================================
// Aetheris Technical Architecture — Validation Utilities
// Strict regex validators for:
//   • Business email (blocks 50+ free/disposable providers)
//   • International phone numbers (E.164 compatible)
//   • Form step completeness checks
// ============================================================

import type { FormStep1Data, FormStep2Data } from '@/types';

// ------------------------------------------------------------
// FREE / DISPOSABLE EMAIL PROVIDER BLOCKLIST
// Comprehensive list of consumer and disposable mail providers
// ------------------------------------------------------------
const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com', 'googlemail.com',
  'yahoo.com', 'yahoo.co.uk', 'yahoo.ca', 'yahoo.com.au', 'yahoo.fr',
  'hotmail.com', 'hotmail.co.uk', 'hotmail.fr',
  'outlook.com', 'outlook.co.uk',
  'live.com', 'live.co.uk',
  'msn.com',
  'icloud.com', 'me.com', 'mac.com',
  'aol.com',
  'protonmail.com', 'proton.me',
  'mail.com', 'email.com', 'inbox.com',
  'yandex.com', 'yandex.ru',
  'zoho.com', // Zoho personal (not Zoho for business)
  'gmx.com', 'gmx.de', 'gmx.net',
  'web.de',
  'qq.com', '163.com', '126.com',
  'rediffmail.com',
  'tutanota.com', 'tuta.io',
  'fastmail.com',
  'hushmail.com',
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.net',
  'tempmail.com', 'temp-mail.org',
  'throwam.com', 'trashmail.com',
  'maildrop.cc', 'sharklasers.com',
  'dispostable.com', 'yopmail.com',
]);

// ------------------------------------------------------------
// BUSINESS EMAIL REGEX
// Standard RFC 5322 local-part + TLD validation
// ------------------------------------------------------------
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

/**
 * Validates that the supplied string is a properly formatted business email
 * address (not a free/disposable provider).
 *
 * @returns Error message string, or null if valid
 */
export const validateBusinessEmail = (email: string): string | null => {
  const trimmed = email.trim().toLowerCase();

  if (!trimmed) {
    return 'Business email is required.';
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address format (e.g., name@company.com).';
  }

  const domain = trimmed.split('@')[1];

  if (!domain) {
    return 'Invalid email format — missing domain.';
  }

  if (FREE_EMAIL_DOMAINS.has(domain)) {
    return 'Please use your business email address. Free email providers (Gmail, Yahoo, Outlook, etc.) are not accepted.';
  }

  return null; // Valid
};

// ------------------------------------------------------------
// INTERNATIONAL PHONE NUMBER REGEX
// E.164 compatible: supports +1-888-507-2824, +44 20 1234 5678,
// (555) 123-4567, and similar international formats.
// ------------------------------------------------------------
const PHONE_REGEX =
  /^\+?(?:[\d\s\-().]{7,20})$/;

/**
 * Validates an international business phone number.
 * Accepts E.164, NANP, and most international formats.
 *
 * @returns Error message string, or null if valid
 */
export const validateBusinessPhone = (phone: string): string | null => {
  const trimmed = phone.trim();

  if (!trimmed) {
    return 'Business phone number is required.';
  }

  // Strip all formatting characters to count raw digits
  const digitsOnly = trimmed.replace(/[\s\-().+]/g, '');

  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return 'Phone number must be between 7 and 15 digits (international format supported).';
  }

  if (!PHONE_REGEX.test(trimmed)) {
    return 'Please enter a valid phone number (e.g., +1-888-507-2824 or (555) 123-4567).';
  }

  return null; // Valid
};

// ------------------------------------------------------------
// FORM STEP VALIDATORS
// ------------------------------------------------------------

/**
 * Validates Step 1 (Technical Profiling) completeness.
 * Both challenges (at least 1) and serverCount are required.
 */
export interface Step1ValidationResult {
  isValid: boolean;
  challengesError: string | null;
  serverCountError: string | null;
}

export const validateStep1 = (data: FormStep1Data): Step1ValidationResult => {
  const challengesError =
    data.challenges.length === 0
      ? 'Please select at least one operational challenge.'
      : null;

  const serverCountError =
    !data.serverCount
      ? 'Please select your server count range.'
      : null;

  return {
    isValid: challengesError === null && serverCountError === null,
    challengesError,
    serverCountError,
  };
};

/**
 * Validates Step 2 (Contact Attribution) fields.
 */
export interface Step2ValidationResult {
  isValid: boolean;
  emailError: string | null;
  phoneError: string | null;
}

export const validateStep2 = (data: FormStep2Data): Step2ValidationResult => {
  const emailError = validateBusinessEmail(data.businessEmail);
  const phoneError = validateBusinessPhone(data.businessPhone);

  return {
    isValid: emailError === null && phoneError === null,
    emailError,
    phoneError,
  };
};

// Generic validation rules. The error texts live in the pages that show them.

export const LOGO_MAX_BYTES = 2 * 1024 * 1024;

export const isBlank = (value: string) => value.trim().length === 0;

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isPasswordValid = (value: string) =>
  value.length >= 8 && /[A-Za-z]/.test(value) && /[0-9]/.test(value);

export const isMobileValid = (value: string) => /^\d{9}$/.test(value);

export const isPostalCode = (value: string) => /^\d{5}$/.test(value);

// Keeps digits only and never more than `max` of them.
export const digitsOnly = (value: string, max: number) => value.replace(/\D/g, '').slice(0, max);

// Unknown size (null) is accepted: the platform did not report it.
export const isFileSizeOk = (bytes: number | null) => bytes === null || bytes <= LOGO_MAX_BYTES;

export const isJpgOrPng = (mimeType: string | null, fileName: string) => {
  if (mimeType) return mimeType === 'image/jpeg' || mimeType === 'image/png';
  return /\.(jpe?g|png)$/i.test(fileName);
};

// Story 02: emails are compared ignoring upper and lower case and surrounding spaces.
export const isSameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

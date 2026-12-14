import type { FieldErrors, OnboardingDraft } from '../types/onboarding';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePassword(draft: OnboardingDraft): FieldErrors {
  const errors: FieldErrors = {};
  if (draft.password.length < 8 || !/[A-Za-z]/.test(draft.password) || !/\d/.test(draft.password)) {
    errors.password = 'Use at least 8 characters, with a letter and a number.';
  }
  if (draft.password !== draft.repeatPassword) {
    errors.repeatPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateProfile(draft: OnboardingDraft): FieldErrors {
  const errors: FieldErrors = {};
  if (!draft.firstName.trim()) errors.firstName = 'Enter your first name.';
  if (!draft.lastName.trim()) errors.lastName = 'Enter your last name.';
  if (draft.mobilePhone.length > 0 && !/^\d{9}$/.test(draft.mobilePhone)) {
    errors.mobilePhone = 'Enter a 9-digit mobile phone number.';
  }
  return errors;
}

export function validateClub(draft: OnboardingDraft): FieldErrors {
  const errors: FieldErrors = {};
  if (!draft.clubName.trim()) errors.clubName = 'This field is required.';
  if (!draft.city.trim()) errors.city = 'This field is required.';
  if (!draft.address.trim()) errors.address = 'This field is required.';
  if (!/^\d{5}$/.test(draft.postalCode)) errors.postalCode = 'Enter a 5-digit postal code.';
  if (!emailPattern.test(draft.contactEmail.trim())) errors.contactEmail = 'Enter a valid email address.';
  return errors;
}

export function validateLogo(file: { mimeType: string | null; name: string; fileSize: number | null } | null): string[] {
  if (!file) return [];
  const extension = file.name.split('.').pop()?.toLowerCase();
  const supported = file.mimeType
    ? file.mimeType === 'image/jpeg' || file.mimeType === 'image/png'
    : extension === 'jpg' || extension === 'jpeg' || extension === 'png';
  const errors: string[] = [];
  if (file.fileSize !== null && file.fileSize >= 2 * 1024 * 1024) errors.push('The logo must be smaller than 2 MB.');
  if (!supported) errors.push('The logo must be a JPG or PNG image.');
  return errors;
}

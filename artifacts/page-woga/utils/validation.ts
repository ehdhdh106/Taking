/**
 * Validation helpers for the auth flow.
 * Kept intentionally simple and dependency-free so they are easy to swap
 * out for real backend validation later.
 */

export function normalizePhone(raw: string): string {
  return raw.replace(/[^\d+]/g, "");
}

export function validatePhone(raw: string): string | null {
  const value = normalizePhone(raw);
  if (!value) return "Phone number is required.";
  const digits = value.replace(/\+/g, "");
  if (digits.length < 8 || digits.length > 15) {
    return "Enter a valid phone number.";
  }
  if (!/^\+?\d+$/.test(value)) {
    return "Phone number can only contain digits.";
  }
  return null;
}

export function validatePassword(value: string): string | null {
  if (!value) return "Password is required.";
  if (value.length < 6) return "Password must be at least 6 characters.";
  return null;
}

export function validateConfirmPassword(
  password: string,
  confirm: string,
): string | null {
  if (!confirm) return "Please confirm your password.";
  if (password !== confirm) return "Passwords do not match.";
  return null;
}

export function validateName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Name is required.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  if (trimmed.length > 60) return "Name is too long.";
  if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
    return "Name can only contain letters.";
  }
  return null;
}

export function validateAge(value: string): string | null {
  if (!value) return "Age is required.";
  const age = Number(value);
  if (!Number.isInteger(age)) return "Enter a valid age.";
  if (age < 10 || age > 100) return "Age must be between 10 and 100.";
  return null;
}

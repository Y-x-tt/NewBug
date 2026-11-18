/* ============================================================
   Validation helpers — return error *codes*, not strings.
   The form translates codes via `request.form.validation.*`.
   ============================================================ */

export type ValidationCode =
  | "required"
  | "tooShort"
  | "tooLong"
  | "invalid"
  | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateName(value: string): ValidationCode {
  const v = value.trim();
  if (!v) return "required";
  if (v.length < 2) return "tooShort";
  if (v.length > 80) return "tooLong";
  return null;
}

export function validateEmail(value: string): ValidationCode {
  const v = value.trim();
  if (!v) return "required";
  if (!EMAIL_RE.test(v)) return "invalid";
  return null;
}

export function validateWhatsApp(value: string): ValidationCode {
  const v = value.trim();
  if (!v) return "required";
  const digits = v.replace(/[^\d]/g, "");
  if (digits.length < 8 || digits.length > 15) return "invalid";
  return null;
}

export function validateCountry(value: string): ValidationCode {
  return value ? null : "required";
}

export function validateProjectType(value: string): ValidationCode {
  return value ? null : "required";
}

export function validateDescription(value: string): ValidationCode {
  const v = value.trim();
  if (!v) return "required";
  if (v.length < 20) return "tooShort";
  if (v.length > 2000) return "tooLong";
  return null;
}

export function validateRequiredFeatures(value: string): ValidationCode {
  const v = value.trim();
  if (v.length > 1000) return "tooLong";
  return null;
}

export function validateAdditionalNotes(value: string): ValidationCode {
  const v = value.trim();
  if (v.length > 1000) return "tooLong";
  return null;
}

/**
 * Sanitizes user input before it's included in a message body.
 * Removes control characters that could break message formatting.
 * Does NOT strip normal punctuation, newlines, or Arabic/Unicode text.
 */
export function sanitizeMessageInput(input: string): string {
  return input
    // Strip null + most control chars, but keep \n and \t
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}
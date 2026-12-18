/**
 * Validates and normalizes mobile phone numbers (Indian 10-digit / +91 or international E.164).
 */
export function validateAndNormalizeMobile(raw: string):
  | { valid: true; normalized: string }
  | { valid: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, error: "Please enter your mobile number." };
  }

  const stripped = trimmed.replace(/[\s()-]/g, "");

  // Indian 10-digit mobile starting with 6-9
  if (/^[6-9]\d{9}$/.test(stripped)) {
    return { valid: true, normalized: `+91${stripped}` };
  }

  // Indian mobile with 91 or +91 or 0 prefix
  const indianWithPrefix = stripped.match(/^(?:\+91|91|0)([6-9]\d{9})$/);
  if (indianWithPrefix) {
    return { valid: true, normalized: `+91${indianWithPrefix[1]}` };
  }

  // Reject obviously fake repeated digits like 0000000000
  if (/^(\+?\d)\1{7,}$/.test(stripped)) {
    return { valid: false, error: "Please enter a valid active mobile number." };
  }

  // General international E.164 (8 to 15 digits)
  if (/^\+[1-9]\d{7,14}$/.test(stripped)) {
    return { valid: true, normalized: stripped };
  }

  return {
    valid: false,
    error: "Please enter a valid 10-digit mobile number (e.g. 9876543210 or +919876543210).",
  };
}

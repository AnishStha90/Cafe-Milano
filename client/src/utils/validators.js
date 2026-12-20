// Client-side validation mirrors the API rules for instant feedback. The server remains the source of truth.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{6,30}$/;

export const rules = {
  required: (label) => (v) => (String(v ?? '').trim() ? null : `${label} is required`),
  email: () => (v) => (!String(v ?? '').trim() ? 'Email is required' : EMAIL.test(String(v).trim()) ? null : 'Please enter a valid email address'),
  phone: () => (v) => (!String(v ?? '').trim() || PHONE.test(String(v).trim()) ? null : 'Please enter a valid phone number'),
  minLength: (label, n) => (v) => (String(v ?? '').trim().length >= n ? null : `${label} must be at least ${n} characters`),
  maxLength: (label, n) => (v) => (String(v ?? '').trim().length <= n ? null : `${label} must be at most ${n} characters`),
};

export function validate(values, schema) {
  const errors = {};
  for (const [field, checks] of Object.entries(schema)) {
    for (const check of checks) {
      const message = check(values[field]);
      if (message) {
        errors[field] = message;
        break;
      }
    }
  }
  return errors;
}

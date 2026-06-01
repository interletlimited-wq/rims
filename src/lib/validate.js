// Shared validation helpers for signup and the application wizard.

export const rules = {
  required: (v) => (v && String(v).trim().length > 0 ? null : "This field is required."),
  minLen: (n) => (v) => (String(v || "").trim().length >= n ? null : `Must be at least ${n} characters.`),
  email: (v) => {
    if (!v || !String(v).trim()) return "Email is required.";
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(v).trim()) ? null : "Enter a valid email address.";
  },
  // Strong password: min 8, at least one letter, one number, one symbol
  strongPassword: (v) => {
    const s = String(v || "");
    if (s.length < 8) return "Password must be at least 8 characters.";
    if (!/[A-Za-z]/.test(s)) return "Include at least one letter.";
    if (!/[0-9]/.test(s)) return "Include at least one number.";
    if (!/[^A-Za-z0-9]/.test(s)) return "Include at least one symbol (e.g. ! @ # $).";
    return null;
  },
  minArray: (n) => (v) => (Array.isArray(v) && v.length >= n ? null : `Select at least ${n}.`),
};

// Run a field's list of rule fns; return first error or null.
export function runRules(value, fns = []) {
  for (const fn of fns) {
    const err = fn(value);
    if (err) return err;
  }
  return null;
}

// Validate an object of { field: [rules] } against values; returns { field: error } (only errors).
export function validateFields(values, schema) {
  const errors = {};
  for (const [field, fns] of Object.entries(schema)) {
    const err = runRules(values[field], fns);
    if (err) errors[field] = err;
  }
  return errors;
}

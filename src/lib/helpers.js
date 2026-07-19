// Small helpers used across the demo.

export const uid = (prefix = "id") =>
  `${prefix}_${Math.random().toString(36).slice(2, 9)}`;

// Shared data formatting (UI/UX standard section 20). One format per type, everywhere.
const asDate = (d) => (typeof d === "string" ? new Date(d) : d);
const isValid = (dt) => dt instanceof Date && !isNaN(dt);

// Standard date: "17 Jul 2026"
export const fmtDate = (d) => {
  if (!d) return "-";
  const dt = asDate(d);
  if (!isValid(dt)) return "-";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(dt);
};

// 24-hour time: "14:30"
export const fmtTime = (d) => {
  if (!d) return "-";
  const dt = asDate(d);
  if (!isValid(dt)) return "-";
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }).format(dt);
};

// Date with time: "17 Jul 2026, 14:30"
export const fmtDateTime = (d) => {
  if (!d) return "-";
  const dt = asDate(d);
  if (!isValid(dt)) return "-";
  return `${fmtDate(dt)}, ${fmtTime(dt)}`;
};

// Integer with thousands separators: "1,250"
export const fmtNum = (n) => (n === null || n === undefined || n === "" || isNaN(n) ? "-" : new Intl.NumberFormat("en-GB").format(n));

export const titleCase = (s = "") =>
  s.replace(/[_-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// Legacy chip-tone helper (no bright blue). Prefer <Status value=…/> for real statuses.
export const statusTone = (status) => {
  const map = {
    approved: "success",
    active: "success",
    endorsed: "success",
    pending: "attention",
    under_review: "attention",
    onboarding: "attention",
    draft: "neutral",
    rejected: "negative",
    returned: "negative",
    suspended: "negative",
  };
  return map[status] || "neutral";
};

export const ROLES = [
  { id: "government", label: "Government / STI", path: "/government" },
  { id: "university", label: "University Admin", path: "/university" },
  { id: "tvet", label: "TVET Institute", path: "/tvet" },
  { id: "innovator", label: "Innovator", path: "/innovator" },
  { id: "public", label: "Public (Career Guidance)", path: "/career-guidance" },
];

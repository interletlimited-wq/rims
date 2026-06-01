// Small helpers used across the demo.

export const uid = (prefix = "id") =>
  `${prefix}_${Math.random().toString(36).slice(2, 9)}`;

export const fmtDate = (d) => {
  if (!d) return "-";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

export const titleCase = (s = "") =>
  s.replace(/[_-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// Status badge colour mapping
export const statusTone = (status) => {
  const map = {
    approved: "green",
    active: "green",
    endorsed: "green",
    pending: "amber",
    under_review: "amber",
    draft: "slate",
    rejected: "red",
    returned: "red",
    onboarding: "blue",
    suspended: "slate",
  };
  return map[status] || "slate";
};

export const ROLES = [
  { id: "government", label: "Government / STI", path: "/government" },
  { id: "university", label: "University Admin", path: "/university" },
  { id: "innovator", label: "Innovator", path: "/innovator" },
  { id: "public", label: "Public (Career Guidance)", path: "/career-guidance" },
];

// Single source of truth for status → treatment mapping (UI/UX standard 11.4.1).
// Demo treatment: dot + text, no background/border (refinement 2.4).

import { titleCase } from "./helpers";

// Dot / text colours per refinement 2.4
export const TREATMENTS = {
  success:       { dot: "#26BB68", text: "#15803D" },
  attention:     { dot: "#FF9F43", text: "#B45309" },
  negative:      { dot: "#E64449", text: "#B42318" },
  informational: { dot: "#1F3864", text: "#1F3864" },
  neutral:       { dot: "#94A3B8", text: "#475569" },
};

// Registry: normalized status key → treatment. Colour follows MEANING, not the word.
const REGISTRY = {
  // Success
  active: "success", operational: "success", verified: "success", approved: "success",
  available: "success", accredited: "success", certified: "success", completed: "success",
  published: "success", open: "success", ongoing: "success", connected: "success", consented: "success",
  funded: "success", live: "success", registered: "success",
  // Attention (waiting on someone / in progress)
  pending: "attention", under_review: "attention", "under review": "attention",
  onboarding: "attention", invited: "attention", unverified: "attention",
  amend: "attention", awaiting: "attention", "in progress": "attention", dormant: "attention",
  "due soon": "attention", judging: "attention", "closing soon": "attention",
  committee_review: "attention", chair_review: "attention", manager_decision: "attention",
  // Negative (failed / stopped)
  rejected: "negative", suspended: "negative", failed: "negative", revoked: "negative",
  cancelled: "negative", locked: "negative", deactivated: "negative", overdue: "negative",
  expired: "negative", declined: "negative", "non-compliant": "negative",
  // Informational (recorded / routed / not yet acted on)
  submitted: "informational", scheduled: "informational", queued: "informational",
  assigned: "informational", transferred: "informational", "in-use": "informational",
  booked: "informational", allocated: "informational", distributed: "informational",
  receiver: "informational", upcoming: "informational", matched: "informational",
  // Neutral (settled / not started)
  draft: "neutral", archived: "neutral", inactive: "neutral", "not started": "neutral",
  withdrawn: "neutral", retired: "neutral", closed: "neutral", lapsed: "neutral",
};

// Human labels where the raw key is not presentation-ready
const LABELS = {
  receiver: "Awaiting Intake",
  committee_review: "With Committee",
  chair_review: "With Chair",
  manager_decision: "Awaiting Approval",
  amend: "Returned for Amendment",
  under_review: "Under Review",
  "in-use": "In Use",
};

const norm = (s) => String(s ?? "").trim().toLowerCase();

// Returns the treatment key (success|attention|negative|informational|neutral) or null if unmapped.
export const statusTreatmentKey = (status) => REGISTRY[norm(status)] || null;

// Returns { dot, text }. Unmapped statuses fall back to neutral (and are reported at build/verify time).
export const statusTreatment = (status) => {
  const key = statusTreatmentKey(status);
  return key ? TREATMENTS[key] : TREATMENTS.neutral;
};

// Presentation label for a status value.
export const statusLabel = (status) => LABELS[norm(status)] || titleCase(status);

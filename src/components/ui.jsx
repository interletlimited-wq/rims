import { X } from "lucide-react";
import { statusTreatment, statusLabel, TREATMENTS } from "../lib/status";

// Non-status chips (types, counts, disciplines). Tinted, 2px radius - never a bright blue (11.4).
const toneClasses = {
  success: "bg-success-bg text-success-text",
  green: "bg-success-bg text-success-text",
  attention: "bg-attention-bg text-attention-text",
  amber: "bg-attention-bg text-attention-text",
  negative: "bg-danger-bg text-danger-text",
  red: "bg-danger-bg text-danger-text",
  info: "bg-navy-50 text-navy",
  navy: "bg-navy-50 text-navy",
  blue: "bg-navy-50 text-navy",
  slate: "bg-slate-100 text-[#475569]",
  neutral: "bg-slate-100 text-[#475569]",
};

export function Badge({ tone = "slate", children }) {
  return (
    <span className={`inline-flex items-center rounded-[2px] px-2.5 py-0.5 text-xs font-semibold ${toneClasses[tone] || toneClasses.slate}`}>
      {children}
    </span>
  );
}

// Status: dot + text, no background/border (refinement 2.4). Pass a raw status `value`
// (mapped via the registry) or an explicit `treatment` key.
export function Status({ value, treatment, label }) {
  const t = treatment ? (TREATMENTS[treatment] || TREATMENTS.neutral) : statusTreatment(value);
  const text = label ?? statusLabel(value);
  return (
    <span className="inline-flex items-center whitespace-nowrap font-semibold" style={{ gap: "8px", fontSize: "13px", color: t.text }}>
      <span style={{ width: 6, height: 6, borderRadius: 9999, background: t.dot, flexShrink: 0 }} aria-hidden="true" />
      {text}
    </span>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-navy leading-tight">{title}</h1>
        {subtitle && <p className="text-sm text-secondary mt-1 max-w-2xl">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, tone = "navy" }) {
  return (
    <div className="card p-4 flex items-center gap-3">
      {Icon && (
        <div className={`h-10 w-10 rounded-[2px] grid place-items-center ${tone === "accent" ? "bg-accent-50 text-accent" : "bg-navy-50 text-navy"}`}>
          <Icon size={20} strokeWidth={1.75} />
        </div>
      )}
      <div>
        <div className="text-2xl font-bold text-ink leading-none">{value}</div>
        <div className="text-xs text-secondary mt-1">{label}</div>
      </div>
    </div>
  );
}

// Empty state anatomy (22.1): 40px muted icon, 15px/600 headline, 13px/400 line, optional action.
export function EmptyState({ icon: Icon, title, hint, action }) {
  return (
    <div className="card text-center" style={{ paddingTop: 48, paddingBottom: 48, paddingLeft: 24, paddingRight: 24 }}>
      {Icon && (
        <div className="flex justify-center mb-3">
          <Icon size={40} strokeWidth={1.75} className="text-muted" />
        </div>
      )}
      <p className="text-ink" style={{ fontSize: 15, fontWeight: 600 }}>{title}</p>
      {hint && <p className="text-secondary mt-1" style={{ fontSize: 13 }}>{hint}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

export function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="card relative w-full max-w-lg p-5 z-10 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-navy">{title}</h3>
          <button className="btn-ghost btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div>{children}</div>
        {footer && <div className="mt-5 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

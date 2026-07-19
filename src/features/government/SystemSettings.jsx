import { useState } from "react";
import { useStore } from "../../store/store";
import { PageHeader } from "../../components/ui";
import { Settings, GitBranch, Tags, ShieldCheck, Plug, Palette, Plus, X } from "lucide-react";

/* Small controls local to Settings */
function Toggle({ checked, onChange, label, hint }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <div>
        <div className="text-sm font-medium text-ink">{label}</div>
        {hint && <div className="text-xs text-muted mt-0.5">{hint}</div>}
      </div>
      <button role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${checked ? "bg-navy" : "bg-slate-300"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}
function Field({ label, children }) {
  return <div><label className="label">{label}</label>{children}</div>;
}
function SectionCard({ icon: Icon, title, desc, children }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-1">
        <span className="h-8 w-8 rounded-[2px] bg-navy-50 text-navy grid place-items-center"><Icon size={16} /></span>
        <h2 className="font-bold text-navy">{title}</h2>
      </div>
      {desc && <p className="text-xs text-secondary mb-4">{desc}</p>}
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export default function SystemSettings() {
  const { state, dispatch } = useStore();
  const s = state.settings;
  const set = (section, patch) => dispatch({ type: "UPDATE_SETTINGS", section, patch });
  const [newCat, setNewCat] = useState("");

  const addCategory = () => {
    const v = newCat.trim();
    if (!v || s.categories.research.includes(v)) return;
    set("categories", { research: [...s.categories.research, v] });
    setNewCat("");
  };
  const removeCategory = (c) => set("categories", { research: s.categories.research.filter((x) => x !== c) });

  return (
    <div>
      <PageHeader title="System Settings" subtitle="Configure platform-wide behaviour: workflow rules, research categories, security, integrations and branding." />

      <div className="grid lg:grid-cols-2 gap-6">
        <SectionCard icon={Settings} title="Platform" desc="Identity and access defaults for the whole platform.">
          <Field label="Platform name"><input className="input" value={s.platform.name} onChange={(e) => set("platform", { name: e.target.value })} /></Field>
          <Field label="Tagline"><input className="input" value={s.platform.tagline} onChange={(e) => set("platform", { tagline: e.target.value })} /></Field>
          <Field label="Support email"><input className="input" value={s.platform.supportEmail} onChange={(e) => set("platform", { supportEmail: e.target.value })} /></Field>
          <Field label="Default region">
            <select className="input" value={s.platform.defaultRegion} onChange={(e) => set("platform", { defaultRegion: e.target.value })}>
              {["Central", "Western", "Eastern", "Northern"].map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <div className="border-t border-slate-100 pt-2">
            <Toggle label="Public registration" hint="Allow innovators to self-register from the public site." checked={s.platform.publicRegistration} onChange={(v) => set("platform", { publicRegistration: v })} />
            <Toggle label="Maintenance mode" hint="Show a maintenance notice and block non-admin logins." checked={s.platform.maintenanceMode} onChange={(v) => set("platform", { maintenanceMode: v })} />
          </div>
        </SectionCard>

        <SectionCard icon={GitBranch} title="Workflow" desc="Rules for the hub admission and review workflow.">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Committee size"><input type="number" min="1" className="input" value={s.workflow.committeeSize} onChange={(e) => set("workflow", { committeeSize: Number(e.target.value) })} /></Field>
            <Field label="Quorum to advance"><input type="number" min="1" className="input" value={s.workflow.committeeQuorum} onChange={(e) => set("workflow", { committeeQuorum: Number(e.target.value) })} /></Field>
          </div>
          <Field label="Reporting frequency">
            <select className="input" value={s.workflow.reportingFrequency} onChange={(e) => set("workflow", { reportingFrequency: e.target.value })}>
              {["Monthly", "Quarterly", "Bi-annual", "Annual"].map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <div className="border-t border-slate-100 pt-2">
            <Toggle label="Require committee minutes" hint="Minutes must be attached before a chair can consolidate." checked={s.workflow.requireMinutes} onChange={(v) => set("workflow", { requireMinutes: v })} />
            <Toggle label="Auto-approve innovators" hint="Skip committee review and approve on submission (not recommended)." checked={s.workflow.autoApproveInnovators} onChange={(v) => set("workflow", { autoApproveInnovators: v })} />
          </div>
        </SectionCard>

        <SectionCard icon={Tags} title="Research categories" desc="Categories used across the research & innovation module.">
          <div className="flex flex-wrap gap-2">
            {s.categories.research.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 text-xs font-semibold bg-navy-50 text-navy rounded-[2px] pl-2.5 pr-1.5 py-1">
                {c}<button onClick={() => removeCategory(c)} className="text-muted hover:text-danger" aria-label={`Remove ${c}`}><X size={12} /></button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 pt-1">
            <input className="input" value={newCat} onChange={(e) => setNewCat(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addCategory()} placeholder="Add a category..." />
            <button className="btn-outline btn-icon" onClick={addCategory} aria-label="Add category"><Plus size={16} /></button>
          </div>
          <div className="border-t border-slate-100 pt-3">
            <div className="text-xs font-semibold text-muted mb-2">Disciplines</div>
            <div className="flex flex-wrap gap-2">
              {s.categories.disciplines.map((d) => <span key={d} className="text-xs font-semibold bg-slate-100 text-[#475569] rounded-[2px] px-2.5 py-1">{d}</span>)}
            </div>
          </div>
        </SectionCard>

        <SectionCard icon={ShieldCheck} title="Security" desc="Password policy and session controls.">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Min password length"><input type="number" min="6" className="input" value={s.security.passwordMinLength} onChange={(e) => set("security", { passwordMinLength: Number(e.target.value) })} /></Field>
            <Field label="Session timeout (mins)"><input type="number" min="5" className="input" value={s.security.sessionTimeoutMins} onChange={(e) => set("security", { sessionTimeoutMins: Number(e.target.value) })} /></Field>
          </div>
          <div className="border-t border-slate-100 pt-2">
            <Toggle label="Require symbols in passwords" checked={s.security.requireSymbols} onChange={(v) => set("security", { requireSymbols: v })} />
            <Toggle label="Two-factor authentication" hint="Require a second factor for admin accounts." checked={s.security.twoFactor} onChange={(v) => set("security", { twoFactor: v })} />
          </div>
        </SectionCard>

        <SectionCard icon={Plug} title="Integrations" desc="Notifications and external data sharing.">
          <Toggle label="Email notifications" checked={s.integrations.emailNotifications} onChange={(v) => set("integrations", { emailNotifications: v })} />
          <Toggle label="SMS notifications" checked={s.integrations.smsNotifications} onChange={(v) => set("integrations", { smsNotifications: v })} />
          <Toggle label="Calendar sync" hint="Sync meetings to institutional calendars." checked={s.integrations.calendarSync} onChange={(v) => set("integrations", { calendarSync: v })} />
          <Toggle label="Open data sharing API" hint="Expose anonymised ecosystem statistics via a public API." checked={s.integrations.dataSharingApi} onChange={(v) => set("integrations", { dataSharingApi: v })} />
        </SectionCard>

        <SectionCard icon={Palette} title="Branding" desc="Primary and accent colours used across the product.">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-[2px] border border-hairline" style={{ background: s.branding.primary }} />
              <div><div className="text-xs font-semibold text-muted">Primary</div><div className="text-sm text-ink font-mono">{s.branding.primary}</div></div>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-[2px] border border-hairline" style={{ background: s.branding.accent }} />
              <div><div className="text-xs font-semibold text-muted">Accent</div><div className="text-sm text-ink font-mono">{s.branding.accent}</div></div>
            </div>
          </div>
          <p className="text-xs text-muted">Brand colours follow the RIMS UI/UX standard. Changing them is a governed action handled with the design team.</p>
        </SectionCard>
      </div>
    </div>
  );
}

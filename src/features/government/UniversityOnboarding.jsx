import { useState } from "react";
import { useStore } from "../../store/store";
import { PageHeader, Status, Modal, EmptyState } from "../../components/ui";
import { fmtDate, uid } from "../../lib/helpers";
import { Plus, Building2, Mail, CheckCircle2, Copy } from "lucide-react";

const REGIONS = ["Central", "Western", "Eastern", "Northern"];

export default function UniversityOnboarding() {
  const { state, dispatch } = useStore();
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState(null); // shows provisioned credentials
  const [form, setForm] = useState({ name: "", region: "Central", type: "Public", adminName: "", adminEmail: "" });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onboard = () => {
    if (!form.name || !form.adminEmail) return;
    const uniId = uid("uni");
    const tempPassword = "rims-" + Math.random().toString(36).slice(2, 8);
    // create university (onboarding status)
    dispatch({ type: "ADD", collection: "universities", id: true, item: {
      id: uniId, name: form.name, region: form.region, status: "onboarding", onboardedAt: new Date().toISOString(),
    }});
    // provision the University Admin account (seeded credentials for demo)
    dispatch({ type: "ADD", collection: "accounts", id: true, item: {
      id: uid("acct"), role: "university", name: form.adminName || `${form.name} Admin`,
      email: form.adminEmail, password: tempPassword, universityId: uniId, mustResetPassword: true,
    }});
    setCreated({ uni: form.name, email: form.adminEmail, password: tempPassword });
    setForm({ name: "", region: "Central", type: "Public", adminName: "", adminEmail: "" });
    setOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="University Onboarding"
        subtitle="MoICT / STI onboards universities into RIMS and provisions their University Admin account."
        actions={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Onboard University</button>}
      />

      {state.universities.length === 0 ? (
        <EmptyState icon={Building2} title="No universities onboarded yet" hint="Onboard the first institution to get started." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Onboard University</button>} />
      ) : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>University</th>
                <th style={{ textAlign: "left" }}>Region</th>
                <th style={{ textAlign: "left" }}>Admin account</th>
                <th style={{ textAlign: "left" }}>Onboarded</th>
                <th style={{ textAlign: "left" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {state.universities.map((u) => {
                const admin = state.accounts.find((a) => a.role === "university" && a.universityId === u.id);
                return (
                  <tr key={u.id}>
                    <td className="font-semibold text-ink">{u.name}</td>
                    <td className="text-secondary">{u.region}</td>
                    <td className="text-secondary">{admin ? admin.email : <span className="text-muted">-</span>}</td>
                    <td className="text-secondary">{fmtDate(u.onboardedAt)}</td>
                    <td><Status value={u.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Onboard modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Onboard a university"
        footer={<>
          <button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button className="btn-primary" onClick={onboard}><Building2 size={16} /> Onboard & Provision Admin</button>
        </>}>
        <div className="space-y-4">
          <div>
            <label className="label">University name</label>
            <input className="input" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Kyambogo University" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Region</label>
              <select className="input" value={form.region} onChange={(e) => set("region", e.target.value)}>
                {REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Type</label>
              <select className="input" value={form.type} onChange={(e) => set("type", e.target.value)}>
                <option>Public</option><option>Private</option>
              </select>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <div className="text-xs font-semibold text-slate-400 mb-3">University Admin account</div>
            <div className="space-y-3">
              <div>
                <label className="label">Admin name</label>
                <input className="input" value={form.adminName} onChange={(e) => set("adminName", e.target.value)} placeholder="e.g. Registrar's Office" />
              </div>
              <div>
                <label className="label">Admin email</label>
                <input className="input" value={form.adminEmail} onChange={(e) => set("adminEmail", e.target.value)} placeholder="admin@university.ac.ug" />
              </div>
              <p className="text-xs text-slate-400">A set-password email will be sent to this address. For the demo, temporary credentials are generated and shown to you.</p>
            </div>
          </div>
        </div>
      </Modal>

      {/* Credentials confirmation */}
      <Modal open={!!created} onClose={() => setCreated(null)} title="University onboarded"
        footer={<button className="btn-primary" onClick={() => setCreated(null)}>Done</button>}>
        {created && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-success-text">
              <CheckCircle2 size={20} /> <span className="font-semibold">{created.uni} is now onboarding.</span>
            </div>
            <div className="flex items-start gap-2 panel-info p-3 text-sm">
              <Mail size={18} className="shrink-0 mt-0.5" />
              A set-password email has been sent to <strong>{created.email}</strong>.
            </div>
            <div className="rounded-[2px] border border-hairline p-4">
              <div className="text-xs font-semibold text-secondary mb-2">Demo credentials (also on the login page)</div>
              <div className="font-mono text-sm text-ink">{created.email}</div>
              <div className="font-mono text-sm text-ink">{created.password}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

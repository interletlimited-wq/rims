import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../store/store";
import { PageHeader, Status, Modal, EmptyState } from "../../components/ui";
import { uid } from "../../lib/helpers";
import { Plus, Landmark, MapPin, ArrowRight } from "lucide-react";

const REGIONS = ["Central", "Western", "Eastern", "Northern"];

export default function HubRegistration() {
  const { state, dispatch } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", region: "Central", managerName: "", focusAreas: "", description: "" });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const register = () => {
    if (!form.name) return;
    dispatch({ type: "ADD", collection: "hubs", id: true, item: {
      id: uid("hub"), name: form.name, region: form.region, managerName: form.managerName,
      status: "onboarding", focusAreas: form.focusAreas.split(",").map((s) => s.trim()).filter(Boolean),
      description: form.description,
      standards: { dataSharing: "", ipPolicy: "", reportingFrequency: "", qualityBenchmark: "", participationCriteria: "" },
    }});
    setForm({ name: "", region: "Central", managerName: "", focusAreas: "", description: "" });
    setOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Regional Hubs"
        subtitle="Register and oversee the regional innovation hubs that connect universities, innovators, industry and local government."
        actions={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Register Hub</button>}
      />

      {state.hubs.length === 0 ? (
        <EmptyState icon={Landmark} title="No hubs registered yet" hint="Register the first regional innovation hub to begin." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Register Hub</button>} />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {state.hubs.map((h) => (
            <div key={h.id} className="card p-5 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-[2px] bg-navy-50 text-navy grid place-items-center"><Landmark size={20} /></div>
                  <div>
                    <div className="font-semibold text-ink">{h.name}</div>
                    <div className="text-xs text-secondary flex items-center gap-1 mt-0.5"><MapPin size={12} /> {h.region} region</div>
                  </div>
                </div>
                <Status value={h.status} />
              </div>
              {h.description && <p className="text-sm text-secondary mt-3">{h.description}</p>}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {h.focusAreas.map((f) => (
                  <span key={f} className="text-xs bg-slate-100 text-secondary rounded-[2px] px-2.5 py-0.5">{f}</span>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-muted">Manager: {h.managerName || "-"}</span>
                <Link to={`/government/hubs/${h.id}`} className="btn-neutral btn-sm text-xs">View Hub <ArrowRight size={14} /></Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Register a regional hub"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={register}><Landmark size={16} /> Register Hub</button></>}>
        <div className="space-y-4">
          <div><label className="label">Hub name</label><input className="input" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Central Regional Innovation Hub" /></div>
          <div><label className="label">Region</label><select className="input" value={form.region} onChange={(e) => set("region", e.target.value)}>{REGIONS.map((r) => <option key={r}>{r}</option>)}</select></div>
          <div><label className="label">Hub manager</label><input className="input" value={form.managerName} onChange={(e) => set("managerName", e.target.value)} placeholder="e.g. Dr. Jane Doe" /></div>
          <div><label className="label">Focus areas (comma-separated)</label><input className="input" value={form.focusAreas} onChange={(e) => set("focusAreas", e.target.value)} placeholder="Health Tech, Fintech, AgriTech" /></div>
          <div><label className="label">Description</label><textarea className="input" rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} /></div>
        </div>
      </Modal>
    </div>
  );
}

import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Status, Badge, Modal, EmptyState } from "../../components/ui";
import { Users, GraduationCap, Plus } from "lucide-react";

export default function Trainees() {
  const { state, dispatch } = useStore();
  const acct = selectors.currentAccount(state);
  const tvet = state.tvets.find((t) => t.id === acct?.tvetId) || state.tvets[0];
  const trainees = state.trainees.filter((t) => t.tvetId === tvet.id);
  const departments = state.tvetDepartments.filter((d) => d.tvetId === tvet.id);
  const deptName = (id) => departments.find((d) => d.id === id)?.name || "-";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", departmentId: departments[0]?.id || "", programme: "", level: "Certificate" });

  const cert = trainees.filter((t) => t.level === "Certificate").length;
  const dip = trainees.filter((t) => t.level === "Diploma").length;

  const add = () => {
    if (!form.name.trim() || !form.departmentId) return;
    dispatch({ type: "ADD", collection: "trainees", prefix: "tr", item: {
      tvetId: tvet.id, name: form.name.trim(), departmentId: form.departmentId,
      programme: form.programme.trim() || deptName(form.departmentId), level: form.level, year: "2025/2026", status: "active",
    } });
    setForm({ name: "", departmentId: departments[0]?.id || "", programme: "", level: "Certificate" });
    setOpen(false);
  };

  return (
    <div>
      <PageHeader title="Trainees" subtitle={`Trainees enrolled on certificate and diploma programmes at ${tvet.name}.`}
        actions={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Enrol Trainee</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Trainees" value={trainees.length} icon={Users} />
        <StatCard label="Certificate" value={cert} icon={GraduationCap} />
        <StatCard label="Diploma" value={dip} icon={GraduationCap} tone="accent" />
      </div>

      {trainees.length === 0 ? <EmptyState icon={Users} title="No trainees enrolled yet" hint="Enrol trainees onto your trade programmes." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Enrol Trainee</button>} /> : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Trainee</th>
                <th style={{ textAlign: "left" }}>Department</th>
                <th style={{ textAlign: "left" }}>Programme</th>
                <th style={{ textAlign: "left" }}>Level</th>
                <th style={{ textAlign: "left" }}>Year</th>
                <th style={{ textAlign: "left" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {trainees.map((t) => (
                <tr key={t.id}>
                  <td className="font-semibold text-ink">{t.name}</td>
                  <td className="text-secondary">{deptName(t.departmentId)}</td>
                  <td className="text-secondary">{t.programme}</td>
                  <td><Badge tone={t.level === "Diploma" ? "info" : "slate"}>{t.level}</Badge></td>
                  <td className="text-secondary">{t.year}</td>
                  <td><Status value={t.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Enrol trainee"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={add}>Enrol</button></>}>
        <div className="space-y-3">
          <div><label className="label">Full name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Jane Nakato" /></div>
          <div><label className="label">Department</label><select className="input" value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })}>{departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
          <div><label className="label">Programme</label><input className="input" value={form.programme} onChange={(e) => setForm({ ...form, programme: e.target.value })} placeholder="e.g. Electrical Installation" /></div>
          <div><label className="label">Level</label><select className="input" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}><option>Certificate</option><option>Diploma</option></select></div>
        </div>
      </Modal>
    </div>
  );
}

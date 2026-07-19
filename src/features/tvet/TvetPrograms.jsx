import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Badge, Modal, EmptyState } from "../../components/ui";
import { Wrench, Plus, BookOpen } from "lucide-react";

const CATEGORIES = ["Engineering", "Technology", "Vocational", "Business", "Agriculture"];

export default function TvetPrograms() {
  const { state, dispatch } = useStore();
  const acct = selectors.currentAccount(state);
  const tvet = state.tvets.find((t) => t.id === acct?.tvetId) || state.tvets[0];
  const departments = state.tvetDepartments.filter((d) => d.tvetId === tvet.id);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Engineering", instructor: "", trades: "" });

  const add = () => {
    if (!form.name.trim()) return;
    dispatch({ type: "ADD", collection: "tvetDepartments", prefix: "td", item: {
      tvetId: tvet.id, name: form.name.trim(), category: form.category, instructor: form.instructor.trim() || "Unassigned",
      trades: form.trades.split(",").map((t) => t.trim()).filter(Boolean),
    } });
    setForm({ name: "", category: "Engineering", instructor: "", trades: "" });
    setOpen(false);
  };

  const trades = departments.reduce((n, d) => n + (d.trades?.length || 0), 0);

  return (
    <div>
      <PageHeader title="Trade Departments" subtitle={`Trade departments and the trades each offers at ${tvet.name}.`}
        actions={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Add Department</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Departments" value={departments.length} icon={Wrench} />
        <StatCard label="Trades offered" value={trades} icon={BookOpen} />
        <StatCard label="Categories" value={new Set(departments.map((d) => d.category)).size} icon={BookOpen} tone="accent" />
      </div>

      {departments.length === 0 ? <EmptyState icon={Wrench} title="No departments yet" hint="Add your first trade department." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Add Department</button>} /> : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Department</th>
                <th style={{ textAlign: "left" }}>Category</th>
                <th style={{ textAlign: "left" }}>Lead instructor</th>
                <th style={{ textAlign: "left" }}>Trades</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d) => (
                <tr key={d.id}>
                  <td className="font-semibold text-ink">{d.name}</td>
                  <td><Badge tone="info">{d.category}</Badge></td>
                  <td className="text-secondary">{d.instructor}</td>
                  <td className="text-secondary">{d.trades.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Add trade department"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={add}>Add</button></>}>
        <div className="space-y-3">
          <div><label className="label">Department name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Plumbing & Water Technology" /></div>
          <div><label className="label">Category</label><select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">Lead instructor</label><input className="input" value={form.instructor} onChange={(e) => setForm({ ...form, instructor: e.target.value })} placeholder="e.g. Mr. Alex Wandera" /></div>
          <div><label className="label">Trades (comma-separated)</label><input className="input" value={form.trades} onChange={(e) => setForm({ ...form, trades: e.target.value })} placeholder="e.g. Pipe fitting, Water systems" /></div>
        </div>
      </Modal>
    </div>
  );
}

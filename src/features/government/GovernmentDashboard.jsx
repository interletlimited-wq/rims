import { useStore } from "../../store/store";
import { PageHeader, StatCard, Badge } from "../../components/ui";
import { statusTone, titleCase } from "../../lib/helpers";
import { Landmark, Building2, Lightbulb, ClipboardCheck } from "lucide-react";

export default function GovernmentDashboard() {
  const { state } = useStore();
  const pending = state.innovators.filter((i) => i.status === "pending").length;

  return (
    <div>
      <PageHeader
        title="Government / STI Dashboard"
        subtitle="National coordination of the research & innovation ecosystem: regional hubs, innovator approvals and collaboration standards."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Regional Hubs" value={state.hubs.length} icon={Landmark} />
        <StatCard label="Universities" value={state.universities.length} icon={Building2} />
        <StatCard label="Innovators" value={state.innovators.length} icon={Lightbulb} />
        <StatCard label="Pending approvals" value={pending} icon={ClipboardCheck} tone="accent" />
      </div>

      <div className="card p-5">
        <h2 className="font-bold text-navy mb-3">Regional hubs at a glance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200">
                <th className="py-2 pr-4 font-semibold">Hub</th>
                <th className="py-2 pr-4 font-semibold">Region</th>
                <th className="py-2 pr-4 font-semibold">Manager</th>
                <th className="py-2 pr-4 font-semibold">Focus areas</th>
                <th className="py-2 pr-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {state.hubs.map((h) => (
                <tr key={h.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2.5 pr-4 font-medium text-slate-800">{h.name}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{h.region}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{h.managerName}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{h.focusAreas.join(", ")}</td>
                  <td className="py-2.5 pr-4"><Badge tone={statusTone(h.status)}>{titleCase(h.status)}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400 mt-4">
          Phase 1 will make hubs fully manageable (create, edit, configure standards, approvals queue). This dashboard reads live from the seeded demo data.
        </p>
      </div>
    </div>
  );
}

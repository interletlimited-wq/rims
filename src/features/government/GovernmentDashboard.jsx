import { useStore } from "../../store/store";
import { PageHeader, StatCard, Status } from "../../components/ui";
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
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Hub</th>
                <th style={{ textAlign: "left" }}>Region</th>
                <th style={{ textAlign: "left" }}>Manager</th>
                <th style={{ textAlign: "left" }}>Focus areas</th>
                <th style={{ textAlign: "left" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {state.hubs.map((h) => (
                <tr key={h.id}>
                  <td className="font-semibold text-ink">{h.name}</td>
                  <td className="text-secondary">{h.region}</td>
                  <td className="text-secondary">{h.managerName}</td>
                  <td className="text-secondary">{h.focusAreas.join(", ")}</td>
                  <td><Status value={h.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400 mt-4">
          Coordinating four regional hubs across Uganda. Figures read live from the platform data — register hubs, onboard universities, and configure collaboration standards from the sections in the left navigation.
        </p>
      </div>
    </div>
  );
}

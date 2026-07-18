import { useState } from "react";
import { useStore } from "../../store/store";
import { PageHeader, StatCard, Status, EmptyState } from "../../components/ui";
import { titleCase, fmtDate } from "../../lib/helpers";
import { Lightbulb, CheckCircle2, Clock, Search, Filter } from "lucide-react";

// National oversight of the innovator admission pipeline across every hub.
export default function InnovatorApprovals() {
  const { state } = useStore();
  const [hubFilter, setHubFilter] = useState("all");
  const [q, setQ] = useState("");

  const hubName = (id) => state.hubs.find((h) => h.id === id)?.name || "-";
  const stageOf = (i) => i.workflowStage || i.status; // workflow stage where present, else lifecycle status

  const all = state.innovators;
  const approved = all.filter((i) => i.status === "approved").length;
  const inPipeline = all.filter((i) => i.status === "pending").length;

  const rows = all
    .filter((i) => hubFilter === "all" || i.hubId === hubFilter)
    .filter((i) => !q || i.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

  const filtered = hubFilter !== "all" || q;

  return (
    <div>
      <PageHeader
        title="Innovator Approvals"
        subtitle="National view of the innovator admission pipeline across every regional hub. Admission decisions are made in each hub's four-console workflow; this is MoICT's oversight."
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Total innovators" value={all.length} icon={Lightbulb} />
        <StatCard label="Admitted" value={approved} icon={CheckCircle2} />
        <StatCard label="In pipeline" value={inPipeline} icon={Clock} tone="accent" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input pl-9" style={{ width: 280 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by innovator name…" />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <select className="input pl-9" style={{ width: 220 }} value={hubFilter} onChange={(e) => setHubFilter(e.target.value)}>
            <option value="all">All hubs</option>
            {state.hubs.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState icon={Search} title="No innovators match your filter" hint="Try a different hub or clear the search."
          action={<button className="btn-neutral" onClick={() => { setHubFilter("all"); setQ(""); }}>Clear Filters</button>} />
      ) : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Innovator</th>
                <th style={{ textAlign: "left" }}>Hub</th>
                <th style={{ textAlign: "left" }}>Field</th>
                <th style={{ textAlign: "left" }}>Stage</th>
                <th style={{ textAlign: "left" }}>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((i) => (
                <tr key={i.id}>
                  <td>
                    <div className="font-semibold text-ink">{i.name}</div>
                    <div className="text-xs text-muted">{titleCase(i.type)}</div>
                  </td>
                  <td className="text-secondary">{hubName(i.hubId)}</td>
                  <td className="text-secondary">{i.profile?.field || "-"}</td>
                  <td><Status value={stageOf(i)} /></td>
                  <td className="text-secondary">{i.application?.submittedAt ? fmtDate(i.application.submittedAt) : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

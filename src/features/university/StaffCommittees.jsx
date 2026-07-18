import { useStore } from "../../store/store";
import { PageHeader, StatCard, Badge, EmptyState } from "../../components/ui";
import { Users, FlaskConical } from "lucide-react";

export default function StaffCommittees() {
  const { state } = useStore();
  const uni = state.universities.find((u) => u.id === "uni_makerere") || state.universities[0];
  const staff = state.staff.filter((s) => s.universityId === uni.id);
  const committees = state.committees.filter((c) => c.universityId === uni.id);
  const nodeName = (id) => state.academicNodes.find((n) => n.id === id)?.name || "-";
  const staffName = (id) => state.staff.find((s) => s.id === id)?.name || "-";

  return (
    <div>
      <PageHeader
        title="Staff & Committees"
        subtitle={`Academic staff and research & innovation committees at ${uni.name}. Staff can hold several roles at once.`}
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Staff" value={staff.length} icon={Users} />
        <StatCard label="Committees" value={committees.length} icon={FlaskConical} tone="accent" />
        <StatCard label="Committee tiers" value={new Set(committees.map((c) => c.tier)).size} icon={FlaskConical} />
      </div>

      <h2 className="font-bold text-navy mb-3">Academic staff</h2>
      {staff.length === 0 ? <EmptyState icon={Users} title="No staff onboarded yet" hint="Onboarded lecturers and supervisors will appear here." /> : (
        <div className="card overflow-x-auto mb-8">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Staff member</th>
                <th style={{ textAlign: "left" }}>Unit</th>
                <th style={{ textAlign: "left" }}>Roles</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="font-semibold text-ink">{s.name}</div>
                    <div className="text-xs text-muted">{s.email}</div>
                  </td>
                  <td className="text-secondary">{nodeName(s.nodeId)}</td>
                  <td>
                    <div className="flex flex-wrap gap-1.5">
                      {(s.roles || []).map((r) => <Badge key={r} tone="info">{r}</Badge>)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="font-bold text-navy mb-3">Research & innovation committees</h2>
      {committees.length === 0 ? <EmptyState icon={FlaskConical} title="No committees formed yet" hint="Committees formed across the academic structure will appear here." /> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {committees.map((c) => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-ink leading-snug">{c.name}</h3>
                <Badge tone="navy">{c.tier}</Badge>
              </div>
              <div className="text-sm text-secondary mt-3">Chair: {staffName(c.chairStaffId)}</div>
              <div className="text-xs text-muted mt-1">{(c.members || []).length} members</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

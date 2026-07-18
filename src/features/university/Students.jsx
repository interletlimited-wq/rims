import { useStore } from "../../store/store";
import { PageHeader, StatCard, Status, EmptyState } from "../../components/ui";
import { titleCase } from "../../lib/helpers";
import { GraduationCap, Users } from "lucide-react";

export default function Students() {
  const { state } = useStore();
  const uni = state.universities.find((u) => u.id === "uni_makerere") || state.universities[0];
  const students = state.students.filter((s) => s.universityId === uni.id);
  const nodeName = (id) => state.academicNodes.find((n) => n.id === id)?.name || "-";
  const undergrad = students.filter((s) => s.level === "undergraduate").length;
  const graduate = students.filter((s) => s.level === "graduate").length;

  return (
    <div>
      <PageHeader
        title="Students"
        subtitle={`Undergraduate and graduate students enrolled at ${uni.name}.`}
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Students" value={students.length} icon={Users} />
        <StatCard label="Undergraduate" value={undergrad} icon={GraduationCap} />
        <StatCard label="Graduate" value={graduate} icon={GraduationCap} tone="accent" />
      </div>

      {students.length === 0 ? <EmptyState icon={GraduationCap} title="No students enrolled yet" hint="Enrolled undergraduate and graduate students will appear here." /> : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Student</th>
                <th style={{ textAlign: "left" }}>Programme</th>
                <th style={{ textAlign: "left" }}>Level</th>
                <th style={{ textAlign: "left" }}>Year</th>
                <th style={{ textAlign: "left" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td className="font-semibold text-ink">{s.name}</td>
                  <td className="text-secondary">{nodeName(s.programmeNodeId)}</td>
                  <td className="text-secondary">{titleCase(s.level)}</td>
                  <td className="text-secondary">{s.year}</td>
                  <td><Status value={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

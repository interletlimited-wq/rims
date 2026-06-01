import { useStore } from "../../store/store";
import { PageHeader, StatCard, Badge } from "../../components/ui";
import { statusTone, titleCase } from "../../lib/helpers";
import { Building2, Users, GraduationCap, FlaskConical } from "lucide-react";

export default function UniversityDashboard() {
  const { state } = useStore();
  // Demo: focus on the fully-built university
  const uni = state.universities.find((u) => u.id === "uni_makerere") || state.universities[0];
  const nodes = state.academicNodes.filter((n) => n.universityId === uni.id);
  const staff = state.staff.filter((s) => s.universityId === uni.id);
  const students = state.students.filter((s) => s.universityId === uni.id);

  return (
    <div>
      <PageHeader
        title="University Dashboard"
        subtitle={`Managing ${uni.name}. Build your academic structure, onboard staff and students, and run the research & innovation pipeline.`}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Academic nodes" value={nodes.length} icon={Building2} />
        <StatCard label="Staff" value={staff.length} icon={Users} />
        <StatCard label="Students" value={students.length} icon={GraduationCap} />
        <StatCard label="Committees" value={state.committees.filter((c) => c.universityId === uni.id).length} icon={FlaskConical} tone="accent" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3">Your institutions</h2>
          <div className="space-y-2">
            {state.universities.map((u) => (
              <div key={u.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                <div>
                  <div className="font-medium text-slate-800">{u.name}</div>
                  <div className="text-xs text-slate-500">{u.region} region</div>
                </div>
                <Badge tone={statusTone(u.status)}>{titleCase(u.status)}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3">Academic structure preview</h2>
          <ul className="text-sm space-y-1">
            {nodes.filter((n) => n.parentId === null).map((root) => (
              <TreeRow key={root.id} node={root} nodes={nodes} depth={0} />
            ))}
          </ul>
          <p className="text-xs text-slate-400 mt-4">
            Phase 2 makes this structure fully editable (add colleges, schools/faculties, departments, programmes; assign HoDs and deans).
          </p>
        </div>
      </div>
    </div>
  );
}

function TreeRow({ node, nodes, depth }) {
  const children = nodes.filter((n) => n.parentId === node.id);
  return (
    <li>
      <div className="flex items-center gap-2" style={{ paddingLeft: depth * 16 }}>
        <span className="text-[10px] uppercase tracking-wide text-slate-400 w-20 shrink-0">{node.type}</span>
        <span className="text-slate-700">{node.name}</span>
      </div>
      {children.map((c) => (
        <ul key={c.id}><TreeRow node={c} nodes={nodes} depth={depth + 1} /></ul>
      ))}
    </li>
  );
}

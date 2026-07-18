import { useStore } from "../../store/store";
import { PageHeader, StatCard, EmptyState } from "../../components/ui";
import { Building2, GitBranch } from "lucide-react";

const TYPE_ORDER = { College: 0, School: 1, Faculty: 1, Department: 2, Programme: 3 };

export default function AcademicStructure() {
  const { state } = useStore();
  const uni = state.universities.find((u) => u.id === "uni_makerere") || state.universities[0];
  const nodes = state.academicNodes.filter((n) => n.universityId === uni.id);
  const staffName = (id) => state.staff.find((s) => s.id === id)?.name;
  const roots = nodes.filter((n) => n.parentId === null);
  const counts = nodes.reduce((m, n) => ((m[n.type] = (m[n.type] || 0) + 1), m), {});

  return (
    <div>
      <PageHeader
        title="Academic Structure"
        subtitle={`The academic hierarchy at ${uni.name} — colleges, schools and faculties, departments and programmes, with heads assigned at each level.`}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard label="Colleges" value={counts.College || 0} icon={Building2} />
        <StatCard label="Schools" value={counts.School || 0} icon={GitBranch} />
        <StatCard label="Departments" value={counts.Department || 0} icon={GitBranch} />
        <StatCard label="Programmes" value={counts.Programme || 0} icon={GitBranch} tone="accent" />
      </div>

      {nodes.length === 0 ? <EmptyState icon={Building2} title="No academic structure yet" hint="Colleges, schools, departments and programmes will appear here." /> : (
        <div className="card p-6">
          <ul className="space-y-1">
            {roots.map((r) => <TreeRow key={r.id} node={r} nodes={nodes} staffName={staffName} depth={0} />)}
          </ul>
        </div>
      )}
    </div>
  );
}

function TreeRow({ node, nodes, staffName, depth }) {
  const children = nodes
    .filter((n) => n.parentId === node.id)
    .sort((a, b) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9));
  const head = node.headStaffId ? staffName(node.headStaffId) : null;
  return (
    <li>
      <div className="flex items-center gap-3 py-1.5" style={{ paddingLeft: depth * 20 }}>
        <span className="text-[10px] uppercase tracking-wide text-muted w-20 shrink-0">{node.type}</span>
        <span className="text-sm text-ink font-medium">{node.name}</span>
        {head && <span className="text-xs text-secondary">· {head}</span>}
      </div>
      {children.length > 0 && <ul>{children.map((c) => <TreeRow key={c.id} node={c} nodes={nodes} staffName={staffName} depth={depth + 1} />)}</ul>}
    </li>
  );
}

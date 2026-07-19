import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Status } from "../../components/ui";
import { Wrench, Users, BookOpen, FlaskConical } from "lucide-react";

export default function TvetDashboard() {
  const { state } = useStore();
  const acct = selectors.currentAccount(state);
  const tvet = state.tvets.find((t) => t.id === acct?.tvetId) || state.tvets[0];
  const departments = state.tvetDepartments.filter((d) => d.tvetId === tvet.id);
  const trainees = state.trainees.filter((t) => t.tvetId === tvet.id);
  const trades = departments.reduce((n, d) => n + (d.trades?.length || 0), 0);
  const projects = state.researchProjects.filter((p) => p.institution === tvet.name);

  return (
    <div>
      <PageHeader
        title="TVET Dashboard"
        subtitle={`Managing ${tvet.name}. Run your trade departments, enrol trainees, and take part in the national research & innovation programme.`}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Trade departments" value={departments.length} icon={Wrench} />
        <StatCard label="Trainees" value={trainees.length} icon={Users} />
        <StatCard label="Trades offered" value={trades} icon={BookOpen} />
        <StatCard label="R&I projects" value={projects.length} icon={FlaskConical} tone="accent" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3">Trade departments</h2>
          <div className="space-y-2">
            {departments.map((d) => (
              <div key={d.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                <div>
                  <div className="font-medium text-ink">{d.name}</div>
                  <div className="text-xs text-secondary">{d.instructor} · {d.category}</div>
                </div>
                <span className="text-xs text-muted">{d.trades.length} trades</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3">TVET institutions</h2>
          <div className="space-y-2">
            {state.tvets.map((t) => (
              <div key={t.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                <div>
                  <div className="font-medium text-ink">{t.name}</div>
                  <div className="text-xs text-secondary">{t.region} region · {t.principal}</div>
                </div>
                <Status value={t.status} />
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-4">
            TVET institutions run a simpler structure than universities: flat trade departments led by an instructor, with trainees enrolled on certificate and diploma programmes.
          </p>
        </div>
      </div>
    </div>
  );
}

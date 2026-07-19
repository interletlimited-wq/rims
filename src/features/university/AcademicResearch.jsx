import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Status, Badge, EmptyState } from "../../components/ui";
import { GraduationCap, BookOpen, Layers, Building2 } from "lucide-react";

const catTone = {
  Engineering: "info", Science: "green", Technology: "info", Business: "amber",
  Vocational: "slate", ICT: "info", Health: "green", Agriculture: "amber", Humanities: "info",
};

export default function AcademicResearch() {
  const { state } = useStore();
  const acct = selectors.currentAccount(state);
  const uni = state.universities.find((u) => u.id === acct?.universityId) || state.universities.find((u) => u.id === "uni_makerere") || state.universities[0];
  const all = (state.academicResearch || []).filter((r) => r.universityId === uni.id);

  const colleges = ["All", ...Array.from(new Set(all.map((r) => r.college)))];
  const [level, setLevel] = useState("All");
  const [college, setCollege] = useState("All");

  const shown = all.filter((r) =>
    (level === "All" || r.level === level) &&
    (college === "All" || r.college === college)
  );

  const undergrad = all.filter((r) => r.level === "Undergraduate").length;
  const postgrad = all.filter((r) => r.level === "Postgraduate").length;

  // Per-college summary
  const byCollege = Array.from(new Set(all.map((r) => r.college))).map((c) => ({
    college: c,
    total: all.filter((r) => r.college === c).length,
    ug: all.filter((r) => r.college === c && r.level === "Undergraduate").length,
    pg: all.filter((r) => r.college === c && r.level === "Postgraduate").length,
  }));

  return (
    <div>
      <PageHeader title="Academic Research" subtitle={`Undergraduate and postgraduate research at ${uni.name}, organised by college and faculty.`} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Research works" value={all.length} icon={BookOpen} />
        <StatCard label="Undergraduate" value={undergrad} icon={GraduationCap} />
        <StatCard label="Postgraduate" value={postgrad} icon={Layers} />
        <StatCard label="Colleges" value={byCollege.length} icon={Building2} tone="accent" />
      </div>

      {/* By-college summary */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {byCollege.map((c) => (
          <button key={c.college} onClick={() => setCollege(c.college === college ? "All" : c.college)}
            className={`card p-4 text-left transition hover:border-navy ${college === c.college ? "border-navy" : ""}`}>
            <div className="text-sm font-semibold text-ink leading-snug">{c.college}</div>
            <div className="text-xs text-secondary mt-2">{c.total} works · {c.ug} UG · {c.pg} PG</div>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {["All", "Undergraduate", "Postgraduate"].map((l) => (
          <button key={l} onClick={() => setLevel(l)}
            className={`rounded-[2px] px-3 py-1 text-xs font-semibold transition ${level === l ? "bg-navy text-white" : "bg-slate-100 text-secondary hover:bg-slate-200"}`}>
            {l}
          </button>
        ))}
        <select className="input" style={{ width: "auto" }} value={college} onChange={(e) => setCollege(e.target.value)}>
          {colleges.map((c) => <option key={c} value={c}>{c === "All" ? "All colleges" : c}</option>)}
        </select>
        {(level !== "All" || college !== "All") && (
          <button className="btn-ghost btn-sm" onClick={() => { setLevel("All"); setCollege("All"); }}>Clear Filters</button>
        )}
      </div>

      {shown.length === 0 ? <EmptyState icon={BookOpen} title="No research found" hint="Try a different level or college, or clear the filters." action={<button className="btn-neutral" onClick={() => { setLevel("All"); setCollege("All"); }}>Clear Filters</button>} /> : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Title</th>
                <th style={{ textAlign: "left" }}>Level</th>
                <th style={{ textAlign: "left" }}>College / Department</th>
                <th style={{ textAlign: "left" }}>Student</th>
                <th style={{ textAlign: "left" }}>Supervisor</th>
                <th style={{ textAlign: "left" }}>Year</th>
                <th style={{ textAlign: "left" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  <td className="font-semibold text-ink">{r.title}<div className="text-xs text-secondary font-normal mt-0.5">{r.abstract}</div></td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <Badge tone={r.level === "Postgraduate" ? "info" : "slate"}>{r.degree}</Badge>
                      <span className="text-xs text-secondary">{r.level === "Postgraduate" ? "Postgraduate" : "Undergraduate"}</span>
                    </div>
                  </td>
                  <td className="text-secondary"><div className="text-ink text-xs font-medium">{r.college}</div>{r.department}</td>
                  <td className="text-secondary">{r.student}</td>
                  <td className="text-secondary">{r.supervisor}</td>
                  <td className="text-secondary">{r.year}</td>
                  <td><Status value={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

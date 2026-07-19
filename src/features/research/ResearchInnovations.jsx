import { useState } from "react";
import { useStore } from "../../store/store";
import { PageHeader, StatCard, Status, Badge } from "../../components/ui";
import { FlaskConical, Users, Trophy, Award, Building2 } from "lucide-react";

const fmtUGX = (n) => (n ? `UGX ${(n / 1_000_000).toLocaleString("en-GB")}M` : "-");

// Tint per research category so the module reads at a glance.
const catTone = {
  Engineering: "info", Science: "green", Technology: "info", Business: "amber",
  Vocational: "slate", ICT: "info", Health: "green", Agriculture: "amber",
};

/* ---------------- Sections ---------------- */
function ProjectsSection({ projects }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-3">
        {categories.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`rounded-[2px] px-3 py-1 text-xs font-semibold transition ${cat === c ? "bg-navy text-white" : "bg-slate-100 text-secondary hover:bg-slate-200"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="card overflow-x-auto">
        <table className="table-rims">
          <thead>
            <tr>
              <th style={{ textAlign: "left" }}>Project</th>
              <th style={{ textAlign: "left" }}>Category</th>
              <th style={{ textAlign: "left" }}>Institution</th>
              <th style={{ textAlign: "left" }}>Lead</th>
              <th style={{ textAlign: "left" }}>Stage</th>
              <th style={{ textAlign: "right" }}>Funding</th>
              <th style={{ textAlign: "left" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id}>
                <td className="font-semibold text-ink">{p.title}<div className="text-xs text-secondary font-normal mt-0.5">{p.summary}</div></td>
                <td><Badge tone={catTone[p.category] || "slate"}>{p.category}</Badge></td>
                <td className="text-secondary">{p.institution}</td>
                <td className="text-secondary">{p.lead}</td>
                <td className="text-secondary">{p.stage}</td>
                <td className="text-secondary" style={{ textAlign: "right" }}>{fmtUGX(p.fundingUGX)}</td>
                <td><Status value={p.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function GroupsSection({ groups }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {groups.map((g) => (
        <div key={g.id} className="card p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="font-semibold text-ink">{g.name}</div>
            <Badge tone={catTone[g.category] || "slate"}>{g.category}</Badge>
          </div>
          <div className="text-sm text-secondary mt-2 flex items-center gap-1.5"><Building2 size={14} /> {g.institution}</div>
          <div className="text-xs text-muted mt-1">Lead: {g.lead}</div>
          <div className="mt-3 flex items-center gap-4 text-xs text-secondary">
            <span className="inline-flex items-center gap-1"><Users size={13} /> {g.members} members</span>
            <span className="inline-flex items-center gap-1"><FlaskConical size={13} /> {g.projects} projects</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function CompetitionsSection({ competitions }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {competitions.map((c) => (
        <div key={c.id} className="card p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-semibold text-ink">{c.title}</div>
              <div className="text-xs text-muted mt-0.5">Hosted by {c.host}</div>
            </div>
            <Status value={c.status} />
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-secondary">Prize: {c.prize}</span>
            <Badge tone={catTone[c.category] || "slate"}>{c.category}</Badge>
          </div>
          <div className="text-xs text-muted mt-2">Deadline {c.deadline} · {c.entrants} {c.entrants === 1 ? "entrant" : "entrants"}</div>
        </div>
      ))}
    </div>
  );
}

function AwardsSection({ awards }) {
  return (
    <div className="card divide-y divide-slate-100">
      {awards.map((a) => (
        <div key={a.id} className="p-4 flex items-start gap-4">
          <div className="h-10 w-10 rounded-[2px] bg-accent-50 text-accent grid place-items-center shrink-0"><Award size={20} /></div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-ink">{a.projectTitle}</span>
              <Badge tone="amber">{a.award}</Badge>
              <Badge tone="slate">{a.year}</Badge>
            </div>
            <div className="text-xs text-secondary mt-1">{a.awardee} · {a.institution} · {a.category}</div>
            <p className="text-sm text-secondary mt-1">{a.citation}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Page (view-driven) ----------------
   view: "overview" (TVET & Government) | "projects" | "groups" | "competitions" | "awards" (University sub-pages) */
export default function ResearchInnovations({ view = "overview" }) {
  const { state } = useStore();
  const projects = state.researchProjects || [];
  const groups = state.researchGroups || [];
  const competitions = state.competitions || [];
  const awards = state.bestAnnualProjects || [];

  if (view === "projects") {
    const ongoing = projects.filter((p) => p.status === "ongoing").length;
    const funded = projects.filter((p) => p.status === "funded").length;
    return (
      <div>
        <PageHeader title="Research Projects" subtitle="Ongoing and completed research and innovation projects across the ecosystem, by category." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard label="Total projects" value={projects.length} icon={FlaskConical} />
          <StatCard label="Ongoing" value={ongoing} icon={FlaskConical} />
          <StatCard label="Funded" value={funded} icon={Award} />
          <StatCard label="Categories" value={new Set(projects.map((p) => p.category)).size} icon={Building2} tone="accent" />
        </div>
        <ProjectsSection projects={projects} />
      </div>
    );
  }
  if (view === "groups") {
    return (
      <div>
        <PageHeader title="Research Groups" subtitle="Standing research groups and clusters driving projects across institutions." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <StatCard label="Groups" value={groups.length} icon={Users} />
          <StatCard label="Members" value={groups.reduce((n, g) => n + g.members, 0)} icon={Users} />
          <StatCard label="Active projects" value={groups.reduce((n, g) => n + g.projects, 0)} icon={FlaskConical} tone="accent" />
        </div>
        <GroupsSection groups={groups} />
      </div>
    );
  }
  if (view === "competitions") {
    const openComps = competitions.filter((c) => c.status === "open" || c.status === "judging").length;
    return (
      <div>
        <PageHeader title="Competitions" subtitle="National and regional research & innovation competitions, leagues and challenges." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <StatCard label="Competitions" value={competitions.length} icon={Trophy} />
          <StatCard label="Open now" value={openComps} icon={Trophy} />
          <StatCard label="Total entrants" value={competitions.reduce((n, c) => n + c.entrants, 0)} icon={Users} tone="accent" />
        </div>
        <CompetitionsSection competitions={competitions} />
      </div>
    );
  }
  if (view === "awards") {
    return (
      <div>
        <PageHeader title="Best Annual Projects" subtitle="The best research and innovation projects recognised each year, by category." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <StatCard label="Awarded projects" value={awards.length} icon={Award} />
          <StatCard label="Years covered" value={new Set(awards.map((a) => a.year)).size} icon={Award} />
          <StatCard label="Categories" value={new Set(awards.map((a) => a.category)).size} icon={Building2} tone="accent" />
        </div>
        <AwardsSection awards={awards} />
      </div>
    );
  }

  // ---- Overview (TVET & Government) ----
  const ongoing = projects.filter((p) => p.status === "ongoing" || p.status === "funded").length;
  const openComps = competitions.filter((c) => c.status === "open" || c.status === "judging").length;
  return (
    <div>
      <PageHeader
        title="Research & Innovation"
        subtitle="The national research and innovation programme: ongoing projects by category, research groups, competitions, and the best annual projects."
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Ongoing projects" value={ongoing} icon={FlaskConical} />
        <StatCard label="Research groups" value={groups.length} icon={Users} />
        <StatCard label="Active competitions" value={openComps} icon={Trophy} />
        <StatCard label="Award-winning projects" value={awards.length} icon={Award} tone="accent" />
      </div>

      <h2 className="font-bold text-navy mb-3">Ongoing projects by category</h2>
      <div className="mb-8"><ProjectsSection projects={projects} /></div>

      <h2 className="font-bold text-navy mb-3">Research groups</h2>
      <div className="mb-8"><GroupsSection groups={groups} /></div>

      <h2 className="font-bold text-navy mb-3">Competitions</h2>
      <div className="mb-8"><CompetitionsSection competitions={competitions} /></div>

      <h2 className="font-bold text-navy mb-3">Best annual projects</h2>
      <AwardsSection awards={awards} />
    </div>
  );
}

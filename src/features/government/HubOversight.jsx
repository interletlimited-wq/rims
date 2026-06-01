import { useParams, Link } from "react-router-dom";
import { useStore } from "../../store/store";
import { PageHeader, StatCard, Badge, EmptyState } from "../../components/ui";
import { statusTone, titleCase, fmtDate } from "../../lib/helpers";
import { Users, Award, Trophy, Box, Gift, MapPin, ArrowLeft, Building2 } from "lucide-react";

export default function HubOversight() {
  const { hubId } = useParams();
  const { state } = useStore();
  const hub = state.hubs.find((h) => h.id === hubId);
  if (!hub) return <EmptyState title="Hub not found" action={<Link to="/government/hubs" className="btn-primary">Back to hubs</Link>} />;

  const members = state.innovators.filter((i) => i.hubId === hub.id);
  const pending = members.filter((m) => m.status === "pending");
  const mentorships = state.mentorshipProgrammes.filter((m) => m.hubId === hub.id);
  const activities = state.activities.filter((a) => a.hubId === hub.id);
  const resources = state.resources.filter((r) => r.hubId === hub.id);
  const programmes = state.programmes.filter((p) => p.hubId === hub.id);
  const universities = state.universities.filter((u) => u.region === hub.region);

  return (
    <div>
      <Link to="/government/hubs" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-navy mb-3"><ArrowLeft size={15} /> Back to hubs</Link>
      <PageHeader
        title={hub.name}
        subtitle={<span className="flex items-center gap-1"><MapPin size={13} /> {hub.region} region · Manager: {hub.managerName}</span>}
        actions={<Badge tone={statusTone(hub.status)}>{titleCase(hub.status)}</Badge>}
      />

      {/* performance snapshot */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <StatCard label="Members" value={members.length} icon={Users} />
        <StatCard label="Pending" value={pending.length} icon={Users} tone="accent" />
        <StatCard label="Mentorships" value={mentorships.length} icon={Award} />
        <StatCard label="Activities" value={activities.length} icon={Trophy} />
        <StatCard label="Programmes" value={programmes.length} icon={Gift} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* members */}
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Users size={16} /> Members</h2>
          {members.length === 0 ? <p className="text-sm text-slate-400">No members.</p> : (
            <div className="space-y-2">
              {members.map((m) => (
                <div key={m.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                  <div><div className="text-sm font-medium text-slate-800">{m.name}</div><div className="text-xs text-slate-400">{titleCase(m.type)} · {m.profile?.field || "-"}</div></div>
                  <Badge tone={statusTone(m.status)}>{titleCase(m.status)}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* universities in region */}
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Building2 size={16} /> Universities in region</h2>
          {universities.length === 0 ? <p className="text-sm text-slate-400">No universities in this region.</p> : (
            <div className="space-y-2">
              {universities.map((u) => (
                <div key={u.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                  <span className="text-sm text-slate-800">{u.name}</span>
                  <Badge tone={statusTone(u.status)}>{titleCase(u.status)}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* mentorship */}
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Award size={16} /> Mentorship programmes</h2>
          {mentorships.length === 0 ? <p className="text-sm text-slate-400">None.</p> : (
            <div className="space-y-2">
              {mentorships.map((m) => (
                <div key={m.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                  <span className="text-sm text-slate-800">{m.title}</span>
                  <Badge tone="blue">{m.applicants.length}/{m.slots}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* activities */}
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Trophy size={16} /> Activities & competitions</h2>
          {activities.length === 0 ? <p className="text-sm text-slate-400">None.</p> : (
            <div className="space-y-2">
              {activities.map((a) => (
                <div key={a.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                  <div><div className="text-sm text-slate-800">{a.title}</div><div className="text-xs text-slate-400">Deadline {fmtDate(a.deadline)}</div></div>
                  <Badge tone="navy">{titleCase(a.type)}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* resources */}
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Box size={16} /> Resources & facilities</h2>
          {resources.length === 0 ? <p className="text-sm text-slate-400">None.</p> : (
            <div className="space-y-2">
              {resources.map((r) => (
                <div key={r.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                  <span className="text-sm text-slate-800">{r.name} <span className="text-xs text-slate-400">· {r.category}</span></span>
                  <Badge tone={r.availability === "available" ? "green" : "amber"}>{titleCase(r.availability)}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* programmes */}
        <div className="card p-5">
          <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Gift size={16} /> Programmes & opportunities</h2>
          {programmes.length === 0 ? <p className="text-sm text-slate-400">None.</p> : (
            <div className="space-y-2">
              {programmes.map((p) => (
                <div key={p.id} className="flex items-center justify-between border-b border-slate-100 last:border-0 py-2">
                  <div><div className="text-sm text-slate-800">{p.title}</div><div className="text-xs text-slate-400">{p.source}</div></div>
                  <Badge tone="blue">{p.type}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* standards */}
      <div className="card p-5 mt-6">
        <h2 className="font-bold text-navy mb-3">Collaboration standards</h2>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
          {Object.entries(hub.standards || {}).map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-slate-100 py-1.5">
              <span className="text-slate-400">{titleCase(k)}</span>
              <span className="text-slate-700 text-right max-w-[60%]">{v || "-"}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

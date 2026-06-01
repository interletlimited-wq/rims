import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { useNavigate } from "react-router-dom";
import { PageHeader, Badge, EmptyState } from "../../components/ui";
import { titleCase } from "../../lib/helpers";
import ProfileShowcase from "./ProfileShowcase";
import { UserPlus, Check, X, ArrowLeft, MessageCircle, Clock, Search } from "lucide-react";

export default function Connect() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const me = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
  const [detail, setDetail] = useState(null);
  const [q, setQ] = useState("");

  if (!me) return <EmptyState title="No profile" />;
  if (me.status !== "approved") return <EmptyState title="Locked until approved" hint="Innovator Connect is available to approved members." />;

  const conns = state.connections || [];
  const others = state.innovators.filter((i) => i.status === "approved" && i.id !== me.id);
  const filtered = others.filter((o) => o.name.toLowerCase().includes(q.toLowerCase()) || (o.profile?.field || o.profile?.sector || "").toLowerCase().includes(q.toLowerCase()));

  const connBetween = (otherId) => conns.find((c) => (c.from === me.id && c.to === otherId) || (c.from === otherId && c.to === me.id));
  const hubName = (id) => state.hubs.find((h) => h.id === id)?.name || "-";

  const request = (otherId) => dispatch({ type: "SEND_CONNECTION_REQUEST", from: me.id, to: otherId });
  const respond = (connId, accept) => dispatch({ type: "RESPOND_CONNECTION", connectionId: connId, accept });

  // pending requests TO me
  const incoming = conns.filter((c) => c.to === me.id && c.status === "pending");

  const ConnAction = ({ other }) => {
    const c = connBetween(other.id);
    if (!c) return <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => request(other.id)}><UserPlus size={14} /> Connect</button>;
    if (c.status === "accepted") return <button className="btn-outline px-3 py-1.5 text-xs" onClick={() => startChat(other)}><MessageCircle size={14} /> Message</button>;
    if (c.status === "pending" && c.from === me.id) return <Badge tone="amber"><Clock size={12} className="inline mr-1" />Requested</Badge>;
    if (c.status === "pending" && c.to === me.id) return (
      <span className="inline-flex gap-1">
        <button className="btn bg-green-600 text-white hover:bg-green-700 px-2.5 py-1.5 text-xs" onClick={() => respond(c.id, true)}><Check size={13} /></button>
        <button className="btn-outline px-2.5 py-1.5 text-xs text-red-600 border-red-200" onClick={() => respond(c.id, false)}><X size={13} /></button>
      </span>
    );
    return <Badge tone="slate">{titleCase(c.status)}</Badge>;
  };

  const startChat = (other) => {
    const id = "dm_" + [me.id, other.id].sort().join("_");
    dispatch({ type: "START_THREAD", thread: { id, kind: "dm", a: me.id, b: other.id, name: other.name } });
    navigate("/innovator/messages");
  };

  // DETAIL VIEW
  if (detail) {
    const o = state.innovators.find((i) => i.id === detail);
    const p = o.profile || {};
    const app = o.application || {};
    // entities stored sector/representative in the application during the wizard; fall back gracefully
    const sector = p.sector || app.sector;
    const representative = p.representative || app.representative;
    const location = p.location || app.location;
    const bio = p.bio || "";
    const info = [
      o.type === "entity" ? ["Sector", sector] : ["Field", p.field || app.field],
      o.type === "entity" ? ["Representative", representative] : null,
      ["Location", location],
      ["Hub", hubName(o.hubId)],
    ].filter((r) => r && r[1]);
    return (
      <div>
        <button onClick={() => setDetail(null)} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-navy mb-3"><ArrowLeft size={15} /> Back to Connect</button>

        {/* header band */}
        <div className="card overflow-hidden mb-6">
          <div className="bg-navy px-8 py-6 flex items-center gap-5">
            <div className="h-20 w-20 rounded-2xl bg-white/10 text-white grid place-items-center text-3xl font-bold shrink-0">{o.name.charAt(0)}</div>
            <div className="min-w-0">
              <div className="font-display text-3xl font-semibold text-white truncate">{o.name}</div>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-xs bg-white/15 text-white rounded-full px-2.5 py-0.5">{o.type === "entity" ? "Entity / Organisation" : "Individual"}</span>
                <span className="text-xs text-white/60">{hubName(o.hubId)}</span>
              </div>
            </div>
            <div className="ml-auto shrink-0"><ConnAction other={o} /></div>
          </div>
          {(info.length > 0 || bio) && (
            <div className="px-8 py-5">
              <div className="flex flex-wrap gap-x-12 gap-y-3">
                {info.map(([label, value]) => (
                  <div key={label}>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</div>
                    <div className="text-slate-700 mt-0.5">{value}</div>
                  </div>
                ))}
              </div>
              {bio && <p className="text-slate-600 mt-4 max-w-3xl">{bio}</p>}
              {app.innovationTitle && <div className="mt-3 text-sm"><span className="text-slate-400">Working on: </span><span className="text-slate-700 font-medium">{app.innovationTitle}</span></div>}
            </div>
          )}
        </div>

        {/* showcase - full width, the component itself lays sections out */}
        <div className="card p-8">
          <h2 className="font-bold text-navy mb-5 text-lg">Showcase</h2>
          <ProfileShowcase innovator={o} editable={false} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Innovator Connect" subtitle="Discover and connect with innovators and researchers across the national ecosystem." />

      {incoming.length > 0 && (
        <div className="card p-4 mb-5 border-accent/30">
          <div className="text-xs font-semibold uppercase tracking-wide text-accent mb-2">Connection requests ({incoming.length})</div>
          {incoming.map((c) => {
            const from = state.innovators.find((i) => i.id === c.from);
            return (
              <div key={c.id} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-slate-700">{from?.name} wants to connect</span>
                <span className="inline-flex gap-2">
                  <button className="btn bg-green-600 text-white hover:bg-green-700 px-2.5 py-1.5 text-xs" onClick={() => respond(c.id, true)}><Check size={13} /> Accept</button>
                  <button className="btn-outline px-2.5 py-1.5 text-xs text-red-600 border-red-200" onClick={() => respond(c.id, false)}><X size={13} /> Decline</button>
                </span>
              </div>
            );
          })}
        </div>
      )}

      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input className="input pl-9" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or field…" />
      </div>

      {filtered.length === 0 ? <EmptyState title="No innovators found" /> : (
        <div className="card divide-y divide-slate-100">
          {filtered.map((o) => (
            <div key={o.id} className="p-4 flex items-center justify-between gap-4">
              <button className="flex items-center gap-3 text-left" onClick={() => setDetail(o.id)}>
                <span className="h-10 w-10 rounded-full bg-slate-200 grid place-items-center font-bold text-slate-600">{o.name.charAt(0)}</span>
                <div>
                  <div className="font-medium text-slate-800">{o.name}</div>
                  <div className="text-xs text-slate-400">{o.type === "entity" ? (o.profile?.sector || "Entity") : (o.profile?.field || "Individual")} · {hubName(o.hubId)}</div>
                </div>
              </button>
              <ConnAction other={o} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Row({ label, value, full }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</span>
      <div className="text-slate-700 mt-0.5">{value || "-"}</div>
    </div>
  );
}

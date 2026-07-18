import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Badge, Status, Modal, EmptyState } from "../../components/ui";
import { titleCase, fmtDate, uid } from "../../lib/helpers";
import { Users, Award, Trophy, Box, Gift, Plus, Check, X, MapPin } from "lucide-react";

function useHub() {
  const { state } = useStore();
  const acct = selectors.currentAccount(state);
  const hubId = acct?.hubId || state.hubs[0]?.id;
  return state.hubs.find((h) => h.id === hubId);
}

function HubHeader({ hub, children }) {
  return (
    <PageHeader
      title={hub.name}
      subtitle={<span className="flex items-center gap-1"><MapPin size={13} /> {hub.region} region · Manager: {hub.managerName}</span>}
      actions={children}
    />
  );
}

/* ---------------- Overview ---------------- */
export function HubOverview() {
  const { state } = useStore();
  const hub = useHub();
  if (!hub) return <EmptyState title="No hub found" hint="This account is not linked to a hub." />;
  const members = state.innovators.filter((i) => i.hubId === hub.id);
  const pending = members.filter((m) => m.status === "pending");
  return (
    <div>
      <HubHeader hub={hub}><Status value={hub.status} /></HubHeader>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <StatCard label="Members" value={members.length} icon={Users} />
        <StatCard label="Pending" value={pending.length} icon={Users} tone="accent" />
        <StatCard label="Mentorships" value={state.mentorshipProgrammes.filter((m) => m.hubId === hub.id).length} icon={Award} />
        <StatCard label="Activities" value={state.activities.filter((a) => a.hubId === hub.id).length} icon={Trophy} />
        <StatCard label="Programmes" value={state.programmes.filter((p) => p.hubId === hub.id).length} icon={Gift} />
      </div>
      {hub.description && <div className="card p-5"><h2 className="font-bold text-navy mb-2">About this hub</h2><p className="text-sm text-slate-600">{hub.description}</p><div className="mt-3 flex flex-wrap gap-1.5">{hub.focusAreas.map((f) => <span key={f} className="text-xs bg-slate-100 text-slate-600 rounded-full px-2.5 py-0.5">{f}</span>)}</div></div>}
    </div>
  );
}

/* ---------------- Members ---------------- */
export function HubMembers() {
  const { state, dispatch } = useStore();
  const hub = useHub();
  if (!hub) return null;
  const members = state.innovators.filter((i) => i.hubId === hub.id);
  const setStatus = (m, status) => dispatch({ type: "UPDATE", collection: "innovators", id: m.id, patch: { status, workspaceId: status === "approved" ? (m.workspaceId || uid("ws")) : m.workspaceId } });
  return (
    <div>
      <HubHeader hub={hub} />
      <h2 className="font-bold text-navy mb-4">Members & Approvals</h2>
      {members.length === 0 ? <EmptyState icon={Users} title="No members yet" hint="Innovators who register into this hub will appear here." /> : (
        <div className="card overflow-x-auto">
          <table className="table-rims">
            <thead><tr>
              <th style={{ textAlign: "left" }}>Member</th><th style={{ textAlign: "left" }}>Type</th><th style={{ textAlign: "left" }}>Field</th><th style={{ textAlign: "left" }}>Status</th><th>Action</th>
            </tr></thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="font-semibold text-ink">{m.name}</td>
                  <td className="text-secondary">{titleCase(m.type)}</td>
                  <td className="text-secondary">{m.profile?.field || "-"}</td>
                  <td><Status value={m.status} /></td>
                  <td className="text-right">
                    {m.status === "pending" ? (
                      <div className="inline-flex gap-2">
                        <button className="btn-approve btn-sm text-xs" onClick={() => setStatus(m, "approved")}><Check size={14} /> Approve</button>
                        <button className="btn-danger-outline btn-sm text-xs" onClick={() => setStatus(m, "rejected")}><X size={14} /> Reject</button>
                      </div>
                    ) : <span className="text-xs text-muted">-</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ---------------- Mentorship ---------------- */
export function HubMentorship() {
  const { state, dispatch } = useStore();
  const hub = useHub();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", mentor: "", slots: 5, description: "" });
  if (!hub) return null;
  const list = state.mentorshipProgrammes.filter((m) => m.hubId === hub.id);
  const create = () => { if (!form.title) return; dispatch({ type: "ADD", collection: "mentorshipProgrammes", id: true, item: { id: uid("men"), hubId: hub.id, applicants: [], ...form, slots: Number(form.slots) } }); setForm({ title: "", mentor: "", slots: 5, description: "" }); setOpen(false); };
  return (
    <div>
      <HubHeader hub={hub}><button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Programme</button></HubHeader>
      <h2 className="font-bold text-navy mb-4">Mentorship programmes</h2>
      {list.length === 0 ? <EmptyState icon={Award} title="No mentorship programmes yet" hint="Create a mentorship programme for members to apply to." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Programme</button>} /> : (
        <div className="grid md:grid-cols-2 gap-4">
          {list.map((m) => (
            <div key={m.id} className="card p-5">
              <div className="flex justify-between items-start"><div className="font-semibold text-slate-800">{m.title}</div><Badge tone="info">{m.applicants.length}/{m.slots} applied</Badge></div>
              <p className="text-sm text-slate-500 mt-1">{m.description}</p>
              <div className="text-xs text-slate-400 mt-3">Mentor: {m.mentor || "-"}</div>
            </div>
          ))}
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="New mentorship programme" footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={create}>Create</button></>}>
        <div className="space-y-3">
          <Field label="Title"><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Mentor"><input className="input" value={form.mentor} onChange={(e) => setForm({ ...form, mentor: e.target.value })} /></Field>
          <Field label="Slots"><input type="number" className="input" value={form.slots} onChange={(e) => setForm({ ...form, slots: e.target.value })} /></Field>
          <Field label="Description"><textarea className="input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  );
}

/* ---------------- Activities ---------------- */
export function HubActivities() {
  const { state, dispatch } = useStore();
  const hub = useHub();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", type: "competition", deadline: "", prize: "" });
  if (!hub) return null;
  const list = state.activities.filter((a) => a.hubId === hub.id);
  const create = () => { if (!form.title) return; dispatch({ type: "ADD", collection: "activities", id: true, item: { id: uid("act"), hubId: hub.id, participants: [], ...form } }); setForm({ title: "", type: "competition", deadline: "", prize: "" }); setOpen(false); };
  return (
    <div>
      <HubHeader hub={hub}><button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Activity</button></HubHeader>
      <h2 className="font-bold text-navy mb-4">Activities & competitions</h2>
      {list.length === 0 ? <EmptyState icon={Trophy} title="No activities yet" hint="Create a competition or challenge for members to join." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Activity</button>} /> : (
        <div className="grid md:grid-cols-2 gap-4">
          {list.map((a) => (
            <div key={a.id} className="card p-5">
              <div className="flex justify-between items-start"><div className="font-semibold text-slate-800">{a.title}</div><Badge tone="navy">{titleCase(a.type)}</Badge></div>
              <div className="text-sm text-slate-500 mt-2">Prize: {a.prize || "-"}</div>
              <div className="text-xs text-slate-400 mt-2 flex justify-between"><span>Deadline: {fmtDate(a.deadline)}</span><span>{a.participants.length} participating</span></div>
            </div>
          ))}
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="New activity" footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={create}>Create</button></>}>
        <div className="space-y-3">
          <Field label="Title"><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Type"><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="competition">Competition</option><option value="challenge">Challenge</option></select></Field>
          <Field label="Deadline"><input type="date" className="input" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></Field>
          <Field label="Prize / reward"><input className="input" value={form.prize} onChange={(e) => setForm({ ...form, prize: e.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  );
}

/* ---------------- Resources ---------------- */
export function HubResources() {
  const { state, dispatch } = useStore();
  const hub = useHub();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Facility", availability: "available", notes: "" });
  if (!hub) return null;
  const list = state.resources.filter((r) => r.hubId === hub.id);
  const create = () => { if (!form.name) return; dispatch({ type: "ADD", collection: "resources", id: true, item: { id: uid("res"), hubId: hub.id, ...form } }); setForm({ name: "", category: "Facility", availability: "available", notes: "" }); setOpen(false); };
  const toggle = (r) => dispatch({ type: "UPDATE", collection: "resources", id: r.id, patch: { availability: r.availability === "available" ? "in-use" : "available" } });
  return (
    <div>
      <HubHeader hub={hub}><button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Add Resource</button></HubHeader>
      <h2 className="font-bold text-navy mb-4">Resources & facilities</h2>
      {list.length === 0 ? <EmptyState icon={Box} title="No resources yet" hint="Add equipment or facilities members can use." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Add Resource</button>} /> : (
        <div className="grid md:grid-cols-2 gap-4">
          {list.map((r) => (
            <div key={r.id} className="card p-5">
              <div className="flex justify-between items-start"><div><div className="font-semibold text-slate-800">{r.name}</div><div className="text-xs text-slate-400">{r.category}</div></div><button onClick={() => toggle(r)}><Badge tone={r.availability === "available" ? "green" : "amber"}>{titleCase(r.availability)}</Badge></button></div>
              <p className="text-sm text-slate-500 mt-2">{r.notes}</p>
            </div>
          ))}
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Add resource / facility" footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={create}>Add</button></>}>
        <div className="space-y-3">
          <Field label="Name"><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Category"><select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Facility</option><option>Equipment</option><option>Tool</option></select></Field>
          <Field label="Notes"><textarea className="input" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  );
}

/* ---------------- Programmes ---------------- */
export function HubProgrammes() {
  const { state, dispatch } = useStore();
  const hub = useHub();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", source: "Government of Uganda", type: "Funding", deadline: "", description: "" });
  if (!hub) return null;
  const list = state.programmes.filter((p) => p.hubId === hub.id);
  const create = () => { if (!form.title) return; dispatch({ type: "ADD", collection: "programmes", id: true, item: { id: uid("pgm"), hubId: hub.id, ...form } }); setForm({ title: "", source: "Government of Uganda", type: "Funding", deadline: "", description: "" }); setOpen(false); };
  return (
    <div>
      <HubHeader hub={hub}><button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Post Programme</button></HubHeader>
      <h2 className="font-bold text-navy mb-4">Programmes & opportunities</h2>
      {list.length === 0 ? <EmptyState icon={Gift} title="No programmes yet" hint="Distribute funding, fellowships or capacity-building to members." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Post Programme</button>} /> : (
        <div className="space-y-3">
          {list.map((p) => (
            <div key={p.id} className="card p-4 flex items-start justify-between gap-4">
              <div><div className="font-semibold text-slate-800">{p.title}</div><p className="text-sm text-slate-500 mt-0.5">{p.description}</p><div className="text-xs text-slate-400 mt-2">Source: {p.source} · Deadline: {fmtDate(p.deadline)}</div></div>
              <Badge tone="info">{p.type}</Badge>
            </div>
          ))}
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Post a programme / opportunity" footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={create}>Post</button></>}>
        <div className="space-y-3">
          <Field label="Title"><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Source"><input className="input" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} /></Field>
          <Field label="Type"><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Funding</option><option>Capacity building</option><option>Fellowship</option><option>Equipment</option></select></Field>
          <Field label="Deadline"><input type="date" className="input" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></Field>
          <Field label="Description"><textarea className="input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  );
}

function Field({ label, children }) { return <div><label className="label">{label}</label>{children}</div>; }

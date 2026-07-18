import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, Badge, Modal, EmptyState } from "../../components/ui";
import { titleCase } from "../../lib/helpers";
import { UserCog, Save, Plus, Trash2, Users } from "lucide-react";
import ProfileShowcase from "./ProfileShowcase";

const ROLES = ["Admin", "Member", "Advisor", "Viewer"];
const roleTone = { Admin: "navy", Member: "blue", Advisor: "amber", Viewer: "slate" };

export default function Profile() {
  const { state, dispatch } = useStore();
  const me = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
  const [edit, setEdit] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [member, setMember] = useState({ name: "", email: "", role: "Member" });

  if (!me) return <EmptyState title="No profile" />;
  const isEntity = me.type === "entity";
  const hub = state.hubs.find((h) => h.id === me.hubId);
  const p = me.profile || {};
  const [form, setForm] = useState({ name: me.name, field: p.field || "", sector: p.sector || "", representative: p.representative || "", contact: p.contact || "", location: p.location || "", bio: p.bio || "" });

  const save = () => {
    dispatch({ type: "UPDATE_PROFILE", innovatorId: me.id, name: form.name, profile: { field: form.field, sector: form.sector, representative: form.representative, contact: form.contact, location: form.location, bio: form.bio } });
    setEdit(false);
  };
  const team = Array.isArray(me.team) && typeof me.team[0] === "object" ? me.team : [];
  const addMember = () => {
    if (!member.name.trim()) return;
    dispatch({ type: "ADD_TEAM_MEMBER", innovatorId: me.id, name: member.name.trim(), email: member.email.trim(), role: member.role });
    setMember({ name: "", email: "", role: "Member" }); setAddOpen(false);
  };

  return (
    <div className="max-w-4xl">
      <PageHeader title="Profile & Team" subtitle="Manage your profile and your collaborators."
        actions={!edit ? <button className="btn-outline" onClick={() => setEdit(true)}><UserCog size={16} /> Edit Profile</button>
          : <button className="btn-primary" onClick={save}><Save size={16} /> Save</button>} />

      {/* Profile */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-4 mb-5">
          <div className="h-16 w-16 rounded-2xl bg-navy text-white grid place-items-center text-2xl font-bold">{me.name.charAt(0)}</div>
          <div>
            <div className="font-display text-2xl font-semibold text-navy">{me.name}</div>
            <div className="flex items-center gap-2 mt-1">
              <Badge tone="info">{isEntity ? "Entity / Organisation" : "Individual"}</Badge>
              <Badge tone={me.status === "approved" ? "green" : me.status === "pending" ? "amber" : "slate"}>{titleCase(me.status)}</Badge>
              {hub && <span className="text-xs text-slate-400">{hub.name}</span>}
            </div>
          </div>
        </div>

        {!edit ? (
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {isEntity ? <><Row label="Representative" value={p.representative} /><Row label="Sector" value={p.sector} /></> : <Row label="Field" value={p.field} />}
            <Row label="Contact" value={p.contact} />
            <Row label="Location" value={p.location} />
            <Row label="Bio" value={p.bio} full />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2"><label className="label">{isEntity ? "Organisation name" : "Full name"}</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            {isEntity ? <>
              <div><label className="label">Representative</label><input className="input" value={form.representative} onChange={(e) => setForm({ ...form, representative: e.target.value })} /></div>
              <div><label className="label">Sector</label><input className="input" value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} /></div>
            </> : <div><label className="label">Field</label><input className="input" value={form.field} onChange={(e) => setForm({ ...form, field: e.target.value })} /></div>}
            <div><label className="label">Contact</label><input className="input" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></div>
            <div><label className="label">Location</label><input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
            <div className="md:col-span-2"><label className="label">Bio</label><textarea className="input" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></div>
          </div>
        )}
      </div>

      {/* Team */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-navy flex items-center gap-2"><Users size={18} /> Team</h2>
        <button className="btn-primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Member</button>
      </div>
      {team.length === 0 ? <EmptyState icon={Users} title="No team members yet" hint="Add collaborators and assign them roles." action={<button className="btn-primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Member</button>} /> : (
        <div className="card divide-y divide-slate-100">
          {team.map((m) => (
            <div key={m.id} className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-slate-200 grid place-items-center text-sm font-bold text-slate-600">{m.name.charAt(0)}</span>
                <div><div className="font-medium text-slate-800">{m.name}</div><div className="text-xs text-slate-400">{m.email || "-"}</div></div>
              </div>
              <div className="flex items-center gap-2">
                <select className="input py-1 text-sm" value={m.role} onChange={(e) => dispatch({ type: "UPDATE_TEAM_ROLE", innovatorId: me.id, memberId: m.id, role: e.target.value })}>
                  {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
                <Badge tone={roleTone[m.role] || "slate"}>{m.role}</Badge>
                <button className="btn-ghost p-1.5 text-red-500 hover:bg-red-50" onClick={() => dispatch({ type: "REMOVE_TEAM_MEMBER", innovatorId: me.id, memberId: m.id })}><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8">
        <h2 className="font-bold text-navy mb-3">Showcase</h2>
        <div className="card p-6"><ProfileShowcase innovator={me} editable={true} /></div>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add team member"
        footer={<><button className="btn-ghost" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn-primary" onClick={addMember}>Add</button></>}>
        <div className="space-y-3">
          <div><label className="label">Name</label><input className="input" value={member.name} onChange={(e) => setMember({ ...member, name: e.target.value })} /></div>
          <div><label className="label">Email (optional)</label><input className="input" value={member.email} onChange={(e) => setMember({ ...member, email: e.target.value })} /></div>
          <div><label className="label">Role</label><select className="input" value={member.role} onChange={(e) => setMember({ ...member, role: e.target.value })}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select></div>
        </div>
      </Modal>
    </div>
  );
}

function Row({ label, value, full }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <span className="text-xs font-semibold text-slate-400">{label}</span>
      <div className="text-slate-700 mt-0.5">{value || "-"}</div>
    </div>
  );
}

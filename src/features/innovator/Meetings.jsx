import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore, selectors } from "../../store/store";
import { PageHeader, Badge, Modal, EmptyState } from "../../components/ui";
import { fmtDate, fmtDateTime } from "../../lib/helpers";
import { Video, Plus, Calendar, Clock, Users2, Trash2, Zap, X, Check, Search } from "lucide-react";

export default function Meetings() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const me = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ title: "", when: "", agenda: "", attendees: [], externalInput: "", externals: [] });

  if (!me) return <EmptyState title="No profile" />;
  if (me.status !== "approved") return <EmptyState title="Locked until approved" hint="Meetings are available to approved members." />;

  const myMeetings = (state.meetings || []).filter((m) => m.hostId === me.id || (m.attendees || []).includes(me.id))
    .sort((a, b) => new Date(a.when || a.createdAt) - new Date(b.when || b.createdAt));
  const now = new Date();
  const upcoming = myMeetings.filter((m) => !m.when || new Date(m.when) >= now);
  const past = myMeetings.filter((m) => m.when && new Date(m.when) < now);

  const others = state.innovators.filter((i) => i.status === "approved" && i.id !== me.id);
  const found = others.filter((o) => o.name.toLowerCase().includes(q.toLowerCase()));
  const nameOf = (id) => state.innovators.find((i) => i.id === id)?.name || id;

  const toggleAttendee = (id) => setForm((f) => ({ ...f, attendees: f.attendees.includes(id) ? f.attendees.filter((x) => x !== id) : [...f.attendees, id] }));
  const addExternal = () => { const v = form.externalInput.trim(); if (!v) return; setForm((f) => ({ ...f, externals: [...f.externals, v], externalInput: "" })); };

  const schedule = () => {
    if (!form.title.trim()) return;
    dispatch({ type: "CREATE_MEETING", hostId: me.id, title: form.title.trim(), when: form.when, agenda: form.agenda, attendees: form.attendees, externals: form.externals, instant: false });
    setForm({ title: "", when: "", agenda: "", attendees: [], externalInput: "", externals: [] }); setOpen(false);
  };

  const instantCall = () => {
    const id = "mtg_" + Math.random().toString(36).slice(2, 8);
    dispatch({ type: "CREATE_MEETING", hostId: me.id, title: `Instant call - ${me.name}`, when: new Date().toISOString(), agenda: "", attendees: [], externals: [], instant: true });
    // navigate to room of the newest meeting (find after dispatch via deterministic title is messy; just go to list and use most recent)
    navigate("/innovator/meetings");
  };

  const MeetingCard = ({ m }) => (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-semibold text-slate-800 flex items-center gap-2">{m.instant && <Zap size={15} className="text-accent" />}{m.title}</div>
          {m.when && <div className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Calendar size={12} /> {fmtDateTime(m.when)}</div>}
          {m.agenda && <p className="text-sm text-slate-500 mt-2">{m.agenda}</p>}
          <div className="text-xs text-slate-400 mt-2 flex items-center gap-1"><Users2 size={12} /> {[me.id === m.hostId ? "You (host)" : nameOf(m.hostId), ...(m.attendees || []).map(nameOf), ...(m.externals || [])].join(", ")}</div>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <button className="btn-primary px-3 py-1.5 text-sm" onClick={() => navigate(`/innovator/meetings/${m.id}/room`)}><Video size={15} /> Join</button>
          {m.hostId === me.id && <button className="btn-ghost p-1 text-red-500 hover:bg-red-50" onClick={() => dispatch({ type: "CANCEL_MEETING", meetingId: m.id })}><Trash2 size={14} /></button>}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader title="Meetings" subtitle="Schedule meetings, start instant calls, and meet with your team or external partners."
        actions={<div className="flex gap-2">
          <button className="btn-accent" onClick={instantCall}><Zap size={16} /> Instant call</button>
          <button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Meeting</button>
        </div>} />

      <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Clock size={16} /> Upcoming</h2>
      {upcoming.length === 0 ? <EmptyState icon={Calendar} title="No upcoming meetings" hint="Schedule a meeting or start an instant call." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Meeting</button>} /> : (
        <div className="grid md:grid-cols-2 gap-4 mb-8">{upcoming.map((m) => <MeetingCard key={m.id} m={m} />)}</div>
      )}

      {past.length > 0 && (<>
        <h2 className="font-bold text-navy mb-3 mt-6">Past</h2>
        <div className="grid md:grid-cols-2 gap-4 opacity-75">{past.map((m) => <MeetingCard key={m.id} m={m} />)}</div>
      </>)}

      <Modal open={open} onClose={() => setOpen(false)} title="Schedule a meeting"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={schedule}>Schedule</button></>}>
        <div className="space-y-4">
          <div><label className="label">Title</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Project kickoff" /></div>
          <div><label className="label">Date & time</label><input type="datetime-local" className="input" value={form.when} onChange={(e) => setForm({ ...form, when: e.target.value })} /></div>
          <div><label className="label">Agenda</label><textarea className="input" rows={2} value={form.agenda} onChange={(e) => setForm({ ...form, agenda: e.target.value })} /></div>
          <div>
            <label className="label">Invite innovators (national)</label>
            <div className="relative mb-2"><Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input className="input pl-8 py-1.5 text-sm" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name…" /></div>
            <div className="max-h-32 overflow-y-auto border border-slate-200 rounded-lg divide-y divide-slate-100">
              {found.slice(0, 20).map((o) => (
                <button key={o.id} type="button" onClick={() => toggleAttendee(o.id)} className="w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-slate-50">
                  <span>{o.name} <span className="text-xs text-slate-400">· {state.hubs.find((h) => h.id === o.hubId)?.name}</span></span>
                  {form.attendees.includes(o.id) ? <Check size={15} className="text-green-600" /> : <Plus size={14} className="text-slate-400" />}
                </button>
              ))}
            </div>
            {form.attendees.length > 0 && <div className="flex flex-wrap gap-1.5 mt-2">{form.attendees.map((id) => <span key={id} className="text-xs bg-navy-50 text-navy rounded-[2px] pl-2.5 pr-1.5 py-1 inline-flex items-center gap-1">{nameOf(id)}<button onClick={() => toggleAttendee(id)}>&times;</button></span>)}</div>}
          </div>
          <div>
            <label className="label">External attendees (email)</label>
            <div className="flex gap-2"><input className="input" value={form.externalInput} onChange={(e) => setForm({ ...form, externalInput: e.target.value })} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addExternal())} placeholder="email@example.com" /><button className="btn-outline" onClick={addExternal}>Add</button></div>
            {form.externals.length > 0 && <div className="flex flex-wrap gap-1.5 mt-2">{form.externals.map((x) => <span key={x} className="text-xs bg-slate-100 text-slate-700 rounded-[2px] pl-2.5 pr-1.5 py-1 inline-flex items-center gap-1">{x}<button onClick={() => setForm((f) => ({ ...f, externals: f.externals.filter((e) => e !== x) }))}>&times;</button></span>)}</div>}
          </div>
        </div>
      </Modal>
    </div>
  );
}

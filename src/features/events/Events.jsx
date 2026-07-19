import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Status, Badge, Modal, EmptyState } from "../../components/ui";
import { fmtDate } from "../../lib/helpers";
import { CalendarDays, Plus, MapPin, Clock, Users, Video, CheckCircle2 } from "lucide-react";

const TYPES = ["Workshop", "Seminar", "Training", "Bootcamp", "Demo Day", "Networking"];
const typeTone = { Workshop: "info", Seminar: "slate", Training: "green", Bootcamp: "amber", "Demo Day": "info", Networking: "amber" };

export default function Events() {
  const { state, dispatch } = useStore();
  const acct = selectors.currentAccount(state);
  const role = state.session?.role || state.role;
  const isHub = role === "hub";
  const innovator = state.innovators.find((i) => i.id === acct?.innovatorId);
  const hubId = isHub ? acct?.hubId : innovator?.hubId;
  const hub = state.hubs.find((h) => h.id === hubId);
  const myId = innovator?.id;

  const events = (state.events || []).filter((e) => e.hubId === hubId)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const upcoming = events.filter((e) => e.status !== "completed");
  const past = events.filter((e) => e.status === "completed");

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", type: "Workshop", date: "", time: "09:00", mode: "In-person", venue: "", capacity: 30, description: "" });

  const create = () => {
    if (!form.title.trim() || !form.date) return;
    dispatch({ type: "ADD", collection: "events", prefix: "ev", item: {
      hubId, title: form.title.trim(), type: form.type, date: form.date, time: form.time, mode: form.mode,
      venue: form.venue.trim() || "To be confirmed", capacity: Number(form.capacity) || 0,
      registrations: [], status: "upcoming", host: acct?.name || hub?.name || "Hub", description: form.description.trim(),
    } });
    setForm({ title: "", type: "Workshop", date: "", time: "09:00", mode: "In-person", venue: "", capacity: 30, description: "" });
    setOpen(false);
  };

  const registered = (e) => myId && (e.registrations || []).includes(myId);
  const toggleRegister = (e) => {
    dispatch({ type: registered(e) ? "WITHDRAW_FROM" : "APPLY_TO", collection: "events", id: e.id, field: "registrations", value: myId });
  };

  const myCount = myId ? events.filter((e) => (e.registrations || []).includes(myId)).length : 0;

  const Card = ({ e }) => (
    <div className="card p-5 flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold text-ink">{e.title}</div>
          <div className="text-xs text-muted mt-0.5">Hosted by {e.host}</div>
        </div>
        <Badge tone={typeTone[e.type] || "slate"}>{e.type}</Badge>
      </div>
      <p className="text-sm text-secondary mt-2 leading-relaxed flex-1">{e.description}</p>
      <div className="mt-3 space-y-1 text-xs text-secondary">
        <div className="flex items-center gap-1.5"><CalendarDays size={13} /> {fmtDate(e.date)} · <Clock size={12} /> {e.time}</div>
        <div className="flex items-center gap-1.5">{e.mode === "Virtual" ? <Video size={13} /> : <MapPin size={13} />} {e.mode} · {e.venue}</div>
        <div className="flex items-center gap-1.5"><Users size={13} /> {(e.registrations || []).length}/{e.capacity} registered</div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <Status value={e.status} />
        {isHub ? (
          (e.registrations || []).length > 0 && <span className="text-xs text-muted">{(e.registrations || []).length} registered</span>
        ) : e.status !== "completed" ? (
          registered(e)
            ? <button className="btn-neutral btn-sm" onClick={() => toggleRegister(e)}><CheckCircle2 size={14} /> Registered</button>
            : <button className="btn-primary btn-sm" onClick={() => toggleRegister(e)} disabled={(e.registrations || []).length >= e.capacity}>{(e.registrations || []).length >= e.capacity ? "Full" : "Register"}</button>
        ) : null}
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader title="Events"
        subtitle={isHub ? `Workshops, seminars and demo days hosted by ${hub?.name}.` : `Events hosted by ${hub?.name}. Register to attend.`}
        actions={isHub ? <button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Event</button> : null} />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Upcoming events" value={upcoming.length} icon={CalendarDays} />
        <StatCard label="Past events" value={past.length} icon={CalendarDays} />
        <StatCard label={isHub ? "Total registrations" : "My registrations"} value={isHub ? events.reduce((n, e) => n + (e.registrations || []).length, 0) : myCount} icon={Users} tone="accent" />
      </div>

      {events.length === 0 ? <EmptyState icon={CalendarDays} title="No events yet" hint={isHub ? "Create your first event for hub members." : "There are no events scheduled right now. Check back soon."} action={isHub ? <button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Event</button> : null} /> : (
        <>
          <h2 className="font-bold text-navy mb-3">Upcoming</h2>
          {upcoming.length === 0 ? <p className="text-sm text-muted mb-8">No upcoming events.</p> : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">{upcoming.map((e) => <Card key={e.id} e={e} />)}</div>
          )}
          {past.length > 0 && <>
            <h2 className="font-bold text-navy mb-3">Past</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{past.map((e) => <Card key={e.id} e={e} />)}</div>
          </>}
        </>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New event"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={create}>Create Event</button></>}>
        <div className="space-y-3">
          <div><label className="label">Title</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Grant Writing Bootcamp" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Type</label><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div><label className="label">Mode</label><select className="input" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}><option>In-person</option><option>Virtual</option><option>Hybrid</option></select></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Date</label><input type="date" className="input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></div>
            <div><label className="label">Time</label><input type="time" className="input" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Venue</label><input className="input" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} placeholder="e.g. Central Hub Training Room" /></div>
            <div><label className="label">Capacity</label><input type="number" min="1" className="input" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} /></div>
          </div>
          <div><label className="label">Description</label><textarea className="input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        </div>
      </Modal>
    </div>
  );
}

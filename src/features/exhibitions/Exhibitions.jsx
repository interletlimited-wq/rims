import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Status, Badge, Modal, EmptyState } from "../../components/ui";
import { fmtDate } from "../../lib/helpers";
import { Presentation, Plus, MapPin, Users, Eye, Star, ArrowLeft, CalendarDays, Store, CheckCircle2, Tag } from "lucide-react";

const TYPES = ["Physical Exhibition", "Virtual Expo", "Innovation Showroom"];
const typeTone = { "Physical Exhibition": "info", "Virtual Expo": "green", "Innovation Showroom": "amber" };
const daysBetween = (a, b) => Math.max(1, Math.round((new Date(b) - new Date(a)) / 86400000) + 1);

export default function Exhibitions() {
  const { state, dispatch } = useStore();
  const acct = selectors.currentAccount(state);
  const role = state.session?.role || state.role;
  const isHub = role === "hub";
  const innovator = state.innovators.find((i) => i.id === acct?.innovatorId);
  const myId = innovator?.id;

  const exhibitions = (state.exhibitions || []).slice().sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  const [selectedId, setSelectedId] = useState(null);
  const selected = exhibitions.find((e) => e.id === selectedId);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", theme: "", type: "Physical Exhibition", startDate: "", endDate: "", mode: "In-person", venue: "", categories: "" });

  const create = () => {
    if (!form.title.trim() || !form.startDate) return;
    dispatch({ type: "ADD", collection: "exhibitions", prefix: "exh", item: {
      title: form.title.trim(), theme: form.theme.trim(), type: form.type, status: "upcoming",
      startDate: form.startDate, endDate: form.endDate || form.startDate, mode: form.mode,
      venue: form.venue.trim() || "To be confirmed", host: acct?.name || "Hub", hubId: acct?.hubId || null,
      categories: form.categories.split(",").map((c) => c.trim()).filter(Boolean),
      visitors: 0, interestedInnovators: [], exhibitors: [], highlights: [], description: "",
    } });
    setForm({ title: "", theme: "", type: "Physical Exhibition", startDate: "", endDate: "", mode: "In-person", venue: "", categories: "" });
    setOpen(false);
  };

  const interested = (e) => myId && (e.interestedInnovators || []).includes(myId);
  const toggleInterest = (e) => dispatch({ type: interested(e) ? "WITHDRAW_FROM" : "APPLY_TO", collection: "exhibitions", id: e.id, field: "interestedInnovators", value: myId });

  /* ---------------- Detail view ---------------- */
  if (selected) {
    const e = selected;
    return (
      <div>
        <button onClick={() => setSelectedId(null)} className="inline-flex items-center gap-1 text-sm text-secondary hover:text-navy mb-3"><ArrowLeft size={15} /> Back to Exhibitions</button>
        <div className="card p-6 mb-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge tone={typeTone[e.type] || "slate"}>{e.type}</Badge>
                <Status value={e.status} />
              </div>
              <h1 className="font-display text-2xl font-semibold text-navy mt-2">{e.title}</h1>
              <p className="text-secondary mt-1">{e.theme}</p>
            </div>
            {!isHub && myId && (
              interested(e)
                ? <button className="btn-neutral" onClick={() => toggleInterest(e)}><CheckCircle2 size={16} /> Exhibiting</button>
                : <button className="btn-primary" onClick={() => toggleInterest(e)}><Store size={16} /> Exhibit here</button>
            )}
          </div>
          <p className="text-sm text-secondary mt-4 leading-relaxed max-w-3xl">{e.description}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5 text-sm">
            <div><div className="text-xs font-semibold text-muted">Dates</div><div className="text-ink mt-0.5 flex items-center gap-1.5"><CalendarDays size={14} /> {fmtDate(e.startDate)} - {fmtDate(e.endDate)}</div></div>
            <div><div className="text-xs font-semibold text-muted">Venue</div><div className="text-ink mt-0.5 flex items-center gap-1.5"><MapPin size={14} /> {e.venue}</div></div>
            <div><div className="text-xs font-semibold text-muted">Mode</div><div className="text-ink mt-0.5">{e.mode}</div></div>
            <div><div className="text-xs font-semibold text-muted">Host</div><div className="text-ink mt-0.5">{e.host}</div></div>
          </div>
          {e.categories?.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
              <Tag size={14} className="text-muted" />
              {e.categories.map((c) => <Badge key={c} tone="info">{c}</Badge>)}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard label="Exhibitors" value={(e.exhibitors || []).length} icon={Store} />
          <StatCard label="Visitors" value={(e.visitors || 0).toLocaleString("en-GB")} icon={Eye} />
          <StatCard label="Categories" value={(e.categories || []).length} icon={Tag} />
          <StatCard label="Duration (days)" value={daysBetween(e.startDate, e.endDate)} icon={CalendarDays} tone="accent" />
        </div>

        <h2 className="font-bold text-navy mb-3">Exhibitors</h2>
        {(e.exhibitors || []).length === 0 ? <p className="text-sm text-muted mb-8">No exhibitors registered yet.</p> : (
          <div className="card overflow-x-auto mb-8">
            <table className="table-rims">
              <thead>
                <tr>
                  <th style={{ textAlign: "left" }}>Exhibitor</th>
                  <th style={{ textAlign: "left" }}>Project</th>
                  <th style={{ textAlign: "left" }}>Category</th>
                  <th style={{ textAlign: "left" }}>Booth</th>
                </tr>
              </thead>
              <tbody>
                {e.exhibitors.map((x, i) => (
                  <tr key={i}>
                    <td className="font-semibold text-ink">{x.name}</td>
                    <td className="text-secondary">{x.project}</td>
                    <td><Badge tone="info">{x.category}</Badge></td>
                    <td className="text-secondary">{x.booth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {(e.highlights || []).length > 0 && <>
          <h2 className="font-bold text-navy mb-3">Highlights</h2>
          <div className="card p-5">
            <ul className="space-y-2">
              {e.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-ink"><Star size={16} className="text-accent mt-0.5 shrink-0" /> <span>{h}</span></li>
              ))}
            </ul>
          </div>
        </>}
      </div>
    );
  }

  /* ---------------- List view ---------------- */
  const live = exhibitions.filter((e) => e.status === "live").length;
  const upcoming = exhibitions.filter((e) => e.status === "upcoming").length;
  const totalExhibitors = exhibitions.reduce((n, e) => n + (e.exhibitors || []).length, 0);

  return (
    <div>
      <PageHeader title="Exhibitions & Showcase"
        subtitle={isHub ? "Virtual expos, physical exhibitions and innovation showrooms across the ecosystem." : "Discover expos and showrooms, and put your innovation in front of industry, investors and the public."}
        actions={isHub ? <button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Exhibition</button> : null} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Exhibitions" value={exhibitions.length} icon={Presentation} />
        <StatCard label="Live now" value={live} icon={Eye} />
        <StatCard label="Upcoming" value={upcoming} icon={CalendarDays} />
        <StatCard label="Total exhibitors" value={totalExhibitors} icon={Store} tone="accent" />
      </div>

      {exhibitions.length === 0 ? <EmptyState icon={Presentation} title="No exhibitions yet" hint={isHub ? "Create your first expo or showroom." : "No exhibitions are scheduled right now. Check back soon."} /> : (
        <div className="grid md:grid-cols-2 gap-4">
          {exhibitions.map((e) => (
            <button key={e.id} onClick={() => setSelectedId(e.id)} className="card p-5 text-left hover:border-navy transition flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-ink">{e.title}</div>
                  <div className="text-xs text-muted mt-0.5">{e.theme}</div>
                </div>
                <Status value={e.status} />
              </div>
              <p className="text-sm text-secondary mt-2 leading-relaxed flex-1">{e.description}</p>
              <div className="mt-3 space-y-1 text-xs text-secondary">
                <div className="flex items-center gap-1.5"><CalendarDays size={13} /> {fmtDate(e.startDate)} - {fmtDate(e.endDate)}</div>
                <div className="flex items-center gap-1.5"><MapPin size={13} /> {e.mode} · {e.venue}</div>
                <div className="flex items-center gap-3"><span className="inline-flex items-center gap-1"><Store size={13} /> {(e.exhibitors || []).length} exhibitors</span><span className="inline-flex items-center gap-1"><Eye size={13} /> {(e.visitors || 0).toLocaleString("en-GB")} visitors</span></div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <Badge tone={typeTone[e.type] || "slate"}>{e.type}</Badge>
                <span className="text-xs font-semibold text-navy">View details -&gt;</span>
              </div>
            </button>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New exhibition"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={create}>Create</button></>}>
        <div className="space-y-3">
          <div><label className="label">Title</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Central Region Innovation Expo" /></div>
          <div><label className="label">Theme</label><input className="input" value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })} placeholder="e.g. Innovation for Development" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Type</label><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div><label className="label">Mode</label><select className="input" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}><option>In-person</option><option>Virtual</option><option>Hybrid</option></select></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Start date</label><input type="date" className="input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
            <div><label className="label">End date</label><input type="date" className="input" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
          </div>
          <div><label className="label">Venue</label><input className="input" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} placeholder="e.g. UMA Showgrounds, Lugogo" /></div>
          <div><label className="label">Categories (comma-separated)</label><input className="input" value={form.categories} onChange={(e) => setForm({ ...form, categories: e.target.value })} placeholder="e.g. Health, Engineering, ICT" /></div>
        </div>
      </Modal>
    </div>
  );
}

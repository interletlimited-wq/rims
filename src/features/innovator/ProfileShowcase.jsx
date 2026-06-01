import { useState } from "react";
import { useStore } from "../../store/store";
import { Modal } from "../../components/ui";
import { Plus, Trash2, Briefcase, TrendingUp, Factory, Cpu, FlaskConical, Users } from "lucide-react";

const ENTRY_FIELDS = [
  { key: "projectsDone", label: "Projects Done", icon: Briefcase },
  { key: "impact", label: "Innovation Impact", icon: TrendingUp },
];
const TAG_FIELDS = [
  { key: "industries", label: "Industries", icon: Factory },
  { key: "technologies", label: "Technologies Used", icon: Cpu },
  { key: "researchAreas", label: "Research Areas", icon: FlaskConical },
  { key: "clients", label: "Clients", icon: Users },
];

export default function ProfileShowcase({ innovator, editable }) {
  const { dispatch } = useStore();
  const sc = innovator.showcase || {};
  const [modal, setModal] = useState(null);
  const [entry, setEntry] = useState({ title: "", description: "" });
  const [tagInput, setTagInput] = useState({});

  const addEntry = () => {
    if (!entry.title.trim()) return;
    dispatch({ type: "SHOWCASE_ADD_ENTRY", innovatorId: innovator.id, field: modal.field, entry: { title: entry.title.trim(), description: entry.description.trim() } });
    setEntry({ title: "", description: "" }); setModal(null);
  };
  const removeEntry = (field, id) => dispatch({ type: "SHOWCASE_REMOVE_ENTRY", innovatorId: innovator.id, field, entryId: id });
  const addTag = (field) => {
    const v = (tagInput[field] || "").trim();
    if (!v) return;
    dispatch({ type: "SHOWCASE_SET_TAGS", innovatorId: innovator.id, field, tags: [...(sc[field] || []), v] });
    setTagInput({ ...tagInput, [field]: "" });
  };
  const removeTag = (field, t) => dispatch({ type: "SHOWCASE_SET_TAGS", innovatorId: innovator.id, field, tags: (sc[field] || []).filter((x) => x !== t) });

  const hasAny = ENTRY_FIELDS.some((f) => (sc[f.key] || []).length) || TAG_FIELDS.some((f) => (sc[f.key] || []).length);
  if (!editable && !hasAny) return <p className="text-sm text-slate-400">No showcase information yet.</p>;

  const EntrySection = ({ f }) => {
    const list = sc[f.key] || [];
    if (!editable && list.length === 0) return null;
    return (
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-navy flex items-center gap-2 text-sm"><f.icon size={15} /> {f.label}</h3>
          {editable && <button className="btn-outline px-2 py-1 text-xs" onClick={() => { setModal({ field: f.key, label: f.label }); setEntry({ title: "", description: "" }); }}><Plus size={12} /> Add</button>}
        </div>
        {list.length === 0 ? <p className="text-sm text-slate-400">None yet.</p> : (
          <div className="space-y-2">
            {list.map((e) => (
              <div key={e.id} className="rounded-lg border border-slate-200 p-3 flex items-start justify-between gap-2">
                <div><div className="font-medium text-slate-800 text-sm">{e.title}</div>{e.description && <p className="text-sm text-slate-500 mt-0.5">{e.description}</p>}</div>
                {editable && <button className="btn-ghost p-1 text-red-500 hover:bg-red-50 shrink-0" onClick={() => removeEntry(f.key, e.id)}><Trash2 size={13} /></button>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const TagSection = ({ f }) => {
    const tags = sc[f.key] || [];
    if (!editable && tags.length === 0) return null;
    return (
      <div>
        <h3 className="font-semibold text-navy flex items-center gap-2 mb-2 text-sm"><f.icon size={15} /> {f.label}</h3>
        <div className="flex flex-wrap gap-1.5 items-center">
          {tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-700 rounded-full pl-2.5 pr-1.5 py-1">
              {t}{editable && <button onClick={() => removeTag(f.key, t)} className="text-slate-400 hover:text-red-500">&times;</button>}
            </span>
          ))}
          {tags.length === 0 && !editable && <span className="text-sm text-slate-400">None</span>}
          {editable && (
            <span className="inline-flex gap-1">
              <input className="input py-1 text-sm w-36" placeholder={`Add…`} value={tagInput[f.key] || ""} onChange={(e) => setTagInput({ ...tagInput, [f.key]: e.target.value })} onKeyDown={(e) => e.key === "Enter" && addTag(f.key)} />
              <button className="btn-outline px-2 py-1 text-xs" onClick={() => addTag(f.key)}><Plus size={12} /></button>
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* structured entries - 2 columns */}
      <div className="grid md:grid-cols-2 gap-6">
        {ENTRY_FIELDS.map((f) => <EntrySection key={f.key} f={f} />)}
      </div>
      {/* tag sections - 2 columns */}
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-5 pt-2 border-t border-slate-100">
        {TAG_FIELDS.map((f) => <TagSection key={f.key} f={f} />)}
      </div>

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal ? `Add - ${modal.label}` : ""}
        footer={<><button className="btn-outline" onClick={() => setModal(null)}>Cancel</button><button className="btn-primary" onClick={addEntry}>Add</button></>}>
        <div className="space-y-3">
          <div><label className="label">Title</label><input className="input" value={entry.title} onChange={(e) => setEntry({ ...entry, title: e.target.value })} /></div>
          <div><label className="label">Description</label><textarea className="input" rows={3} value={entry.description} onChange={(e) => setEntry({ ...entry, description: e.target.value })} /></div>
        </div>
      </Modal>
    </div>
  );
}

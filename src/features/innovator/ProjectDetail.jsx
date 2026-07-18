import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore, selectors } from "../../store/store";
import { PageHeader, Badge, Modal, EmptyState } from "../../components/ui";
import { titleCase, fmtDate } from "../../lib/helpers";
import { ArrowLeft, FileText, Plus, Trash2, Lock, Unlock, ShieldCheck } from "lucide-react";

const FILE_TYPES = ["PDF", "Document", "Spreadsheet", "Image", "Slide deck", "Other"];

export default function ProjectDetail() {
  const { projectId } = useParams();
  const { state, dispatch } = useStore();
  const me = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
  const project = state.projects.find((p) => p.id === projectId);
  const [addOpen, setAddOpen] = useState(false);
  const [file, setFile] = useState({ name: "", type: "PDF", size: "120 KB" });
  const [encrypting, setEncrypting] = useState(null); // doc being encrypted
  const [unlocking, setUnlocking] = useState(null);    // doc being unlocked
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  if (!project) return <EmptyState title="Project not found" action={<Link to="/innovator/projects" className="btn-primary">Back to Projects</Link>} />;

  const docs = (state.documents || []).filter((d) => d.projectId === project.id);

  const addDoc = () => {
    if (!file.name.trim()) return;
    dispatch({ type: "ADD_DOCUMENT", projectId: project.id, name: file.name.trim(), fileType: file.type, size: file.size });
    setFile({ name: "", type: "PDF", size: "120 KB" }); setAddOpen(false);
  };
  const doEncrypt = () => {
    if (!pass.trim()) { setErr("Enter a passphrase."); return; }
    dispatch({ type: "ENCRYPT_DOCUMENT", docId: encrypting.id, passphrase: pass });
    setPass(""); setErr(""); setEncrypting(null);
  };
  const doUnlock = () => {
    if (pass !== unlocking.passphrase) { setErr("Incorrect passphrase."); return; }
    dispatch({ type: "DECRYPT_DOCUMENT", docId: unlocking.id, passphrase: pass });
    setPass(""); setErr(""); setUnlocking(null);
  };

  return (
    <div className="max-w-4xl">
      <Link to="/innovator/projects" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-navy mb-3"><ArrowLeft size={15} /> Back to Projects</Link>
      <PageHeader title={project.title}
        actions={<div className="flex gap-1.5"><Badge tone="info">{titleCase(project.kind)}</Badge><Badge tone="slate">{project.discipline}</Badge></div>} />

      <div className="card p-5 mb-6">
        <p className="text-slate-600">{project.summary}</p>
        <div className="mt-3 flex items-center gap-2 text-xs">
          <span className="text-slate-400">Progress:</span><Badge tone={project.progress === "complete" ? "green" : "amber"}>{titleCase(project.progress)}</Badge>
          <span className="text-slate-300">|</span><span className="text-slate-500">Team: {(project.team || []).join(", ") || "-"}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-navy flex items-center gap-2"><FileText size={18} /> Documents & Resources</h2>
        <button className="btn-primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Document</button>
      </div>

      {docs.length === 0 ? <EmptyState icon={FileText} title="No documents yet" hint="Add project documents and resources here." action={<button className="btn-primary" onClick={() => setAddOpen(true)}><Plus size={16} /> Add Document</button>} /> : (
        <div className="card divide-y divide-slate-100">
          {docs.map((d) => (
            <div key={d.id} className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`h-10 w-10 rounded-lg grid place-items-center shrink-0 ${d.encrypted ? "bg-amber-50 text-amber-600" : "bg-navy-50 text-navy"}`}>
                  {d.encrypted ? <Lock size={18} /> : <FileText size={18} />}
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-slate-800 truncate">{d.encrypted ? "🔒 Encrypted document" : d.name}</div>
                  <div className="text-xs text-slate-400">{d.encrypted ? "Locked - unlock to view details" : `${d.type} · ${d.size} · ${fmtDate(d.uploadedAt)}`}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {d.encrypted ? (
                  <button className="btn-outline px-2.5 py-1.5 text-xs" onClick={() => { setUnlocking(d); setPass(""); setErr(""); }}><Unlock size={13} /> Unlock</button>
                ) : (
                  <button className="btn-outline px-2.5 py-1.5 text-xs" onClick={() => { setEncrypting(d); setPass(""); setErr(""); }}><Lock size={13} /> Encrypt</button>
                )}
                <button className="btn-ghost p-1.5 text-red-500 hover:bg-red-50" onClick={() => dispatch({ type: "REMOVE_DOCUMENT", docId: d.id })}><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-slate-400 mt-3 flex items-center gap-1"><ShieldCheck size={13} /> Encryption is simulated for this demo (no real cryptography).</p>

      {/* Add document */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add document"
        footer={<><button className="btn-ghost" onClick={() => setAddOpen(false)}>Cancel</button><button className="btn-primary" onClick={addDoc}>Add</button></>}>
        <div className="space-y-3">
          <div><label className="label">File name</label><input className="input" value={file.name} onChange={(e) => setFile({ ...file, name: e.target.value })} placeholder="e.g. Technical_Spec.pdf" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Type</label><select className="input" value={file.type} onChange={(e) => setFile({ ...file, type: e.target.value })}>{FILE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div><label className="label">Size</label><input className="input" value={file.size} onChange={(e) => setFile({ ...file, size: e.target.value })} /></div>
          </div>
          <p className="text-xs text-slate-400">In this demo, documents are represented by their metadata (no actual file upload).</p>
        </div>
      </Modal>

      {/* Encrypt */}
      <Modal open={!!encrypting} onClose={() => setEncrypting(null)} title="Encrypt document"
        footer={<><button className="btn-ghost" onClick={() => setEncrypting(null)}>Cancel</button><button className="btn-accent" onClick={doEncrypt}><Lock size={15} /> Encrypt</button></>}>
        <p className="text-sm text-slate-600 mb-3">Set a passphrase to lock <strong>{encrypting?.name}</strong>. You'll need it to unlock later.</p>
        <label className="label">Passphrase</label>
        <input type="password" className="input" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Choose a passphrase" />
        {err && <p className="text-xs text-red-600 mt-1">{err}</p>}
      </Modal>

      {/* Unlock */}
      <Modal open={!!unlocking} onClose={() => setUnlocking(null)} title="Unlock document"
        footer={<><button className="btn-ghost" onClick={() => setUnlocking(null)}>Cancel</button><button className="btn-primary" onClick={doUnlock}><Unlock size={15} /> Unlock</button></>}>
        <p className="text-sm text-slate-600 mb-3">Enter the passphrase to unlock this document.</p>
        <label className="label">Passphrase</label>
        <input type="password" className="input" value={pass} onChange={(e) => setPass(e.target.value)} />
        {err && <p className="text-xs text-red-600 mt-1">{err}</p>}
        <p className="text-xs text-slate-400 mt-2">Demo hint: the seeded locked file uses <span className="font-mono">demo123</span>.</p>
      </Modal>
    </div>
  );
}

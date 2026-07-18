import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, Badge, Modal, EmptyState } from "../../components/ui";
import { fmtDate } from "../../lib/helpers";
import { MessagesSquare, Plus, ArrowLeft, Send, Lock } from "lucide-react";

export default function Forum() {
  const { state, dispatch } = useStore();
  const me = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
  const [openNew, setOpenNew] = useState(false);
  const [form, setForm] = useState({ title: "", body: "" });
  const [activeId, setActiveId] = useState(null);
  const [reply, setReply] = useState("");

  if (!me) return <EmptyState title="No profile" />;
  if (me.status !== "approved") {
    return <EmptyState title="Forum is members-only" hint="This private forum is open only to approved members of your hub." action={<span className="inline-flex items-center gap-1 text-slate-400 text-sm"><Lock size={14} /> Awaiting approval</span>} />;
  }

  const hub = state.hubs.find((h) => h.id === me.hubId);
  const threads = (state.forumThreads || []).filter((t) => t.hubId === me.hubId).sort((a, b) => new Date(b.ts) - new Date(a.ts));
  const active = threads.find((t) => t.id === activeId);
  const replies = (state.forumReplies || []).filter((r) => r.threadId === activeId).sort((a, b) => new Date(a.ts) - new Date(b.ts));

  const create = () => {
    if (!form.title.trim() || !form.body.trim()) return;
    dispatch({ type: "CREATE_FORUM_THREAD", hubId: me.hubId, title: form.title.trim(), body: form.body.trim(), authorId: me.id, authorName: me.name });
    setForm({ title: "", body: "" }); setOpenNew(false);
  };
  const postReply = () => {
    if (!reply.trim()) return;
    dispatch({ type: "ADD_FORUM_REPLY", threadId: activeId, authorId: me.id, authorName: me.name, body: reply.trim() });
    setReply("");
  };

  // thread detail
  if (active) {
    return (
      <div className="max-w-3xl">
        <button onClick={() => setActiveId(null)} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-navy mb-3"><ArrowLeft size={15} /> Back to Forum</button>
        <div className="card p-5">
          <h1 className="font-display text-2xl font-semibold text-navy">{active.title}</h1>
          <div className="text-xs text-slate-400 mt-1">{active.authorName} · {fmtDate(active.ts)}</div>
          <p className="text-slate-700 mt-3">{active.body}</p>
        </div>
        <h2 className="font-bold text-navy mt-6 mb-3">{replies.length} {replies.length === 1 ? "reply" : "replies"}</h2>
        <div className="space-y-3">
          {replies.map((r) => (
            <div key={r.id} className="card p-4">
              <div className="text-sm text-slate-700">{r.body}</div>
              <div className="text-xs text-slate-400 mt-2">{r.authorName} · {fmtDate(r.ts)}</div>
            </div>
          ))}
        </div>
        <div className="card p-3 mt-4 flex gap-2">
          <input className="input flex-1" value={reply} onChange={(e) => setReply(e.target.value)} onKeyDown={(e) => e.key === "Enter" && postReply()} placeholder="Write a reply…" />
          <button className="btn-primary" onClick={postReply}><Send size={16} /></button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Hub Forum"
        subtitle={<span className="flex items-center gap-1"><Lock size={13} /> Private to approved members of {hub?.name}</span>}
        actions={<button className="btn-primary" onClick={() => setOpenNew(true)}><Plus size={16} /> New Topic</button>} />

      {threads.length === 0 ? <EmptyState icon={MessagesSquare} title="No topics yet" hint="Start the first discussion in your hub." action={<button className="btn-primary" onClick={() => setOpenNew(true)}><Plus size={16} /> New Topic</button>} /> : (
        <div className="space-y-3">
          {threads.map((t) => {
            const count = (state.forumReplies || []).filter((r) => r.threadId === t.id).length;
            return (
              <button key={t.id} onClick={() => setActiveId(t.id)} className="card p-5 w-full text-left hover:border-navy transition">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-navy-50 text-navy grid place-items-center shrink-0"><MessagesSquare size={18} /></div>
                    <div>
                      <div className="font-semibold text-slate-800">{t.title}</div>
                      <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">{t.body}</p>
                      <div className="text-xs text-slate-400 mt-1">{t.authorName} · {fmtDate(t.ts)}</div>
                    </div>
                  </div>
                  <Badge tone="slate">{count} {count === 1 ? "reply" : "replies"}</Badge>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <Modal open={openNew} onClose={() => setOpenNew(false)} title="New forum topic"
        footer={<><button className="btn-ghost" onClick={() => setOpenNew(false)}>Cancel</button><button className="btn-primary" onClick={create}>Post Topic</button></>}>
        <div className="space-y-3">
          <div><label className="label">Title</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="label">Message</label><textarea className="input" rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} /></div>
        </div>
      </Modal>
    </div>
  );
}

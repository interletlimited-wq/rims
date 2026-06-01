import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Badge, Modal, EmptyState } from "../../components/ui";
import { titleCase, fmtDate } from "../../lib/helpers";
import ApplicationDetail from "./ApplicationDetail";
import { Gavel, Eye, Check, X, FileText, CheckCircle2 } from "lucide-react";

export default function ManagerDecision() {
  const { state, dispatch } = useStore();
  const acct = selectors.currentAccount(state);
  const hub = state.hubs.find((h) => h.id === acct?.hubId);
  const [view, setView] = useState(null);
  const [comment, setComment] = useState("");

  if (!hub) return <EmptyState title="No hub linked" />;

  const pending = state.innovators.filter((i) => i.hubId === hub.id && i.workflowStage === "manager_decision");
  const decided = state.innovators.filter((i) => i.hubId === hub.id && ["approved", "rejected"].includes(i.workflowStage));
  const live = view ? state.innovators.find((i) => i.id === view.id) : null;

  const open = (inv) => { setView(inv); setComment(""); };
  const decide = (decision) => {
    if (!comment.trim()) return; // mandatory
    dispatch({ type: "MANAGER_DECISION", innovatorId: live.id, actor: acct.name, decision, comment });
    setView(null); setComment("");
  };

  return (
    <div>
      <PageHeader title="Final Approval" subtitle={`${hub.name} · Manager - final decision on applications consolidated by the committee chair.`} />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Awaiting your decision" value={pending.length} icon={Gavel} tone="accent" />
        <StatCard label="Approved" value={decided.filter((i) => i.status === "approved").length} icon={Check} />
        <StatCard label="Rejected" value={decided.filter((i) => i.status === "rejected").length} icon={X} />
      </div>

      <h2 className="font-bold text-navy mb-3">Awaiting final decision</h2>
      {pending.length === 0 ? <EmptyState title="Nothing awaiting decision" hint="Applications the chair forwards will appear here." /> : (
        <div className="card divide-y divide-slate-100 mb-8">
          {pending.map((inv) => (
            <div key={inv.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-medium text-slate-800">{inv.name}</div>
                <div className="text-sm text-slate-500">{inv.application?.innovationTitle}</div>
                <div className="text-xs text-slate-400 mt-1">Chair: {inv.review?.chairBy} · {inv.review?.votes?.filter((v) => v.decision === "recommend").length} recommend</div>
              </div>
              <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => open(inv)}><Eye size={14} /> Review & decide</button>
            </div>
          ))}
        </div>
      )}

      <h2 className="font-bold text-navy mb-3">Decided</h2>
      {decided.length === 0 ? <p className="text-sm text-slate-400">No decisions yet.</p> : (
        <div className="card divide-y divide-slate-100">
          {decided.map((inv) => (
            <div key={inv.id} className="p-4 flex items-center justify-between gap-4">
              <div><div className="font-medium text-slate-800">{inv.name}</div><div className="text-sm text-slate-500">{inv.application?.innovationTitle}</div></div>
              <Badge tone={inv.status === "approved" ? "green" : "red"}>{titleCase(inv.status)}</Badge>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!live} onClose={() => setView(null)} title="Final decision">
        {live && (
          <div className="space-y-5">
            <ApplicationDetail innovator={live} hub={hub} />

            {/* committee summary */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-accent mb-2">Committee outcome</div>
              <div className="rounded-lg border border-slate-200 p-3 space-y-2">
                <div className="text-sm"><span className="text-slate-400">Tally:</span> {(live.review?.votes || []).filter((v) => v.decision === "recommend").length} recommend / {(live.review?.votes || []).filter((v) => v.decision === "not_recommend").length} not recommend</div>
                {(live.review?.votes || []).map((v, i) => (
                  <div key={i} className="text-xs flex justify-between border-t border-slate-100 pt-1.5">
                    <span className="text-slate-600">{v.by}</span>
                    <span className={v.decision === "recommend" ? "text-green-600" : "text-red-600"}>{v.decision === "recommend" ? "Recommend" : "Not recommend"}</span>
                  </div>
                ))}
                {live.review?.minutes && (
                  <div className="border-t border-slate-100 pt-2">
                    <div className="text-xs font-semibold text-slate-500 flex items-center gap-1"><FileText size={12} /> Minutes ({live.review.minutesFile})</div>
                    <p className="text-xs text-slate-500 mt-1">{live.review.minutes}</p>
                  </div>
                )}
                {live.review?.chairNote && (
                  <div className="border-t border-slate-100 pt-2 text-xs"><span className="text-slate-400">Chair note:</span> {live.review.chairNote}</div>
                )}
              </div>
            </div>

            {/* decision */}
            <div className="rounded-lg border border-slate-200 p-3">
              <label className="label">Decision comment (required)</label>
              <textarea className="input" rows={2} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Record your reasoning…" />
              <div className="flex gap-2 mt-2 justify-end">
                <button className="btn px-3 py-2 text-sm bg-red-600 text-white hover:bg-red-700 disabled:opacity-50" disabled={!comment.trim()} onClick={() => decide("reject")}><X size={15} /> Reject (back to committee)</button>
                <button className="btn px-3 py-2 text-sm bg-green-600 text-white hover:bg-green-700 disabled:opacity-50" disabled={!comment.trim()} onClick={() => decide("approve")}><Check size={15} /> Approve & admit</button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Badge, Modal, EmptyState } from "../../components/ui";
import { titleCase } from "../../lib/helpers";
import ApplicationDetail from "./ApplicationDetail";
import { Vote, Eye, ThumbsUp, ThumbsDown, FileText, Gavel, CheckCircle2 } from "lucide-react";

const VOTERS = 5; // chair + secretary + 3 members

export default function CommitteeConsole() {
  const { state, dispatch } = useStore();
  const acct = selectors.currentAccount(state);
  const hub = state.hubs.find((h) => h.id === acct?.hubId);
  const myRole = acct?.committeeRole || "member";
  const [view, setView] = useState(null);
  const [comment, setComment] = useState("");
  const [minutes, setMinutes] = useState("");
  const [chairComment, setChairComment] = useState("");

  if (!hub) return <EmptyState title="No hub linked" />;

  const queue = state.innovators.filter((i) => i.hubId === hub.id && ["committee_review", "chair_review"].includes(i.workflowStage));
  const live = view ? state.innovators.find((i) => i.id === view.id) : null;
  const myVote = (inv) => (inv.review?.votes || []).find((v) => v.by === acct.name);

  const open = (inv) => { setView(inv); setComment(myVote(inv)?.comment || ""); setMinutes(inv.review?.minutes || ""); setChairComment(""); };
  const close = () => { setView(null); setComment(""); setMinutes(""); setChairComment(""); };

  const castVote = (decision) => {
    if (!comment.trim()) return; // mandatory comment
    dispatch({ type: "COMMITTEE_VOTE", innovatorId: live.id, actor: acct.name, decision, comment, totalVoters: VOTERS });
    setComment("");
  };
  const saveMinutes = () => {
    if (!minutes.trim()) return; // mandatory
    dispatch({ type: "ATTACH_MINUTES", innovatorId: live.id, actor: acct.name, minutes });
  };
  const chairDecide = (decision) => {
    if (!chairComment.trim()) return; // mandatory
    dispatch({ type: "CHAIR_DECISION", innovatorId: live.id, actor: acct.name, decision, comment: chairComment });
    close();
  };

  return (
    <div>
      <PageHeader title="Review Committee" subtitle={`${hub.name} · ${acct.name} - ${titleCase(myRole)}`} />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="In review" value={queue.length} icon={Vote} tone="accent" />
        <StatCard label="You've voted on" value={queue.filter((i) => myVote(i)).length} icon={ThumbsUp} />
        <StatCard label="Awaiting your vote" value={queue.filter((i) => !myVote(i)).length} icon={Vote} />
      </div>

      <h2 className="font-bold text-navy mb-3">Applications for review</h2>
      {queue.length === 0 ? <EmptyState title="Nothing to review" hint="Applications forwarded by the receiver appear here." /> : (
        <div className="card divide-y divide-slate-100">
          {queue.map((inv) => {
            const votes = inv.review?.votes || [];
            return (
              <div key={inv.id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-800">{inv.name} <span className="text-xs text-slate-400">· {titleCase(inv.type)}</span></div>
                  <div className="text-sm text-slate-500">{inv.application?.innovationTitle}</div>
                  <div className="text-xs text-slate-400 mt-1">{votes.length}/{VOTERS} voted{inv.workflowStage === "chair_review" ? " · awaiting chair" : ""}{inv.review?.minutes ? " · minutes attached" : ""}</div>
                </div>
                <div className="flex items-center gap-2">
                  {myVote(inv) ? <Badge tone={myVote(inv).decision === "recommend" ? "green" : "red"}>You voted</Badge> : <Badge tone="amber">Vote needed</Badge>}
                  <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => open(inv)}><Eye size={14} /> Open</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!live} onClose={close} title="Committee review">
        {live && (
          <div className="space-y-5">
            <ApplicationDetail innovator={live} hub={hub} />

            {/* votes so far */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-accent mb-2">Votes ({(live.review?.votes || []).length}/{VOTERS})</div>
              {(live.review?.votes || []).length === 0 ? <p className="text-sm text-slate-400">No votes yet.</p> : (
                <div className="space-y-2">
                  {live.review.votes.map((v, idx) => (
                    <div key={idx} className="flex items-start justify-between rounded-lg border border-slate-200 p-2.5">
                      <div><div className="text-sm font-medium text-slate-700">{v.by}</div>{v.comment && <div className="text-xs text-slate-500 mt-0.5">{v.comment}</div>}</div>
                      <Badge tone={v.decision === "recommend" ? "green" : "red"}>{v.decision === "recommend" ? "Recommend" : "Not recommend"}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* MY VOTE (all roles vote) */}
            {!myVote(live) ? (
              <div className="rounded-lg border border-slate-200 p-3">
                <label className="label">Your comment (required)</label>
                <textarea className="input" rows={2} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Reason for your recommendation…" />
                <div className="flex gap-2 mt-2 justify-end">
                  <button className="btn px-3 py-2 text-sm bg-red-600 text-white hover:bg-red-700 disabled:opacity-50" disabled={!comment.trim()} onClick={() => castVote("not_recommend")}><ThumbsDown size={15} /> Not recommend</button>
                  <button className="btn px-3 py-2 text-sm bg-green-600 text-white hover:bg-green-700 disabled:opacity-50" disabled={!comment.trim()} onClick={() => castVote("recommend")}><ThumbsUp size={15} /> Recommend</button>
                </div>
              </div>
            ) : <div className="text-sm text-green-700 flex items-center gap-1"><CheckCircle2 size={15} /> You have voted.</div>}

            {/* SECRETARY: attach minutes once all voted */}
            {myRole === "secretary" && (live.review?.votes || []).length >= VOTERS && (
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="flex items-center gap-2 text-navy font-semibold mb-2"><FileText size={16} /> Minutes (required)</div>
                <textarea className="input" rows={3} value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="Record the committee's deliberation and decision…" />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-400">{live.review?.minutes ? "Minutes attached ✓" : "Attach minutes (mock file: committee-minutes.pdf)"}</span>
                  <button className="btn-primary px-3 py-1.5 text-sm disabled:opacity-50" disabled={!minutes.trim()} onClick={saveMinutes}>Save minutes</button>
                </div>
              </div>
            )}

            {/* CHAIR: consolidate once all voted AND minutes attached */}
            {myRole === "chair" && (live.review?.votes || []).length >= VOTERS && (
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="flex items-center gap-2 text-navy font-semibold mb-2"><Gavel size={16} /> Chair consolidation</div>
                {!live.review?.minutes ? (
                  <p className="text-sm text-amber-600">Waiting for the secretary to attach minutes before you can consolidate.</p>
                ) : (
                  <>
                    <div className="text-xs text-slate-500 mb-2">Minutes attached by {live.review.minutesBy}. Recommend tally: {live.review.votes.filter((v) => v.decision === "recommend").length} for / {live.review.votes.filter((v) => v.decision === "not_recommend").length} against.</div>
                    <label className="label">Chair comment (required)</label>
                    <textarea className="input" rows={2} value={chairComment} onChange={(e) => setChairComment(e.target.value)} />
                    <div className="flex gap-2 mt-2 justify-end">
                      <button className="btn-outline px-3 py-2 text-sm text-red-600 border-red-200 hover:bg-red-50 disabled:opacity-50" disabled={!chairComment.trim()} onClick={() => chairDecide("reject_to_applicant")}>Reject to applicant</button>
                      <button className="btn-primary px-3 py-2 text-sm disabled:opacity-50" disabled={!chairComment.trim()} onClick={() => chairDecide("forward")}>Forward to manager</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

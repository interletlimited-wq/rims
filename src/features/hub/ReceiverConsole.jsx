import { useState } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Badge, Modal, EmptyState } from "../../components/ui";
import { titleCase } from "../../lib/helpers";
import ApplicationDetail from "./ApplicationDetail";
import { Inbox, Eye, Send } from "lucide-react";

export default function ReceiverConsole() {
  const { state, dispatch } = useStore();
  const acct = selectors.currentAccount(state);
  const hub = state.hubs.find((h) => h.id === acct?.hubId);
  const [view, setView] = useState(null); // innovator being viewed

  if (!hub) return <EmptyState title="No hub linked" />;

  const incoming = state.innovators.filter((i) => i.hubId === hub.id && i.applicationStatus === "submitted" && i.workflowStage === "receiver");
  const forwarded = state.innovators.filter((i) => i.hubId === hub.id && ["committee_review", "manager_decision", "approved", "rejected"].includes(i.workflowStage));

  const forward = (inv) => {
    dispatch({ type: "FORWARD_TO_COMMITTEE", innovatorId: inv.id, actor: acct.name });
    setView(null);
  };

  return (
    <div>
      <PageHeader title="Application Intake" subtitle={`${hub.name} · Receiver - screen incoming applications and forward to the review committee.`} />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <StatCard label="Awaiting intake" value={incoming.length} icon={Inbox} tone="accent" />
        <StatCard label="Forwarded" value={forwarded.length} icon={Send} />
        <StatCard label="Total applications" value={incoming.length + forwarded.length} icon={Inbox} />
      </div>

      <h2 className="font-bold text-navy mb-3">Incoming applications</h2>
      {incoming.length === 0 ? <EmptyState title="No new applications" hint="New submissions will appear here for intake." /> : (
        <div className="card divide-y divide-slate-100 mb-8">
          {incoming.map((inv) => (
            <div key={inv.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-medium text-slate-800">{inv.name} <span className="text-xs text-slate-400">· {titleCase(inv.type)}</span></div>
                <div className="text-sm text-slate-500">{inv.application?.innovationTitle}</div>
              </div>
              <div className="flex gap-2">
                <button className="btn-outline px-3 py-1.5 text-xs" onClick={() => setView(inv)}><Eye size={14} /> View</button>
                <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => forward(inv)}><Send size={14} /> Forward to committee</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="font-bold text-navy mb-3">Forwarded</h2>
      {forwarded.length === 0 ? <p className="text-sm text-slate-400">Nothing forwarded yet.</p> : (
        <div className="card divide-y divide-slate-100">
          {forwarded.map((inv) => (
            <div key={inv.id} className="p-4 flex items-center justify-between gap-4">
              <div><div className="font-medium text-slate-800">{inv.name}</div><div className="text-sm text-slate-500">{inv.application?.innovationTitle}</div></div>
              <Badge tone="slate">{titleCase(inv.workflowStage)}</Badge>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!view} onClose={() => setView(null)} title="Application detail"
        footer={view ? <><button className="btn-outline" onClick={() => setView(null)}>Close</button><button className="btn-primary" onClick={() => forward(view)}><Send size={15} /> Forward to committee</button></> : null}>
        {view && <ApplicationDetail innovator={view} hub={hub} />}
      </Modal>
    </div>
  );
}

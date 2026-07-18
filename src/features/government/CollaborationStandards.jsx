import { useState, useEffect } from "react";
import { useStore } from "../../store/store";
import { PageHeader } from "../../components/ui";
import { CheckCircle2 } from "lucide-react";

const FIELDS = [
  { key: "dataSharing", label: "Data sharing", type: "text", hint: "How research and innovation data is shared within and across hubs." },
  { key: "ipPolicy", label: "IP policy", type: "text", hint: "Who owns intellectual property created in the hub." },
  { key: "reportingFrequency", label: "Reporting frequency", type: "select", options: ["Monthly", "Quarterly", "Bi-annual", "Annual"] },
  { key: "qualityBenchmark", label: "Quality benchmark", type: "text", hint: "The review gate innovations must pass." },
  { key: "participationCriteria", label: "Participation criteria", type: "text", hint: "Who may take part in the hub." },
];

const REPORTING = ["Monthly", "Quarterly", "Bi-annual", "Annual"];

export default function CollaborationStandards() {
  const { state, dispatch } = useStore();
  const [hubId, setHubId] = useState(state.hubs[0]?.id || "");
  const hub = state.hubs.find((h) => h.id === hubId);
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm({ ...(hub?.standards || {}) });
    setSaved(false);
  }, [hubId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!hub) return null;
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setSaved(false); };

  const save = () => {
    dispatch({ type: "UPDATE", collection: "hubs", id: hub.id, patch: { standards: { ...form } } });
    setSaved(true);
  };

  return (
    <div>
      <PageHeader
        title="Collaboration Standards"
        subtitle="Set the data-sharing, IP, reporting and quality standards each regional hub operates under."
      />

      <div className="mb-6" style={{ maxWidth: 720 }}>
        <label className="label">Hub</label>
        <select className="input" value={hubId} onChange={(e) => setHubId(e.target.value)}>
          {state.hubs.map((h) => <option key={h.id} value={h.id}>{h.name} · {h.region}</option>)}
        </select>
      </div>

      <div className="card p-6" style={{ maxWidth: 720 }}>
        <div className="space-y-5">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label className="label">{f.label}</label>
              {f.type === "select" ? (
                <select className="input" value={form[f.key] || ""} onChange={(e) => set(f.key, e.target.value)}>
                  <option value="">Not set</option>
                  {REPORTING.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input className="input" value={form[f.key] || ""} onChange={(e) => set(f.key, e.target.value)} placeholder={f.hint} />
              )}
              {f.hint && f.type !== "select" && <p className="text-xs text-secondary mt-1.5">{f.hint}</p>}
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button className="btn-primary" onClick={save}>Save Standards</button>
          {saved && <span className="inline-flex items-center gap-1.5 text-sm text-success-text"><CheckCircle2 size={16} /> Saved</span>}
        </div>
      </div>
    </div>
  );
}

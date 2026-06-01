import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore, selectors } from "../../store/store";
import { rules, validateFields } from "../../lib/validate";
import { ArrowLeft, ArrowRight, Check, User, Building, Lightbulb, Target, Users2, FileCheck } from "lucide-react";

const STEPS = [
  { id: "identity", label: "Identity", icon: User },
  { id: "innovation", label: "Innovation / Research", icon: Lightbulb },
  { id: "fit", label: "Fit & Need", icon: Target },
  { id: "team", label: "Team & Support", icon: Users2 },
  { id: "review", label: "Review & Submit", icon: FileCheck },
];

const SUPPORT_OPTIONS = ["Mentorship", "Funding", "Workspace / Facilities", "Equipment", "Networking", "Training"];
const STAGES = ["Idea", "Prototype", "Testing / Pilot", "Market-ready"];
const DISCIPLINES = ["STEM", "Humanities", "Cross-disciplinary"];

export default function ApplicationWizard() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();
  const me = selectors.currentAccount(state);
  const innovator = state.innovators.find((i) => i.id === me?.innovatorId);
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState({});

  const isEntity = innovator?.type === "entity";

  const [data, setData] = useState({
    // identity
    name: innovator?.name || "",
    contact: "",
    location: "",
    bio: "",
    field: "",
    regNo: "",
    representative: "",
    sector: "",
    yearFounded: "",
    // innovation
    innovationTitle: "",
    discipline: "STEM",
    stage: "Idea",
    summary: "",
    problem: "",
    // fit
    hubId: state.hubs[0]?.id || "",
    why: "",
    support: [],
    // team
    team: "",
    links: "",
    progress: "",
  });

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const toggleSupport = (s) => set("support", data.support.includes(s) ? data.support.filter((x) => x !== s) : [...data.support, s]);

  // per-step schema
  const schemaFor = (stepId) => {
    if (stepId === "identity")
      return isEntity
        ? { name: [rules.required, rules.minLen(2)], representative: [rules.required], sector: [rules.required], contact: [rules.required] }
        : { name: [rules.required, rules.minLen(2)], field: [rules.required], contact: [rules.required] };
    if (stepId === "innovation")
      return { innovationTitle: [rules.required, rules.minLen(3)], summary: [rules.required, rules.minLen(20)], problem: [rules.required, rules.minLen(20)] };
    if (stepId === "fit")
      return { hubId: [rules.required], why: [rules.required, rules.minLen(20)], support: [rules.minArray(1)] };
    return {};
  };

  const stepErrors = validateFields(data, schemaFor(STEPS[step].id));
  const Err = ({ k }) => (stepErrors[k] && touched[k] ? <p className="text-xs text-red-600 mt-1">{stepErrors[k]}</p> : null);
  const cls = (k) => `input ${stepErrors[k] && touched[k] ? "border-red-400 focus:border-red-400 focus:ring-red-400" : ""}`;
  const blur = (k) => setTouched((t) => ({ ...t, [k]: true }));

  const next = () => {
    const errs = schemaFor(STEPS[step].id);
    const found = validateFields(data, errs);
    if (Object.keys(found).length > 0) {
      const allT = {}; Object.keys(errs).forEach((k) => (allT[k] = true));
      setTouched((t) => ({ ...t, ...allT }));
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    const profile = isEntity
      ? { kind: "entity", representative: data.representative, sector: data.sector, regNo: data.regNo, yearFounded: data.yearFounded, contact: data.contact, location: data.location, bio: data.bio }
      : { kind: "individual", field: data.field, contact: data.contact, location: data.location, bio: data.bio };
    const application = {
      innovationTitle: data.innovationTitle, discipline: data.discipline, stage: data.stage,
      summary: data.summary, problem: data.problem, why: data.why, support: data.support,
      team: data.team, links: data.links, progress: data.progress, submittedAt: new Date().toISOString(),
    };
    dispatch({ type: "SUBMIT_APPLICATION", innovatorId: innovator.id, name: data.name.trim(), innovatorType: innovator.type, hubId: data.hubId, profile, application });
    navigate("/innovator");
  };

  if (!innovator) return <div className="p-6">No innovator profile found.</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="font-display text-3xl font-semibold text-navy">Hub Application</h1>
        <p className="text-slate-500 mt-1 mb-8">Complete your guided application to a regional innovation hub.</p>

        {/* stepper */}
        <div className="flex items-center justify-between mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div className={`h-10 w-10 rounded-full grid place-items-center border-2 ${i < step ? "bg-navy border-navy text-white" : i === step ? "border-navy text-navy bg-white" : "border-slate-300 text-slate-300 bg-white"}`}>
                  {i < step ? <Check size={18} /> : <s.icon size={18} />}
                </div>
                <span className={`text-[10px] mt-1 text-center w-20 ${i === step ? "text-navy font-semibold" : "text-slate-400"}`}>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`h-0.5 flex-1 mx-1 ${i < step ? "bg-navy" : "bg-slate-200"}`} />}
            </div>
          ))}
        </div>

        <div className="card p-6">
          {/* STEP 1 - identity */}
          {STEPS[step].id === "identity" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-navy font-semibold mb-2">{isEntity ? <Building size={18} /> : <User size={18} />} {isEntity ? "Organisation details" : "Your details"}</div>
              <div>
                <label className="label">{isEntity ? "Organisation name" : "Full name"}</label>
                <input className={cls("name")} value={data.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} />
                <Err k="name" />
              </div>
              {isEntity ? (
                <>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div><label className="label">Representative</label><input className={cls("representative")} value={data.representative} onChange={(e) => set("representative", e.target.value)} onBlur={() => blur("representative")} /><Err k="representative" /></div>
                    <div><label className="label">Sector</label><input className={cls("sector")} value={data.sector} onChange={(e) => set("sector", e.target.value)} onBlur={() => blur("sector")} placeholder="e.g. Renewable Energy" /><Err k="sector" /></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div><label className="label">Registration no. (optional)</label><input className="input" value={data.regNo} onChange={(e) => set("regNo", e.target.value)} /></div>
                    <div><label className="label">Year founded (optional)</label><input className="input" value={data.yearFounded} onChange={(e) => set("yearFounded", e.target.value)} /></div>
                  </div>
                </>
              ) : (
                <div><label className="label">Field / area</label><input className={cls("field")} value={data.field} onChange={(e) => set("field", e.target.value)} onBlur={() => blur("field")} placeholder="e.g. Health Tech" /><Err k="field" /></div>
              )}
              <div className="grid md:grid-cols-2 gap-3">
                <div><label className="label">Contact (phone / email)</label><input className={cls("contact")} value={data.contact} onChange={(e) => set("contact", e.target.value)} onBlur={() => blur("contact")} /><Err k="contact" /></div>
                <div><label className="label">Location (optional)</label><input className="input" value={data.location} onChange={(e) => set("location", e.target.value)} placeholder="e.g. Kampala" /></div>
              </div>
              <div><label className="label">Short bio (optional)</label><textarea className="input" rows={2} value={data.bio} onChange={(e) => set("bio", e.target.value)} /></div>
            </div>
          )}

          {/* STEP 2 - innovation */}
          {STEPS[step].id === "innovation" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-navy font-semibold mb-2"><Lightbulb size={18} /> Your innovation or research</div>
              <div><label className="label">Title</label><input className={cls("innovationTitle")} value={data.innovationTitle} onChange={(e) => set("innovationTitle", e.target.value)} onBlur={() => blur("innovationTitle")} placeholder="e.g. SMS clinic queue system" /><Err k="innovationTitle" /></div>
              <div className="grid md:grid-cols-2 gap-3">
                <div><label className="label">Discipline</label><select className="input" value={data.discipline} onChange={(e) => set("discipline", e.target.value)}>{DISCIPLINES.map((d) => <option key={d}>{d}</option>)}</select></div>
                <div><label className="label">Current stage</label><select className="input" value={data.stage} onChange={(e) => set("stage", e.target.value)}>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></div>
              </div>
              <div><label className="label">Summary</label><textarea className={cls("summary")} rows={3} value={data.summary} onChange={(e) => set("summary", e.target.value)} onBlur={() => blur("summary")} placeholder="Describe what you're building (min 20 chars)." /><Err k="summary" /></div>
              <div><label className="label">Problem it solves</label><textarea className={cls("problem")} rows={3} value={data.problem} onChange={(e) => set("problem", e.target.value)} onBlur={() => blur("problem")} placeholder="What problem does this address (min 20 chars)?" /><Err k="problem" /></div>
            </div>
          )}

          {/* STEP 3 - fit */}
          {STEPS[step].id === "fit" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-navy font-semibold mb-2"><Target size={18} /> Fit & what you need</div>
              <div><label className="label">Apply to hub</label><select className={cls("hubId")} value={data.hubId} onChange={(e) => set("hubId", e.target.value)} onBlur={() => blur("hubId")}>{state.hubs.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}</select><Err k="hubId" /></div>
              <div><label className="label">Why this hub?</label><textarea className={cls("why")} rows={3} value={data.why} onChange={(e) => set("why", e.target.value)} onBlur={() => blur("why")} placeholder="Why is this hub the right fit (min 20 chars)?" /><Err k="why" /></div>
              <div>
                <label className="label">Support you're seeking</label>
                <div className="flex flex-wrap gap-2">
                  {SUPPORT_OPTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => toggleSupport(s)}
                      className={`rounded-full border px-3 py-1.5 text-sm transition ${data.support.includes(s) ? "border-navy bg-navy text-white" : "border-slate-300 text-slate-600 hover:border-slate-400"}`}>
                      {s}
                    </button>
                  ))}
                </div>
                <Err k="support" />
              </div>
            </div>
          )}

          {/* STEP 4 - team */}
          {STEPS[step].id === "team" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-navy font-semibold mb-2"><Users2 size={18} /> Team & supporting info</div>
              <div><label className="label">Team members (optional, comma-separated)</label><input className="input" value={data.team} onChange={(e) => set("team", e.target.value)} placeholder="e.g. Jane Doe, John Okello" /></div>
              <div><label className="label">Links (optional)</label><input className="input" value={data.links} onChange={(e) => set("links", e.target.value)} placeholder="Website, demo, repo…" /></div>
              <div><label className="label">Prior progress (optional)</label><textarea className="input" rows={3} value={data.progress} onChange={(e) => set("progress", e.target.value)} placeholder="What have you achieved so far?" /></div>
              <p className="text-xs text-slate-400">File attachments are represented as links in this demo.</p>
            </div>
          )}

          {/* STEP 5 - review */}
          {STEPS[step].id === "review" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-navy font-semibold mb-2"><FileCheck size={18} /> Review your application</div>
              <Review label="Applicant" value={`${data.name} (${isEntity ? "Entity" : "Individual"})`} />
              <Review label="Contact" value={data.contact} />
              {isEntity ? <Review label="Representative / Sector" value={`${data.representative} · ${data.sector}`} /> : <Review label="Field" value={data.field} />}
              <Review label="Innovation" value={`${data.innovationTitle} - ${data.discipline}, ${data.stage}`} />
              <Review label="Summary" value={data.summary} />
              <Review label="Problem" value={data.problem} />
              <Review label="Hub" value={state.hubs.find((h) => h.id === data.hubId)?.name} />
              <Review label="Why this hub" value={data.why} />
              <Review label="Support sought" value={data.support.join(", ")} />
              {data.team && <Review label="Team" value={data.team} />}
              <div className="rounded-lg bg-blue-50 border border-blue-100 p-3 text-sm text-blue-800 mt-2">
                On submit, your application goes to the hub manager for review. You'll see "pending" until they approve it.
              </div>
            </div>
          )}

          {/* nav buttons */}
          <div className="flex items-center justify-between mt-8 pt-5 border-t border-slate-100">
            <button className="btn-outline" onClick={back} disabled={step === 0}><ArrowLeft size={16} /> Back</button>
            {step < STEPS.length - 1 ? (
              <button className="btn-primary" onClick={next}>Next <ArrowRight size={16} /></button>
            ) : (
              <button className="btn-accent" onClick={submit}><Check size={16} /> Submit application</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Review({ label, value }) {
  return (
    <div className="flex gap-4 border-b border-slate-100 py-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 w-40 shrink-0">{label}</span>
      <span className="text-sm text-slate-700">{value || "-"}</span>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore, selectors } from "../../store/store";
import { PageHeader, StatCard, Badge, Modal, EmptyState } from "../../components/ui";
import { statusTone, titleCase, fmtDate, uid } from "../../lib/helpers";
import { rules, validateFields } from "../../lib/validate";
import { Rocket, Users2, Award, Trophy, Gift, Box, Plus, ClipboardList, Clock, CheckCircle2, ArrowRight } from "lucide-react";

function useMe() {
  const { state } = useStore();
  const acct = selectors.currentAccount(state);
  const innovator = state.innovators.find((i) => i.id === acct?.innovatorId);
  return { state, innovator };
}

/* ============ OVERVIEW (gated) ============ */
export function InnovatorOverview() {
  const { state, innovator } = useMe();
  if (!innovator) return <EmptyState title="No profile found" hint="This account has no innovator profile." />;

  // STATE A: no application submitted yet
  if (innovator.applicationStatus === "not_submitted") {
    return (
      <div className="max-w-2xl">
        <PageHeader title={`Welcome, ${innovator.name}`} subtitle="One step left: complete your guided application to a regional hub." />
        <div className="card p-8 text-center">
          <div className="h-14 w-14 rounded-2xl bg-accent-50 text-accent grid place-items-center mx-auto mb-4"><ClipboardList size={26} /></div>
          <h2 className="font-bold text-navy text-lg">Complete your hub application</h2>
          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">Tell us about you, your innovation or research, which hub you're applying to, and what support you need. It takes a few minutes.</p>
          <Link to="/innovator/apply" className="btn-primary mt-5 inline-flex"><Rocket size={16} /> Start Application</Link>
        </div>
      </div>
    );
  }

  // STATE B: submitted, pending approval
  if (innovator.status === "pending") {
    const hub = state.hubs.find((h) => h.id === innovator.hubId);
    return (
      <div className="max-w-2xl">
        <PageHeader title={`Hello, ${innovator.name}`} subtitle="Your application has been submitted." />
        <div className="card p-8 text-center">
          <div className="h-14 w-14 rounded-2xl bg-amber-50 text-amber-600 grid place-items-center mx-auto mb-4"><Clock size={26} /></div>
          <h2 className="font-bold text-navy text-lg">Application under review</h2>
          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
            Your application to <strong>{hub?.name}</strong> is awaiting the hub manager's decision. Once approved, your full workspace - projects, mentorship, activities and resources - will unlock here.
          </p>
          <div className="mt-5"><Badge tone="amber">Pending approval</Badge></div>
          <div className="mt-6 text-left rounded-lg border border-slate-200 p-4">
            <div className="text-xs font-semibold text-slate-400 mb-2">Submitted application</div>
            <div className="text-sm text-slate-700 font-medium">{innovator.application?.innovationTitle}</div>
            <p className="text-sm text-slate-500 mt-1">{innovator.application?.summary}</p>
          </div>
        </div>
      </div>
    );
  }

  // STATE C: rejected
  if (innovator.status === "rejected") {
    return (
      <div className="max-w-2xl">
        <PageHeader title={`Hello, ${innovator.name}`} />
        <div className="card p-8 text-center">
          <h2 className="font-bold text-navy text-lg">Application not approved</h2>
          <p className="text-sm text-slate-500 mt-2">Your hub did not approve this application. You may revise and re-apply.</p>
          <Link to="/innovator/apply" className="btn-outline mt-5 inline-flex">Revise application</Link>
        </div>
      </div>
    );
  }

  // STATE D: approved - full workspace
  const hub = state.hubs.find((h) => h.id === innovator.hubId);
  const myProjects = state.projects.filter((p) => p.ownerId === innovator.id);
  const mentorships = state.mentorshipProgrammes.filter((m) => m.hubId === innovator.hubId);
  const activities = state.activities.filter((a) => a.hubId === innovator.hubId);
  return (
    <div>
      <PageHeader title={`${innovator.name}'s Workspace`} subtitle={`Member of ${hub?.name}`} actions={<Badge tone="green">Approved member</Badge>} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard label="My projects" value={myProjects.length} icon={Rocket} />
        <StatCard label="Mentorships open" value={mentorships.length} icon={Award} />
        <StatCard label="Activities" value={activities.length} icon={Trophy} />
        <StatCard label="Programmes" value={state.programmes.filter((p) => p.hubId === innovator.hubId).length} icon={Gift} tone="accent" />
      </div>
      <div className="card p-5">
        <h2 className="font-bold text-navy mb-2">Welcome to your hub</h2>
        <p className="text-sm text-slate-600">Use <strong>My Projects</strong> to manage your innovations and research, and <strong>Opportunities</strong> to apply for mentorship, activities and programmes your hub offers.</p>
        <div className="mt-4 flex gap-2">
          <Link to="/innovator/projects" className="btn-primary">My Projects <ArrowRight size={15} /></Link>
          <Link to="/innovator/opportunities" className="btn-outline">Opportunities</Link>
        </div>
      </div>
    </div>
  );
}

/* ============ MY PROJECTS (approved only) ============ */
export function InnovatorProjects() {
  const { state, innovator } = useMe();
  const { dispatch } = useStore();
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState({});
  const [form, setForm] = useState({ title: "", kind: "innovation", discipline: "STEM", progress: "idea", summary: "" });

  if (!innovator) return null;
  if (innovator.status !== "approved") return <Locked />;

  const schema = { title: [rules.required, rules.minLen(3)], summary: [rules.required, rules.minLen(10)] };
  const errs = validateFields(form, schema);
  const myProjects = state.projects.filter((p) => p.ownerId === innovator.id);

  const create = () => {
    setTouched({ title: true, summary: true });
    if (Object.keys(errs).length) return;
    dispatch({ type: "ADD", collection: "projects", id: true, item: { id: uid("prj"), ownerId: innovator.id, team: [innovator.name], collaborators: [], ...form } });
    setForm({ title: "", kind: "innovation", discipline: "STEM", progress: "idea", summary: "" }); setTouched({}); setOpen(false);
  };
  const setProgress = (p, progress) => dispatch({ type: "UPDATE", collection: "projects", id: p.id, patch: { progress } });

  return (
    <div>
      <PageHeader title="My Projects" subtitle="Manage your innovations and research." actions={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Project</button>} />
      {myProjects.length === 0 ? <EmptyState icon={Rocket} title="No projects yet" hint="Add your first innovation or research project." action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> New Project</button>} /> : (
        <div className="space-y-3">
          {myProjects.map((p) => (
            <div key={p.id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div><div className="font-semibold text-slate-800">{p.title}</div><p className="text-sm text-slate-500 mt-0.5">{p.summary}</p></div>
                <div className="flex flex-col items-end gap-1 shrink-0"><Badge tone="info">{titleCase(p.kind)}</Badge><Badge tone="slate">{p.discipline}</Badge></div>
              </div>
              <div className="mt-2">
                <Link to={`/innovator/projects/${p.id}`} className="text-xs text-navy font-semibold hover:underline">Open project &amp; documents →</Link>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="text-slate-400">Progress:</span>
                {["idea", "prototype", "testing", "complete"].map((s) => (
                  <button key={s} onClick={() => setProgress(p, s)} className={`rounded-[2px] px-2.5 py-0.5 ${p.progress === s ? "bg-navy text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>{titleCase(s)}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="New project"
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn-primary" onClick={create}>Create</button></>}>
        <div className="space-y-3">
          <div><label className="label">Title</label><input className={`input ${errs.title && touched.title ? "border-red-400" : ""}`} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} onBlur={() => setTouched({ ...touched, title: true })} />{errs.title && touched.title && <p className="text-xs text-red-600 mt-1">{errs.title}</p>}</div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Kind</label><select className="input" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}><option value="innovation">Innovation</option><option value="research">Research</option></select></div>
            <div><label className="label">Discipline</label><select className="input" value={form.discipline} onChange={(e) => setForm({ ...form, discipline: e.target.value })}><option>STEM</option><option>Humanities</option><option>Cross-disciplinary</option></select></div>
          </div>
          <div><label className="label">Summary</label><textarea className={`input ${errs.summary && touched.summary ? "border-red-400" : ""}`} rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} onBlur={() => setTouched({ ...touched, summary: true })} />{errs.summary && touched.summary && <p className="text-xs text-red-600 mt-1">{errs.summary}</p>}</div>
        </div>
      </Modal>
    </div>
  );
}

/* ============ OPPORTUNITIES (approved only) ============ */
export function InnovatorOpportunities() {
  const { state, innovator } = useMe();
  const { dispatch } = useStore();
  if (!innovator) return null;
  if (innovator.status !== "approved") return <Locked />;

  const mentorships = state.mentorshipProgrammes.filter((m) => m.hubId === innovator.hubId);
  const activities = state.activities.filter((a) => a.hubId === innovator.hubId);
  const programmes = state.programmes.filter((p) => p.hubId === innovator.hubId);

  const applyMentor = (m) => dispatch({ type: "APPLY_TO", collection: "mentorshipProgrammes", id: m.id, field: "applicants", value: innovator.id });
  const joinActivity = (a) => dispatch({ type: "APPLY_TO", collection: "activities", id: a.id, field: "participants", value: innovator.id });

  const appliedM = (m) => (m.applicants || []).includes(innovator.id);
  const joinedA = (a) => (a.participants || []).includes(innovator.id);

  return (
    <div>
      <PageHeader title="Opportunities" subtitle="Mentorship, activities and programmes offered by your hub." />

      <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Award size={16} /> Mentorship programmes</h2>
      {mentorships.length === 0 ? <p className="text-sm text-slate-400 mb-6">None open.</p> : (
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {mentorships.map((m) => (
            <div key={m.id} className="card p-5">
              <div className="font-semibold text-slate-800">{m.title}</div>
              <p className="text-sm text-slate-500 mt-1">{m.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-slate-400">{m.applicants.length}/{m.slots} applied · Mentor: {m.mentor}</span>
                {appliedM(m) ? <Badge tone="green"><CheckCircle2 size={12} className="inline mr-1" />Applied</Badge>
                  : <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => applyMentor(m)}>Apply</button>}
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Trophy size={16} /> Activities & competitions</h2>
      {activities.length === 0 ? <p className="text-sm text-slate-400 mb-6">None open.</p> : (
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {activities.map((a) => (
            <div key={a.id} className="card p-5">
              <div className="flex justify-between items-start"><div className="font-semibold text-slate-800">{a.title}</div><Badge tone="navy">{titleCase(a.type)}</Badge></div>
              <div className="text-xs text-slate-400 mt-2">Deadline {fmtDate(a.deadline)} · Prize: {a.prize || "-"}</div>
              <div className="mt-3 text-right">
                {joinedA(a) ? <Badge tone="green"><CheckCircle2 size={12} className="inline mr-1" />Joined</Badge>
                  : <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => joinActivity(a)}>Join</button>}
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="font-bold text-navy mb-3 flex items-center gap-2"><Gift size={16} /> Programmes & opportunities</h2>
      {programmes.length === 0 ? <p className="text-sm text-slate-400">None.</p> : (
        <div className="space-y-3">
          {programmes.map((p) => (
            <div key={p.id} className="card p-4 flex items-start justify-between gap-4">
              <div><div className="font-semibold text-slate-800">{p.title}</div><p className="text-sm text-slate-500 mt-0.5">{p.description}</p><div className="text-xs text-slate-400 mt-2">Source: {p.source} · Deadline: {fmtDate(p.deadline)}</div></div>
              <Badge tone="info">{p.type}</Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Locked() {
  return (
    <EmptyState title="Locked until approved" hint="Your hub application must be approved before you can access this. Check your workspace overview for status."
      action={<Link to="/innovator" className="btn-primary">Back to Overview</Link>} />
  );
}

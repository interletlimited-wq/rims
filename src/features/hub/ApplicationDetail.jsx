import { Badge } from "../../components/ui";
import { titleCase, fmtDate } from "../../lib/helpers";

// Full read-only view of a submitted application. Used by receiver, committee and manager.
export default function ApplicationDetail({ innovator, hub }) {
  const a = innovator.application || {};
  const p = innovator.profile || {};
  const isEntity = innovator.type === "entity";
  return (
    <div className="space-y-5">
      <Section title="Applicant">
        <Row label="Name" value={innovator.name} />
        <Row label="Type" value={isEntity ? "Entity / Organisation" : "Individual"} />
        <Row label="Contact" value={p.contact} />
        <Row label="Location" value={p.location} />
        {isEntity ? (
          <>
            <Row label="Representative" value={p.representative} />
            <Row label="Sector" value={p.sector} />
            <Row label="Reg. no." value={p.regNo} />
            <Row label="Year founded" value={p.yearFounded} />
          </>
        ) : (
          <Row label="Field" value={p.field} />
        )}
        {p.bio && <Row label="Bio" value={p.bio} />}
      </Section>

      <Section title="Innovation / Research">
        <Row label="Title" value={a.innovationTitle} />
        <Row label="Discipline" value={a.discipline} />
        <Row label="Stage" value={a.stage} />
        <Row label="Summary" value={a.summary} />
        <Row label="Problem it solves" value={a.problem} />
      </Section>

      <Section title="Fit & Need">
        <Row label="Applying to" value={hub?.name} />
        <Row label="Why this hub" value={a.why} />
        <Row label="Support sought" value={(a.support || []).join(", ")} />
      </Section>

      {(a.team || a.links || a.progress) && (
        <Section title="Team & Supporting Info">
          {a.team && <Row label="Team" value={a.team} />}
          {a.links && <Row label="Links" value={a.links} />}
          {a.progress && <Row label="Prior progress" value={a.progress} />}
        </Section>
      )}

      <Section title="Submission">
        <Row label="Submitted" value={a.submittedAt ? fmtDate(a.submittedAt) : "-"} />
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-accent mb-2">{title}</div>
      <div className="rounded-lg border border-slate-200 divide-y divide-slate-100">{children}</div>
    </div>
  );
}
function Row({ label, value }) {
  return (
    <div className="flex gap-4 px-4 py-2.5">
      <span className="text-xs font-semibold text-slate-400 w-40 shrink-0 pt-0.5">{label}</span>
      <span className="text-sm text-slate-700">{value || "-"}</span>
    </div>
  );
}

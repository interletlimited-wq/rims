import { PageHeader } from "./ui";

// Designed roadmap page (UI/UX standard 22.1 / 22.3): specific headline, one or two
// lines on what the feature does, settled navigation. Reads as roadmap confidence.
export default function ComingSoon({ title, icon: Icon, headline, lines = [] }) {
  return (
    <div>
      <PageHeader title={title} />
      <div className="card p-10 text-center max-w-xl mx-auto">
        {Icon && (
          <div className="flex justify-center mb-4">
            <Icon size={40} strokeWidth={1.75} className="text-muted" />
          </div>
        )}
        <p className="text-ink" style={{ fontSize: 18, fontWeight: 600 }}>{headline}</p>
        {lines.map((l, i) => (
          <p key={i} className="text-secondary text-sm mt-2 max-w-md mx-auto leading-relaxed">{l}</p>
        ))}
        <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-attention-text">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#FF9F43" }} /> On the RIMS roadmap
        </div>
      </div>
    </div>
  );
}

import { useStore } from "../../store/store";
import { PageHeader, Badge } from "../../components/ui";
import { Compass, BookOpen, Briefcase } from "lucide-react";

export default function CareerGuidanceHome() {
  const { state } = useStore();

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Career Guidance"
        subtitle="A free, AI-guided page for prospective applicants and students. Discover which courses fit you and why, and the careers they lead to - across STEM and the humanities."
      />

      <div className="card p-6 bg-navy text-white mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Compass size={22} />
          <h2 className="text-lg font-bold">Find your path</h2>
        </div>
        <p className="text-white/80 text-sm">
          An AI-guided flow that starts from your interests, strengths and level
          (prospective, undergraduate or graduate) and points you to programmes that fit, the reasons they fit,
          and the careers they open up. Explore the career paths and guides below to get started.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase size={18} className="text-accent" />
            <h3 className="font-bold text-navy">Explore career paths</h3>
          </div>
          <div className="space-y-3">
            {state.careerPaths.map((cp) => (
              <div key={cp.id} className="border border-slate-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">{cp.title}</span>
                  <Badge tone={cp.discipline === "STEM" ? "blue" : "navy"}>{cp.discipline}</Badge>
                </div>
                <p className="text-sm text-slate-500 mt-1">{cp.description}</p>
                <div className="text-xs text-slate-400 mt-2">
                  Example jobs: {cp.exampleJobs.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={18} className="text-accent" />
            <h3 className="font-bold text-navy">Guiding notes & materials</h3>
          </div>
          <div className="space-y-3">
            {state.guidanceMaterials.map((m) => (
              <div key={m.id} className="border border-slate-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">{m.title}</span>
                  <Badge tone="slate">{titleCaseLocal(m.type)}</Badge>
                </div>
                <p className="text-sm text-slate-500 mt-1">{m.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function titleCaseLocal(s = "") {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

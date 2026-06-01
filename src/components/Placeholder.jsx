import { PageHeader } from "../components/ui";
import { Construction } from "lucide-react";

export default function Placeholder({ title, phase, note }) {
  return (
    <div>
      <PageHeader title={title} />
      <div className="card p-10 text-center max-w-xl mx-auto">
        <div className="h-12 w-12 rounded-xl bg-accent-50 text-accent grid place-items-center mx-auto mb-4">
          <Construction size={24} />
        </div>
        <p className="font-semibold text-slate-700">Planned for {phase}</p>
        <p className="text-sm text-slate-500 mt-2">{note}</p>
      </div>
    </div>
  );
}

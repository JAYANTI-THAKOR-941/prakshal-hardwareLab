import { Link } from "react-router-dom";
import { MODULES } from "../data/modules";
import { useStore } from "../store";
import { CheckCircle2 } from "lucide-react";
export default function Library() {
  const done = useStore((s) => s.done);
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold">Hardware Library</h1>
        <p className="text-sm text-slate-500">
          {MODULES.length} chapters · Select a component to study its
          specifications and practical tasks.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m, i) => (
          <Link key={m.id} to={m.id} className="card chapter">
            <small>CHAPTER {String(i + 1).padStart(2, "0")}</small>
            <div className="flex justify-between">
              <h2 className="font-semibold">{m.title}</h2>
              {done.includes(m.id) && (
                <CheckCircle2 className="text-brand" size={18} />
              )}
            </div>
            <p className="mt-1 text-sm text-slate-500">{m.blurb}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { MODULES } from "../data/modules";
import { useStore } from "../store";
export default function Dashboard() {
  const { done, marks, results } = useStore();
  const weak = MODULES.map((m) => ({
    m,
    n: results.reduce(
      (a, r) => a + r.wrong.filter((w) => w === m.id).length,
      0,
    ),
  }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n);
  const pct = Math.round((done.length / MODULES.length) * 100);
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold">Student Dashboard</h1>
        <p className="text-sm text-slate-500">
          Track your chapters, saved topics and quiz results.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-sm text-slate-500">Chapters completed</p>
          <p className="text-2xl font-bold">
            {done.length}/{MODULES.length}
          </p>
          <div className="mt-2 h-2 rounded bg-slate-200 dark:bg-slate-800">
            <div
              className="h-2 rounded bg-brand"
              style={{ width: pct + "%" }}
            />
          </div>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">Quizzes taken</p>
          <p className="text-2xl font-bold">{results.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-slate-500">Bookmarks</p>
          <p className="text-2xl font-bold">{marks.length}</p>
        </div>
      </div>
      <section className="card space-y-3">
        <h2 className="mb-2 font-semibold">Weak topics and revision</h2>
        {weak.length ? (
          weak.map(({ m, n }) => (
            <p key={m.id} className="text-sm">
              {m.title}: {n} galat jawab.{" "}
              <Link className="text-brand underline" to={"/library/" + m.id}>
                Revise
              </Link>
            </p>
          ))
        ) : (
          <p className="text-sm text-slate-500">
            Abhi koi weak topic nahi. Quiz do taaki analysis ban sake.
          </p>
        )}
      </section>
      <section className="card space-y-3">
        <h2 className="mb-2 font-semibold">Bookmarks</h2>
        {marks.length ? (
          marks.map((id) => (
            <Link
              key={id}
              className="mr-3 text-sm text-brand underline"
              to={"/library/" + id}
            >
              {MODULES.find((m) => m.id === id)?.title}
            </Link>
          ))
        ) : (
          <p className="text-sm text-slate-500">Koi bookmark nahi.</p>
        )}
      </section>
      <section className="card space-y-3">
        <h2 className="mb-2 font-semibold">Exam history</h2>
        {results.length ? (
          results.map((r, i) => (
            <p key={i} className="text-sm">
              {new Date(r.date).toLocaleString()} - {r.topic}: {r.score}/
              {r.total}
            </p>
          ))
        ) : (
          <p className="text-sm text-slate-500">Abhi koi quiz attempt nahi.</p>
        )}
      </section>
    </div>
  );
}

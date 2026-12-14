import { lazy, useRef, Suspense, useEffect, useState } from "react";
import {
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  LibraryBig,
  Layers,
  X,
  Home as HomeI,
  BookOpen,
  Box,
  ClipboardCheck,
  LayoutDashboard,
  Moon,
  Sun,
  Menu,
  Search,
  ChevronRight,
  Gamepad2,
} from "lucide-react";
import { useStore } from "./store";
import { MODULES } from "./data/modules";
import Home from "./pages/Home";
import Library from "./pages/Library";
import ModulePage from "./pages/ModulePage";
import Quiz from "./pages/Quiz";
import Dashboard from "./pages/Dashboard";
const Tutorials = lazy(() => import("./pages/Tutorials"));
const Games = lazy(() => import("./pages/Games"));
const Revision = lazy(() => import("./pages/Revision"));
const Lab = lazy(() => import("./pages/AdvancedLab"));
const nav = [
  ["/", HomeI, "Home"],
  ["/tutorials", BookOpen, "Tutorials"],
  ["/library", LibraryBig, "Hardware Library"],
  ["/lab", Box, "3D Lab"],
  ["/quiz", ClipboardCheck, "Quiz"],
  ["/revision", Layers, "Revision Centre"],
  ["/games", Gamepad2, "Games Zone"],
  ["/dashboard", LayoutDashboard, "Dashboard"],
] as const;
function Crumbs() {
  const p = useLocation().pathname.split("/").filter(Boolean);
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1 text-xs text-slate-500"
    >
      <Link to="/">Home</Link>
      {p.map((s, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight size={12} />
          <span className="capitalize">
            {MODULES.find((m) => m.id === s)?.title ?? s}
          </span>
        </span>
      ))}
    </nav>
  );
}
function SearchBox() {
  const [q, setQ] = useState("");
  const go = useNavigate();
  const r = q.trim()
    ? MODULES.filter((m) =>
        (m.title + m.blurb + m.intro)
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
      )
    : [];
  return (
    <div className="relative min-w-0 flex-1 max-w-md">
      <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
      <input
        onKeyDown={(e) => {
          if (e.key === "Escape") setQ("");
          if (e.key === "Enter" && r.length) {
            go("/library/" + r[0].id);
            setQ("");
          }
        }}
        aria-label="Search modules"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search hardware..."
        className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900"
      />
      {q.trim() && (
        <div className="absolute max-h-[55vh] overflow-auto z-20 mt-1 w-full rounded-lg border bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          {r.length ? (
            r.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  go("/library/" + m.id);
                  setQ("");
                }}
                className="block w-full rounded px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {m.title}
              </button>
            ))
          ) : (
            <p className="px-3 py-2 text-sm text-slate-500">No results</p>
          )}
        </div>
      )}
    </div>
  );
}

function Navigation({
  compact = false,
  close,
}: {
  compact?: boolean;
  close?: () => void;
}) {
  const done = useStore((s) => s.done);
  return (
    <>
      <Link to="/" className="identity" onClick={close}>
        <img src="/logo.svg" alt="Prakshal" />
        {!compact && (
          <span>
            Prakshal<small>HardwareLab</small>
          </span>
        )}
      </Link>
      <nav aria-label="Main">
        {nav.map(([to, Icon, label], i) => (
          <div key={to}>
            {[0, 3, 7].includes(i) && !compact && (
              <p className="group-label">
                {i === 0 ? "Learn" : i === 3 ? "Practice" : "Personal"}
              </p>
            )}
            <NavLink
              to={to}
              onClick={close}
              title={label}
              aria-label={label}
              end={to === "/"}
            >
              <Icon size={19} />
              {!compact && label}
            </NavLink>
          </div>
        ))}
      </nav>
      {!compact && (
        <Link className="tracker" onClick={close} to="/dashboard">
          Library progress
          <progress value={done.length} max={MODULES.length} />
          {done.length} of {MODULES.length} chapters complete
        </Link>
      )}
    </>
  );
}
export default function App() {
  const { dark, toggleDark } = useStore();
  const [compact, setCompact] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  useEffect(() => {
    window.scrollTo(0, 0);
    drawer.current?.close();
  }, [pathname]);
  const close = () => drawer.current?.close();
  return (
    <div className="flex min-h-screen">
      <aside
        className={
          "rail print:hidden hidden lg:flex " + (compact ? "compact" : "")
        }
      >
        <Navigation compact={compact} />
      </aside>
      <dialog
        aria-label="Navigation"
        ref={drawer}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="rail flex">
          <button
            className="absolute right-3 top-6"
            aria-label="Close menu"
            onClick={close}
          >
            <X />
          </button>
          <Navigation close={close} />
        </div>
      </dialog>
      <div className="min-w-0 flex-1">
        <header className="toolbar print:hidden">
          <button
            className="lg:hidden"
            aria-label="Open menu"
            onClick={() => drawer.current?.showModal()}
          >
            <Menu size={21} />
          </button>
          <button
            className="hidden lg:block"
            aria-label="Toggle sidebar"
            aria-expanded={!compact}
            onClick={() => setCompact(!compact)}
          >
            <Menu size={21} />
          </button>
          <SearchBox key={pathname} />
          <span className="ml-auto hidden md:block text-xs font-medium">
            Prakshal IT Academy · Gandhinagar
          </span>
          <button
            className="ml-auto md:ml-0"
            aria-label="Toggle theme"
            onClick={toggleDark}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </header>
        <main className="mx-auto max-w-[1440px] space-y-5 p-4 sm:p-6 xl:p-8">
          {pathname !== "/" && <Crumbs />}
          <Suspense
            fallback={
              <p className="p-8 text-sm text-slate-500">Loading page...</p>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tutorials" element={<Tutorials />} />
              <Route path="/library" element={<Library />} />
              <Route path="/library/:id" element={<ModulePage />} />
              <Route path="/lab" element={<Lab />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/revision" element={<Revision />} />
              <Route path="/games" element={<Games />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route
                path="*"
                element={
                  <p>
                    Page not found.{" "}
                    <Link className="text-brand underline" to="/">
                      Go home
                    </Link>
                  </p>
                }
              />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
}

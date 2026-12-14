import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  Box,
  Gamepad2,
  Layers,
  ClipboardCheck,
  LibraryBig,
} from "lucide-react";
import { useStore } from "../store";
import { MODULES } from "../data/modules";

const sections = [
  [BookOpen, "Tutorials", "Follow guided lessons in Hinglish.", "/tutorials"],
  [
    LibraryBig,
    "Hardware library",
    "Compare components and their specifications.",
    "/library",
  ],
  [Box, "3D lab", "Rotate models and inspect individual parts.", "/lab"],
  [ClipboardCheck, "Quiz", "Test a chapter or take a timed exam.", "/quiz"],
  [
    Layers,
    "Revision centre",
    "Review key concepts and practical tasks.",
    "/revision",
  ],
  [Gamepad2, "Games zone", "Solve simulated hardware challenges.", "/games"],
] as const;

function Processor() {
  return (
    <svg aria-hidden="true" viewBox="-230 -145 460 290" className="processor">
      <defs>
        <linearGradient id="metal" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".5" stopColor="#b9e2c8" />
          <stop offset="1" stopColor="#f5fff0" />
        </linearGradient>
        <linearGradient id="pcb">
          <stop stopColor="#159566" />
          <stop offset="1" stopColor="#07513b" />
        </linearGradient>
      </defs>
      <g transform="scale(1 .56) rotate(45)">
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={"rotate(" + a + ")"}>
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i} transform={"translate(" + (i - 5) * 14 + " 0)"}>
                <path
                  d={
                    "M0 -80v-" +
                    (40 + (i % 3) * 20) +
                    "l" +
                    (i - 5) * 9 +
                    " -45v-160"
                  }
                  fill="none"
                  stroke="#a1ed83"
                  opacity=".45"
                />
                <circle cy={-120 - (i % 3) * 20} r="3" fill="#bdf876" />
              </g>
            ))}
          </g>
        ))}
        {[18, 9, 0].map((y) => (
          <rect
            key={y}
            x={-94 + y}
            y={-94 + y}
            width="188"
            height="188"
            rx="10"
            fill={y ? "#052e27" : "url(#pcb)"}
            stroke="#98de87"
            strokeWidth="2"
          />
        ))}
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={"rotate(" + a + ")"}>
            {Array.from({ length: 22 }, (_, i) => (
              <rect
                key={i}
                x={i * 7 - 76}
                y="-91"
                width="4"
                height="14"
                fill="#ffe495"
              />
            ))}
          </g>
        ))}
        {[0, -6, -12].map((y) => (
          <rect
            key={y}
            x={-60 + y}
            y={-60 + y}
            width="120"
            height="120"
            rx="9"
            fill={y === -12 ? "url(#metal)" : "#649889"}
            stroke="#fff"
          />
        ))}
        <text
          x="-12"
          y="-6"
          textAnchor="middle"
          fill="#155638"
          fontWeight="700"
          fontSize="19"
        >
          Prakshal
        </text>
      </g>
    </svg>
  );
}
export default function Home() {
  const done = useStore((s) => s.done);
  const next = MODULES.find((m) => !done.includes(m.id));
  return (
    <div className="space-y-7">
      <section className="welcome">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase">
            Prakshal IT Academy · Gandhinagar
          </p>
          <h1>
            Hardware<span>Lab</span>
          </h1>
          <p>
            Learn how computer parts work, inspect them in 3D and practise
            troubleshooting.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn" to="/lab">
              <Box size={18} />
              Open 3D Lab
            </Link>
            <Link
              className="btn-o"
              to={next ? "/library/" + next.id : "/revision"}
            >
              {next
                ? done.length
                  ? "Continue learning"
                  : "Start learning"
                : "Review chapters"}
            </Link>
          </div>
        </div>
        <Processor />
      </section>
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">Learning tools</h2>
          <Link className="text-sm font-medium text-brand" to="/dashboard">
            View dashboard ↗
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map(([Icon, title, desc, url]) => (
            <Link key={url} className="card tool" to={url}>
              <ArrowUpRight size={19} className="float-right" />
              <Icon size={44} />
              <h3 className="mb-1 mt-4 font-semibold">{title}</h3>
              <p className="text-sm text-slate-500">{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

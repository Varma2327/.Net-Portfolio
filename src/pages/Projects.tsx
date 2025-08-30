// src/pages/Projects.tsx
import { useMemo, useState } from "react";
import Reveal from "../components/Reveal";

type Project = {
  title: string;
  stack: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  caseUrl?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Employee Management System (.NET & Azure)",
    stack: "C#, ASP.NET Core, Entity Framework, SQL Server, Azure App Services",
    description:
      "Role-based portal with secured Web APIs, EF repositories, and SQL Server persistence. Designed for clean domain boundaries, observability, and automated CI/CD to Azure.",
    highlights: [
      "Azure App Services + Azure SQL with GitHub Actions CI/CD",
      "Swagger/OpenAPI, health checks, telemetry for quick troubleshooting",
    ],
    tags: [".NET", "Azure", "SQL Server", "APIs", "CI/CD"],
    liveUrl: "#",
    caseUrl: "#",
  },
  {
    title: "Job Tracker (MERN)",
    stack: "React, Node.js, Express, MongoDB, JWT, Tailwind",
    description:
      "Full-stack job tracking app with auth, CRUD, filters, and responsive UI. Emphasis on reusable components and clear separation between UI and API layers.",
    highlights: [
      "Auth + protected routes + persisted sessions",
      "Responsive Tailwind UI and meaningful empty states",
    ],
    tags: ["MERN", "React", "Auth", "CRUD"],
    liveUrl: "#",
  },
  {
    title: "Inventory Management Dashboard",
    stack: "React, ASP.NET Core, SQL Server, Charting",
    description:
      "Analytics dashboard for stock levels, reorder thresholds, and vendor performance. Optimized SQL with indexes and EF mappings, plus exportable CSV reports and access logs.",
    highlights: [
      "Optimized queries and indexes for fast reporting",
      "Downloadable CSV and role-based access",
    ],
    tags: [".NET", "React", "SQL Server", "Reporting"],
  },
  {
    title: "Service Operations Portal",
    stack: "C#, ASP.NET Core, Azure Functions, Azure Queue/Blob",
    description:
      "Back-office portal to manage scheduled jobs and file workflows with Azure Functions and queues. Built for resiliency, observability, and easy extension for new job types.",
    highlights: [
      "Queue-driven processing and retry policies",
      "App Insights dashboards for failures and throughput",
    ],
    tags: [".NET", "Azure", "Queues", "Functions"],
  },
];

const CATEGORIES = ["All", ".NET", "MERN", "Azure", "React", "SQL Server"] as const;

export default function Projects() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchCategory =
        active === "All" || p.tags.some((t) => t.toLowerCase() === active.toLowerCase());
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.stack.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [active, query]);

  return (
    <section className="space-y-6">
      <Reveal>
        <header className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Projects</h2>

          {/* Filter bar with radio-chip pills */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((cat) => (
                <div key={cat} className="inline-flex">
                  <input
                    id={`cat-${cat}`}
                    type="radio"
                    name="project-filter"
                    value={cat}
                    checked={active === cat}
                    onChange={() => setActive(cat)}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={`cat-${cat}`}
                    className="
                      px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer
                      border transition-colors
                      bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700
                      peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-500 peer-checked:shadow
                    "
                  >
                    {cat}
                  </label>
                </div>
              ))}
            </div>

            {/* Search pill */}
            <div className="ml-auto w-full sm:w-64">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects…"
                className="w-full rounded-full bg-zinc-900/60 border border-zinc-700 px-4 py-2 text-sm outline-none focus:border-zinc-500"
              />
            </div>
          </div>
        </header>
      </Reveal>

      {/* Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((p) => (
          <Reveal key={p.title}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-zinc-400">No projects match your filters yet.</p>
      )}
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="
        relative overflow-hidden
        rounded-2xl border border-zinc-700/70
        bg-gradient-to-b from-zinc-900/80 to-zinc-900/60
        shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
        p-5
        transition duration-200 hover:-translate-y-0.5 hover:border-zinc-500/70
      "
    >
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(60%_60%_at_50%_-10%,rgba(59,130,246,0.18),transparent)] opacity-0 transition-opacity duration-300 hover:opacity-100" />

      <div className="relative z-10 space-y-3">
        <div>
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="text-sm text-zinc-400">{project.stack}</p>
        </div>

        <p className="text-zinc-200">{project.description}</p>

        <ul className="list-disc ml-6 space-y-1 text-zinc-200">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((t) => (
            <span
              key={t}
              className="px-2 py-1 rounded-full text-xs border border-zinc-700 bg-zinc-800/70"
            >
              {t}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.caseUrl) && (
          <div className="pt-2 flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                className="inline-block px-4 py-2 rounded-xl border border-zinc-600 hover:bg-zinc-700 transition"
              >
                View Live
              </a>
            )}
            {project.caseUrl && (
              <a
                href={project.caseUrl}
                target="_blank"
                className="inline-block px-4 py-2 rounded-xl border border-zinc-600 hover:bg-zinc-700 transition"
              >
                Case Study
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

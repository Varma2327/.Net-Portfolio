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
    title: "Centene Health Cloud – Member Enrollment & Provider Credentialing",
    stack: "Salesforce Health Cloud, Apex, LWC, MuleSoft, Platform Events, Azure DevOps, Git",
    description:
      "Architected secure, scalable solutions on Health Cloud to streamline member onboarding and provider credentialing, ensuring HIPAA compliance and data integrity.",
    highlights: [
      "Event-driven integrations with core systems via MuleSoft & Platform Events",
      "Reusable LWC UI framework for care coordinators & clinicians",
      "CI/CD with Azure DevOps + Git to cut deployment time and improve quality",
    ],
    tags: ["Health Cloud", "Apex", "LWC", "MuleSoft", "Platform Events", "CI/CD", "Azure DevOps", "HIPAA"],
    caseUrl: "#",
  },
  {
    title: "Financial Services Cloud – Loan Origination Enhancements",
    stack: "Salesforce FSC, Apex, LWC, Flows, Validation Rules, REST/SOAP",
    description:
      "Developed complex features on FSC to improve loan origination and client management with a mix of programmatic and declarative automation.",
    highlights: [
      "Apex services & optimized SOQL for performant processing",
      "Flows, Process Builder, and Validation Rules to boost operational efficiency",
      "Profiles/Permission Sets/OWD for secure access control",
    ],
    tags: ["Financial Services Cloud", "Apex", "LWC", "Flows", "Security", "REST", "SOAP"],
    caseUrl: "#",
  },
  {
    title: "Enterprise Integrations – Real-time Patient 360",
    stack: "Salesforce Platform Events, MuleSoft, Apex, REST/SOAP APIs",
    description:
      "Designed bi-directional integrations to aggregate healthcare data and surface a unified Patient 360 in Salesforce.",
    highlights: [
      "Platform Events patterns (publish/subscribe) for near real-time sync",
      "Robust API error handling & retry strategies",
      "Monitoring & logging for integration observability",
    ],
    tags: ["Integrations", "MuleSoft", "Platform Events", "REST", "SOAP"],
    caseUrl: "#",
  },
  {
    title: "LWC Component Library – Reusable UI System",
    stack: "Lightning Web Components, Apex, SLDS",
    description:
      "Built an internal LWC library to accelerate feature delivery and enforce consistency across business units.",
    highlights: [
      "Reusable components (data tables, forms, modals) wired to Apex services",
      "Accessibility-first patterns and responsive design",
      "Improved developer velocity with shared UI utilities",
    ],
    tags: ["LWC", "UI", "Apex", "SLDS"],
    caseUrl: "#",
  },
  {
    title: "Salesforce DevOps – Source-Driven CI/CD",
    stack: "Azure DevOps, Git, SFDX, Apex Tests, Change Sets",
    description:
      "Spearheaded CI/CD practices with automated testing and gated deployments to increase release reliability.",
    highlights: [
      "Automated pipelines with quality gates and test coverage checks (90%+)",
      "Branch strategy & code reviews to uphold standards",
      "SFDX project structure and deployment automation",
    ],
    tags: ["CI/CD", "Azure DevOps", "Git", "SFDX", "Testing"],
    caseUrl: "#",
  },
  {
    title: "Admin & Security Hardening",
    stack: "Salesforce Admin, Flows, Profiles, Permission Sets, OWD, Data Loader",
    description:
      "Hardened org security and streamlined operations with declarative automation and robust data practices.",
    highlights: [
      "Profiles/Permission Sets/Sharing Rules aligned to least-privilege",
      "Flows & approval processes to automate critical business steps",
      "Data Loader playbooks for safe sandbox→prod movements",
    ],
    tags: ["Admin", "Security", "Flows", "Data Loader"],
    caseUrl: "#",
  },
];

const CATEGORIES = [
  "All",
  "Health Cloud",
  "Financial Services Cloud",
  "LWC",
  "Apex",
  "Integrations",
  "CI/CD",
  "Admin",
] as const;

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
      {/* glow ring */}
      <div
        className="
          pointer-events-none absolute -inset-px rounded-2xl
          bg-[radial-gradient(60%_60%_at_50%_-10%,rgba(59,130,246,0.18),transparent)]
          opacity-0 transition-opacity duration-300 hover:opacity-100
        "
      />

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
                rel="noreferrer"
                className="inline-block px-4 py-2 rounded-xl border border-zinc-600 hover:bg-zinc-700 transition"
              >
                View Live
              </a>
            )}
            {project.caseUrl && (
              <a
                href={project.caseUrl}
                target="_blank"
                rel="noreferrer"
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

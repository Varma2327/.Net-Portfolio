export default function Resume() {
  const contact = {
    name: "AKHIL VARMA",
    phone: "+1 (774) 253 7137",
    email: "varma.svs23@gmail.com",
    location: "USA",
  };

  const summary =
    "Full Stack .NET Developer with 3+ years building scalable, secure applications using C#, ASP.NET Core, SQL Server, and Azure, plus modern React front-ends. Experienced designing and consuming REST APIs, implementing Entity Framework for data access, and deploying to Azure/AWS with CI/CD. Comfortable in Agile/Scrum, cross-functional collaboration, and production support. Passionate about clean code, readable architecture, and delivering business impact.";

  const experience = [
    {
      company: "Dish Network",
      location: "Texas, USA",
      title: ".NET Full Stack Developer",
      dates: "May 2024 – Present",
      bullets: [
        "Designed and implemented ASP.NET Core Web APIs integrated with SQL Server and React.js front-ends, enabling real-time reporting dashboards that improved operational visibility and reduced manual data preparation across business teams.",
        "Migrated several internal applications to Azure App Services and Azure SQL Database, enhancing scalability and uptime while aligning delivery with the organization’s cloud-first architecture and security guidelines.",
        "Automated build, test, and multi-environment deployments using GitHub Actions and Docker containers, improving release consistency, speeding feedback cycles, and materially reducing manual deployment effort and risk.",
        "Collaborated with QA engineers to establish unit and integration testing using xUnit and Postman collections, increasing release confidence and significantly reducing recurring regression issues in production.",
        "Authored and maintained Swagger/OpenAPI specifications to formalize service contracts, accelerate teammate onboarding, and improve collaboration with front-end, QA, and external partner teams integrating with our APIs.",
        "Worked within Agile ceremonies—refinement, planning, dailies, reviews, and retrospectives—to prioritize stories, manage scope, and deliver secure, maintainable features while addressing technical debt in parallel.",
      ],
    },
    {
      company: "Tata Consultancy Services (TCS)",
      location: "Hyderabad, India",
      title: "Software Engineer (.NET & SQL)",
      dates: "Apr 2021 – Aug 2022",
      bullets: [
        ".NET Core APIs were built with Entity Framework and LINQ to power enterprise retail workflows, providing real-time inventory and order management capabilities across distributed systems with thousands of active users.",
        "Designed, tuned, and reviewed SQL Server queries, views, triggers, and stored procedures to accelerate analytics dashboards, reducing heavy report generation times from hours to minutes for business leadership.",
        "Automated ETL processes and cross-system data migrations using C# and SQL Server Agent, eliminating repetitive manual reconciliation tasks and lowering error rates across legacy and modern platforms.",
        "Implemented role-based access control using .NET Identity with secure password flows and policy-based authorization, strengthening compliance, auditability, and protection of sensitive operational and financial data.",
        "Containerized services with Docker and integrated Jenkins pipelines to standardize builds, enforce automated quality gates, and streamline staged releases across development, QA, and production environments.",
        "Collaborated with business analysts, QA testers, and client stakeholders in Agile sprints to clarify requirements, validate acceptance criteria, and resolve production incidents through focused performance tuning and monitoring.",
      ],
    },
    {
      company: "VASR Info Tech",
      location: "Hyderabad, India",
      title: "Software Developer ",
      dates: "Dec 2020 – May 2021",
      bullets: [
        "Designed and developed React.js UI components for internal analytics dashboards, integrating them with ASP.NET Core Web APIs to present accurate, timely operational metrics for business stakeholders and teams.",
        "Built RESTful services in ASP.NET Core to synchronize structured SQL Server data with supplemental MongoDB documents, improving data consistency and reducing manual reconciliation across reporting surfaces.",
        "Assisted senior engineers refactoring legacy endpoints into modern .NET Core microservices, adopting modular patterns that improved maintainability, observability, and readiness for future feature expansion.",
        "Wrote unit tests with xUnit and partnered with QA to validate API workflows using Postman, helping reduce production defects and supporting smoother, lower-risk deployments across project milestones.",
      ],
    },
  ] as const;

  const skills = {
    backend: ["C#", "ASP.NET Core", "Web API", "Entity Framework", "LINQ", "SQL Server", "Node.js", "Express.js"],
    frontend: ["React.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Material UI"],
    databases: ["SQL Server", "MongoDB", "PostgreSQL", "MySQL"],
    cloudDevOps: ["Azure (App Services, Azure SQL, Functions, DevOps)", "AWS (Lambda, S3, CloudWatch)", "Docker", "GitHub Actions", "Jenkins"],
    toolsTesting: ["Visual Studio", "VS Code", "Postman", "Swagger", "xUnit", "Jest"],
  } as const;

  const certs = [
    "AWS Certified Developer – Associate",
    "Microsoft Azure Fundamentals (AZ-900) ",
    "Meta Front-End Developer Professional Certificate",
    "freeCodeCamp – JavaScript Algorithms and Data Structures",
  ];

  return (
    <section className="space-y-8">
      <header className="border-b border-zinc-800 pb-4">
        <h1 className="text-3xl font-bold tracking-tight">{contact.name}</h1>
        <p className="text-sm text-zinc-300">
          {contact.location} · {contact.phone} ·{" "}
          <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
    
      </header>

      <section>
        <h2 className="text-xl font-semibold mb-2">Summary</h2>
        <p className="text-zinc-200 leading-7">{summary}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Technical Skills</h2>
        <div className="grid md:grid-cols-2 gap-4 text-zinc-200">
          <SkillGroup label="Backend" items={skills.backend} />
          <SkillGroup label="Frontend" items={skills.frontend} />
          <SkillGroup label="Databases" items={skills.databases} />
          <SkillGroup label="Cloud & DevOps" items={skills.cloudDevOps} />
          <SkillGroup label="Tools & Testing" items={skills.toolsTesting} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Professional Experience</h2>
        <div className="flex flex-col gap-6">
          {experience.map((exp) => (
            <ExperienceCard key={exp.company} {...exp} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Certifications</h2>
        <ul className="list-disc ml-6 space-y-1 text-zinc-200">
          {certs.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </section>
    </section>
  );
}

function SkillGroup({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div className="bg-zinc-800 rounded-2xl p-4 shadow">
      <h3 className="font-semibold mb-2 text-zinc-100">{label}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="px-2 py-1 rounded-full bg-zinc-700 text-xs">{i}</li>
        ))}
      </ul>
    </div>
  );
}

function ExperienceCard({
  company,
  location,
  title,
  dates,
  bullets,
}: {
  company: string;
  location: string;
  title: string;
  dates: string;
  bullets: readonly string[];
}) {
  return (
    <article className="bg-zinc-800 rounded-2xl p-5 shadow">
      <header className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
        <h3 className="text-lg font-semibold text-zinc-100">{title} · {company}</h3>
        <p className="text-sm text-zinc-400">{location} · {dates}</p>
      </header>
      <ul className="mt-3 list-disc ml-6 space-y-2 text-zinc-200">
        {bullets.map((b, idx) => (
          <li key={idx} className="leading-7">{b}</li>
        ))}
      </ul>
    </article>
  );
}

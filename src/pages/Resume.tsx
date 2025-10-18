// src/pages/Resume.tsx
export default function Resume() {
  const contact = {
    name: "Sumanth Ippili",
    phone: "+1 (508) 762-8128",
    email: "Sumanthippili1121@gmail.com",
    location: "USA",
  };

  const summary =
    "Certified Salesforce Developer/Administrator with 3+ years of experience delivering secure, scalable, and high-performing solutions. Specializes in Salesforce Health Cloud and Financial Services Cloud, building with Apex and Lightning Web Components, and enabling enterprise-grade integrations (MuleSoft, REST/SOAP) and CI/CD pipelines (Azure DevOps, Git). Passionate about clean architecture, data integrity, and developer experience.";

  const experience = [
    {
      company: "Centene Corporation",
      location: "Kansas, USA",
      title: "Salesforce Developer",
      dates: "Jan 2025 – Present",
      bullets: [
        "Architected scalable Health Cloud solutions for member enrollment & provider credentialing, ensuring HIPAA compliance and data integrity.",
        "Implemented event-driven integrations with core systems and third-party healthcare APIs using MuleSoft and Platform Events for real-time Patient 360.",
        "Built advanced LWCs and a reusable UI framework to streamline care-coordinator workflows and boost productivity.",
        "Spearheaded CI/CD with Azure DevOps & Git to reduce deployment time and improve code quality; collaborated on solution design with architects.",
        "Mentored junior developers, promoted Apex/LWC best practices via code reviews and standards.",
      ],
    },
    {
      company: "Cognizant Technology Solutions",
      location: "Pune, India",
      title: "Salesforce Developer",
      dates: "Jul 2021 – Jun 2023",
      bullets: [
        "Delivered complex FSC features using Apex & LWC to enhance loan origination and client management.",
        "Configured Flows, Process Builder, and Validation Rules to improve operational efficiency and data quality.",
        "Modeled data with custom objects, layouts, record types; enforced security via Profiles, Permission Sets, Sharing & OWD.",
        "Integrated Salesforce with external systems using REST/SOAP; authored Apex Triggers & Tests achieving 90%+ coverage.",
        "Supported SDLC and deployments with Change Sets and SFDX; collaborated in Agile teams to resolve production issues.",
      ],
    },
    {
      company: "Cognizant Technology Solutions",
      location: "Pune, India",
      title: "Salesforce Developer (Intern)",
      dates: "Jan 2021 – Jun 2021",
      bullets: [
        "Gained hands-on experience with admin fundamentals, security model, and declarative automation (Flows, Process Builder).",
        "Built foundational Apex & LWC components; practiced source-driven development with SFDX and Git.",
        "Executed mock projects: custom objects, page layouts, and data operations with Data Loader.",
      ],
    },
  ] as const;

  const skills = {
    platforms: ["Salesforce (Sales, Service, Marketing, Experience Clouds)"],
    languages: ["Apex", "JavaScript", "HTML", "CSS", "SOQL", "SOSL", "XML"],
    declarative: ["Flows", "Process Builder", "Approval Processes", "Workflow Rules", "Validation Rules", "Lightning App Builder"],
    development: ["Lightning Web Components (LWC)", "Aura Components", "Visualforce", "Apex Classes/Controllers", "Apex Triggers", "Async Apex", "Batch", "Test Classes", "SOQL Optimization"],
    data: ["Data Loader", "Oracle", "SQL Databases", "Sandbox & Prod Environments", "Data Modeling"],
    integration: ["MuleSoft", "REST API", "SOAP API", "Salesforce REST API", "Workbench", "Platform Events"],
    securityDeploy: ["Profiles", "Roles", "Permission Sets", "Sharing Rules", "OWD", "Deployment Processes"],
    versionControl: ["Git", "GitHub", "Bitbucket", "Copado", "SFDX"],
    tools: ["Jira", "Miro", "Slack", "Confluence", "Reports & Dashboards", "Adobe Photoshop", "Teams", "Zoom", "Trello"],
    methods: ["Agile", "Scrum", "Salesforce SDLC"],
  } as const;

  const education = [
    {
      degree: "Master of Science in Information Technology",
      school: "Clark University, MA, USA",
      dates: "Aug 2023 – May 2025",
    },
    {
      degree: "Bachelor of Technology in Electronics & Communication Engineering",
      school: "Gandhi Institute of Technology and Management (GITAM), India",
      dates: "Jun 2017 – May 2021",
    },
  ] as const;

  const certs = [
    "Salesforce Certified AI Associate",
    "Salesforce Certified Agentforce Specialist",
    "Salesforce Certified Platform Administrator",
    "Salesforce Platform Developer",
    "Financial Services Cloud Accredited Professional",
  ];

  return (
    <section className="space-y-8">
      <header className="border-b border-zinc-800 pb-4">
        <h1 className="text-3xl font-bold tracking-tight">{contact.name}</h1>
        <p className="text-sm text-zinc-300">
          {contact.location} · {contact.phone} ·{" "}
          <a className="underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          {" · "}
          
        </p>
      </header>

      <section>
        <h2 className="text-xl font-semibold mb-2">Summary</h2>
        <p className="text-zinc-200 leading-7">{summary}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Technical Skills</h2>
        <div className="grid md:grid-cols-2 gap-4 text-zinc-200">
          <SkillGroup label="Platforms & Clouds" items={skills.platforms} />
          <SkillGroup label="Languages" items={skills.languages} />
          <SkillGroup label="Declarative Tools" items={skills.declarative} />
          <SkillGroup label="Development" items={skills.development} />
          <SkillGroup label="Data Management" items={skills.data} />
          <SkillGroup label="Integrations & Events" items={skills.integration} />
          <SkillGroup label="Security & Deployment" items={skills.securityDeploy} />
          <SkillGroup label="Version Control" items={skills.versionControl} />
          <SkillGroup label="Tools & Collaboration" items={skills.tools} />
          <SkillGroup label="Methods" items={skills.methods} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Professional Experience</h2>
        <div className="flex flex-col gap-6">
          {experience.map((exp) => (
            <ExperienceCard key={`${exp.company}-${exp.title}`} {...exp} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Education</h2>
        <div className="flex flex-col gap-3">
          {education.map((e) => (
            <EducationItem key={e.degree} {...e} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Certifications</h2>
        <ul className="list-disc ml-6 space-y-1 text-zinc-200">
          {certs.map((c) => (
            <li key={c}>{c}</li>
          ))}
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
          <li key={i} className="px-2 py-1 rounded-full bg-zinc-700 text-xs">
            {i}
          </li>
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
        <h3 className="text-lg font-semibold text-zinc-100">
          {title} · {company}
        </h3>
        <p className="text-sm text-zinc-400">
          {location} · {dates}
        </p>
      </header>
      <ul className="mt-3 list-disc ml-6 space-y-2 text-zinc-200">
        {bullets.map((b, idx) => (
          <li key={idx} className="leading-7">
            {b}
          </li>
        ))}
      </ul>
    </article>
  );
}

function EducationItem({
  degree,
  school,
  dates,
}: {
  degree: string;
  school: string;
  dates: string;
}) {
  return (
    <div className="bg-zinc-800 rounded-2xl p-4 shadow">
      <p className="font-semibold">{degree}</p>
      <p className="text-sm text-zinc-300">{school}</p>
      <p className="text-xs text-zinc-400">{dates}</p>
    </div>
  );
}

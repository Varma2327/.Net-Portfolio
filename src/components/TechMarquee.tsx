// src/components/TechMarquee.tsx
export default function TechMarquee() {
  const items = [
    // Core Salesforce Expertise
    "Salesforce", "Health Cloud", "Financial Services Cloud", "Experience Cloud",
    // Development
    "Apex", "Lightning Web Components (LWC)", "Aura Components", "Visualforce",
    // Declarative Tools
    "Flows", "Process Builder", "Validation Rules", "Approval Processes",
    // Integrations & APIs
    "MuleSoft", "REST API", "SOAP API", "Platform Events",
    // Data & Security
    "SOQL", "SOSL", "Data Loader", "Profiles", "Permission Sets", "OWD",
    // DevOps & Version Control
    "Azure DevOps", "Git", "GitHub", "Bitbucket", "Copado", "SFDX",
    // Collaboration & Methodologies
    "Agile", "Scrum", "Jira", "Confluence", "Slack",
  ];

  // duplicate to create seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-4 border-y border-zinc-800 bg-zinc-950/60">
      <div className="flex gap-6 animate-marquee whitespace-nowrap">
        {doubled.map((t, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full bg-zinc-800 text-sm font-medium text-gray-300 hover:bg-blue-600 hover:text-white transition"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

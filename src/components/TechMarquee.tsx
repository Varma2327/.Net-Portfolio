// src/components/TechMarquee.tsx
export default function TechMarquee() {
  const items = [
    "C#", "ASP.NET Core", "Entity Framework", "SQL Server",
    "Azure", "React", "TypeScript", "Tailwind", "Docker", "CI/CD",
  ];
  // duplicate to create seamless loop
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-4 border-y border-zinc-800 bg-zinc-950/60">
      <div className="flex gap-6 animate-marquee whitespace-nowrap">
        {doubled.map((t, i) => (
          <span key={i} className="px-3 py-1 rounded-full bg-zinc-800 text-sm">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

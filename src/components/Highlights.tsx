// src/components/Highlights.tsx
const ITEMS = [
  { k: "3+ yrs", v: "Professional Experience", icon: "💼" },
  { k: "5 Clouds", v: "Sales | Service | Experience | Health | Financial Services", icon: "☁️" },
  { k: "10+", v: "Enterprise Integrations (MuleSoft / APIs)", icon: "🔗" },
  { k: "5+", v: "Certifications & Accreditations", icon: "🎓" },
  { k: "Team Lead", v: "Mentored Junior Developers", icon: "🧠" },
  { k: "Agile", v: "End-to-End SDLC Delivery", icon: "⚙️" },
];

export default function Highlights() {
  return (
    <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {ITEMS.map((i) => (
        <article
          key={i.v}
          className="
            relative overflow-hidden
            rounded-2xl
            border border-zinc-700/60
            bg-gradient-to-b from-zinc-900/80 to-zinc-900/50
            shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
            backdrop-blur
            px-5 py-6
            transition
            hover:-translate-y-0.5 hover:border-zinc-500/70
          "
        >
          {/* subtle glow ring */}
          <div className="pointer-events-none absolute -inset-px rounded-2xl bg-[radial-gradient(60%_60%_at_50%_-10%,rgba(59,130,246,0.25),transparent)] opacity-0 transition-opacity duration-300 hover:opacity-100" />
          
          <div className="relative z-10 flex items-center gap-3">
            <span className="text-2xl select-none">{i.icon}</span>
            <div>
              <div className="text-2xl font-extrabold tracking-tight">{i.k}</div>
              <div className="text-sm text-zinc-400">{i.v}</div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

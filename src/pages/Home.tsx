// src/pages/Home.tsx
import { Typewriter } from "react-simple-typewriter";
import TechMarquee from "../components/TechMarquee";
import Highlights from "../components/Highlights";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-64px)] text-center px-4">
      {/* Soft gradient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_20%_20%,rgba(59,130,246,0.12),transparent),radial-gradient(50%_35%_at_80%_30%,rgba(147,51,234,0.12),transparent)]" />

      {/* Hero */}
      <Reveal>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Hi, I’m <span className="text-blue-400">Akhil Varma</span>
        </h1>
      </Reveal>

      <Reveal>
        <h2 className="mt-3 text-xl md:text-2xl font-semibold text-blue-400/90">
          <Typewriter
            words={[
              ".NET Developer",
              "Full Stack Engineer",
              "React Specialist",
            ]}
            loop={true}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1400}
          />
        </h2>
      </Reveal>

      <Reveal>
        <p className="mt-5 text-lg max-w-2xl mx-auto leading-relaxed text-zinc-300">
  <span className="shimmer-text font-semibold">
    .NET Full Stack Developer
  </span>{" "}
  specializing in C#, ASP.NET Core, SQL Server, Azure, and React — building secure APIs,
  scalable cloud systems, and seamless user experiences.
</p>


      </Reveal>

      {/* Buttons */}
      <Reveal>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="/resume"
             className="px-6 py-3 rounded-xl border border-zinc-600 hover:bg-zinc-800 transition"
          >
            View Resume
          </a>
          <a
            href="/projects"
            className="px-6 py-3 rounded-xl border border-zinc-600 hover:bg-zinc-800 transition"
          >
            View Projects
          </a>
        </div>
      </Reveal>

      {/* Tech Marquee */}
      <Reveal>
        <div className="mt-12 w-full">
          <TechMarquee />
        </div>
      </Reveal>

      {/* Highlights */}
      <Reveal>
        <Highlights />
      </Reveal>
    </section>
  );
}

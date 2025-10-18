// src/App.tsx
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "relative px-1 py-1 transition",
          "text-zinc-300 hover:text-white",
          isActive ? "text-white" : "",
        ].join(" ")
      }
    >
      <span className="after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-blue-500 after:transition-all after:duration-200 after:w-0 hover:after:w-full">
        {children}
      </span>
    </NavLink>
  );
}

export default function App() {
  return (
    <div className="min-h-screen w-screen bg-zinc-900 text-zinc-100 overflow-x-hidden">
      {/* Skip link for accessibility */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-blue-600 text-white px-3 py-2 rounded"
      >
        Skip to content
      </a>

      {/* Top Nav */}
      <nav className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
          {/* Brand */}
          <div className="mr-auto">
            <NavLink to="/" className="block">
              <div className="text-sm uppercase tracking-widest text-zinc-400">Sumanth Ippili</div>
            </NavLink>
          </div>

          {/* Links */}
          <div className="flex items-center gap-5">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/projects">Projects</NavItem>
            <NavItem to="/resume">Resume</NavItem>
            <NavItem to="/contact">Contact</NavItem>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main id="content" className="max-w-5xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          {/* Optional: simple 404 */}
          <Route path="*" element={<p className="text-zinc-400">Page not found.</p>} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-zinc-400 flex flex-col sm:flex-row gap-2 sm:gap-6 items-center justify-between">
          <span>© {new Date().getFullYear()} Sumanth Ippili</span>
          <span className="opacity-80">
            Built with React • Tailwind • Framer Motion • Deployed on your favorite host
          </span>
        </div>
      </footer>
    </div>
  );
}

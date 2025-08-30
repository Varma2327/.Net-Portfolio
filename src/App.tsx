import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";

export default function App() {
  return (
     <div className="min-h-screen w-screen bg-zinc-900 text-zinc-100 overflow-x-hidden">
      <nav className="sticky top-0 bg-zinc-950/80 backdrop-blur border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex gap-6">
          <NavLink to="/" className="hover:underline">Home</NavLink>
          <NavLink to="/projects" className="hover:underline">Projects</NavLink>
          <NavLink to="/resume" className="hover:underline">Resume</NavLink>
          <NavLink to="/contact" className="hover:underline">Contact</NavLink>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}

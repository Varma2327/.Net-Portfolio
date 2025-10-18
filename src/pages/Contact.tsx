// src/pages/Contact.tsx
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    // helpful defaults for your inbox
    if (!data.get("_subject")) {
      data.append("_subject", "New inquiry for Sumanth Ippili — Salesforce Developer");
    }
    data.append("recipient", "Sumanthippili1121@gmail.com");

    try {
      const res = await fetch("https://formspree.io/f/xvgwlwdk", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("ok");
        setMessage("✅ Thanks! Your message has been sent.");
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        setStatus("error");
        setMessage(json?.error || "❌ Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("❌ Network error. Please try again.");
    }
  }

  return (
    <section className="max-w-5xl mx-auto">
      <div className="grid gap-8 md:grid-cols-5">
        {/* Left side: info */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 rounded-2xl border border-zinc-700/70 bg-zinc-900/60 p-6"
        >
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-2 text-zinc-300">
            I’d love to hear from you. Send a message using the form, or reach out directly:
          </p>

          <ul className="mt-4 space-y-2 text-zinc-200">
            <li>
              📧 Email:{" "}
              <a className="underline" href="mailto:Sumanthippili1121@gmail.com">
                Sumanthippili1121@gmail.com
              </a>
            </li>
            <li>
              📞 Phone:{" "}
              <a className="underline" href="tel:+15087628128">
                +1 (508) 762-8128
              </a>
            </li>
          </ul>
        </motion.aside>

        {/* Right side: form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-3 rounded-2xl border border-zinc-700/70 bg-zinc-900/60 p-6"
        >
          {message && (
            <div
              className={`mb-4 rounded-xl px-4 py-3 text-sm ${
                status === "ok"
                  ? "bg-emerald-900/30 border border-emerald-700/60 text-emerald-300"
                  : "bg-rose-900/30 border border-rose-700/60 text-rose-300"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            {/* honeypot */}
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name" name="name" type="text" autoComplete="name" required />
              <Field label="Your email" name="email" type="email" autoComplete="email" required />
            </div>

            <FieldArea label="Your message" name="message" rows={6} required />

            {/* Send button (two-state, never white) */}
            {status === "sending" ? (
              <button type="button" className="btn is-disabled w-full sm:w-auto">
                Sending…
              </button>
            ) : (
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn w-full sm:w-auto"
              >
                Send
              </motion.button>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

/* Small field components */
function Field(props: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  const { label, name, type = "text", autoComplete, required } = props;
  return (
    <label className="block">
      <span className="block text-sm text-zinc-400 mb-1">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 px-3 py-3
                   text-zinc-100 placeholder-zinc-500
                   outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
        placeholder={label}
      />
    </label>
  );
}

function FieldArea(props: { label: string; name: string; rows?: number; required?: boolean }) {
  const { label, name, rows = 6, required } = props;
  return (
    <label className="block">
      <span className="block text-sm text-zinc-400 mb-1">{label}</span>
      <textarea
        name={name}
        rows={rows}
        required={required}
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 px-3 py-3
                   text-zinc-100 placeholder-zinc-500
                   outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
        placeholder={label}
      />
    </label>
  );
}

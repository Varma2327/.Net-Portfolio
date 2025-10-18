// src/components/ContactForm.tsx
import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <motion.form
      action="https://formspree.io/f/xvgwlwdk"
      method="POST"
      className="mt-6 space-y-3 max-w-md"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Hidden helpers */}
      <input type="hidden" name="_subject" value="New inquiry for Sumanth Ippili — Salesforce Developer" />
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
      {/* Not required by Formspree, but useful if you route later */}
      <input type="hidden" name="recipient" value="Sumanthippili1121@gmail.com" />

      <motion.input
        name="name"
        required
        placeholder="Your name"
        aria-label="Your name"
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      />

      <motion.input
        type="email"
        name="email"
        required
        placeholder="Your email"
        aria-label="Your email"
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      />

      <motion.input
        type="text"
        name="company"
        placeholder="Company (optional)"
        aria-label="Company"
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25 }}
      />

      <motion.select
        name="topic"
        aria-label="Topic"
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3"
        defaultValue=""
        required
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.28 }}
      >
        <option value="" disabled>
          What’s this about?
        </option>
        <option>Salesforce Development</option>
        <option>Salesforce Administrator</option>
        <option>Salesforce Engineer</option>
      </motion.select>

      <motion.textarea
        name="message"
        required
        placeholder="Your message"
        aria-label="Your message"
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3 h-32"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      />

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition text-white font-medium"
      >
        Send to Sumanth
      </motion.button>

      {/* Small note under the form */}
      <p className="text-xs opacity-60">
        I’ll reply from <span className="underline">Sumanthippili1121@gmail.com</span>.
      </p>
    </motion.form>
  );
}

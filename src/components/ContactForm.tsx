// src/components/ContactForm.tsx
import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <motion.form
      action="https://formspree.io/f/xzzaeede"
      method="POST"
      className="mt-6 space-y-3 max-w-md"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.input
        name="name"
        required
        placeholder="Your name"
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
        className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      />
      <motion.textarea
        name="message"
        required
        placeholder="Your message"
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
        Send
      </motion.button>
    </motion.form>
  );
}

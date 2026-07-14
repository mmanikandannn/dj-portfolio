import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section-pad relative">
      <SectionHeading eyebrow="Get in Touch" title="Send a Message" />
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        onSubmit={handleSubmit}
        className="max-w-2xl glass glow-border rounded-3xl p-7 md:p-10 space-y-6"
      >
        <div className="grid sm:grid-cols-2 gap-6">
          <label className="block">
            <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Name</span>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              placeholder="Your name"
              className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25 transition-colors"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Email</span>
            <input
              required
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              placeholder="you@email.com"
              className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25 transition-colors"
            />
          </label>
        </div>
        <label className="block">
          <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Message</span>
          <textarea
            required
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="Tell me what's on your mind..."
            className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25 transition-colors resize-none"
          />
        </label>
        <button type="submit" className="btn-primary cursor-hover">
          {status === "sent" ? "Message Sent ✓" : "Send Message"}
        </button>
      </motion.form>
    </section>
  );
}

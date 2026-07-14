import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="section-pad relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl mx-auto text-center glass glow-border rounded-3xl py-16 px-8"
      >
        <span className="text-5xl text-cyan-300/40 font-display leading-none">"</span>
        <p className="font-display text-2xl md:text-3xl text-bone mt-2">
          More audience feedback coming soon.
        </p>
        <p className="mt-4 text-white/40 text-sm tracking-wide">
          New listener stories will be featured here as the community grows.
        </p>
      </motion.div>
    </section>
  );
}

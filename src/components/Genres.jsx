import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import genres from "../data/genres";

export default function Genres() {
  return (
    <section id="genres" className="section-pad relative">
      <SectionHeading eyebrow="The Sound" title="Genres I Play" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {genres.map((g, i) => (
          <motion.div
            key={g.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -6 }}
            className="relative rounded-2xl p-8 glass border border-white/10 overflow-hidden cursor-hover transition-shadow duration-500 hover:shadow-glow"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-cyan-400/10 blur-3xl group-hover:opacity-100" />
            <span className="font-mono text-xs text-white/30">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-2xl text-bone mt-4 mb-2">{g.name}</h3>
            <p className="text-sm text-white/50">{g.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

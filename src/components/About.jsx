import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const stats = [
  { value: "10+", label: "DJ Mixes" },
  { value: "100%", label: "Independent Artist" },
  { value: "↗", label: "Growing Audience" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="The Artist" title="About" />
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="text-xl md:text-3xl font-light leading-relaxed text-white/85 max-w-3xl"
        >
          I am an independent DJ passionate about electronic music, energetic
          mixes and creating unforgettable musical journeys. Every mix is
          carefully crafted to tell a story through sound.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.15 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {stats.map((s) => (
            <div key={s.label} className="glass glow-border rounded-2xl p-8 text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-gradient mb-2">{s.value}</div>
              <div className="font-mono text-xs tracking-widest uppercase text-white/50">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

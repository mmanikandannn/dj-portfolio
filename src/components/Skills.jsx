import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import skills from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <SectionHeading eyebrow="Craft" title="Skills in Progress" />
      <div className="max-w-3xl space-y-7">
        {skills.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <div className="flex justify-between items-baseline mb-2">
              <span className="font-display text-base md:text-lg text-bone">
                {s.name} {s.learning && <span className="text-xs font-mono text-neon ml-2">(Learning)</span>}
              </span>
              <span className="font-mono text-xs text-white/40">{s.level}%</span>
            </div>
            <div className="h-[3px] w-full bg-white/8 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${s.level}%` }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, delay: i * 0.05, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-cyan-300 via-electric to-neon"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import timeline from "../data/timeline";

export default function Timeline() {
  return (
    <section id="journey" className="section-pad relative">
      <SectionHeading eyebrow="The Journey" title="Timeline" />
      <div className="relative max-w-3xl">
        <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-cyan-300 via-electric to-neon opacity-40" />
        <div className="space-y-14">
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-10 md:pl-12"
            >
              <span className="absolute left-0 top-1 w-4 h-4 rounded-full bg-void border-2 border-cyan-300" style={{ boxShadow: "0 0 12px #00f0ff" }} />
              <p className="font-mono text-xs tracking-widest text-cyan-300 mb-2">{t.year}</p>
              <h3 className="font-display text-2xl md:text-3xl text-bone mb-3">{t.title}</h3>
              <p className="text-white/55 max-w-xl leading-relaxed">{t.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

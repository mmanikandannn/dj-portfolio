import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import socials from "../data/socials";
import { YouTubeIcon, InstagramIcon, FacebookIcon, MailIcon } from "./icons";

const iconMap = { YouTubeIcon, InstagramIcon, FacebookIcon, MailIcon };

export default function Social() {
  return (
    <section className="section-pad relative">
      <SectionHeading eyebrow="Connect" title="Follow the Journey" align="center" />
      <div className="flex flex-wrap justify-center gap-5 max-w-3xl mx-auto">
        {socials.map((s, i) => {
          const Icon = iconMap[s.icon];
          return (
            <motion.a
              key={s.name}
              href={s.href}
              target={s.name === "Email" ? undefined : "_blank"}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="cursor-hover flex items-center gap-3 glass border border-white/10 rounded-full px-6 py-3 hover:border-cyan-300/60 hover:shadow-glow-sm transition-all duration-300"
            >
              <Icon className="w-5 h-5 text-cyan-300" />
              <span className="font-mono text-xs tracking-widest uppercase text-white/70">{s.name}</span>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

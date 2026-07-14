import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const images = [
  { src: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?q=80&w=1200&auto=format&fit=crop", alt: "DJ turntable close-up" },
  { src: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=1200&auto=format&fit=crop", alt: "Laser lights in a dark room" },
  { src: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop", alt: "DJ mixer controls" },
  { src: "https://images.unsplash.com/photo-1546528377-79b22f9a6c1a?q=80&w=1200&auto=format&fit=crop", alt: "Headphones on a mixing desk" },
  { src: "https://images.unsplash.com/photo-1571935441005-15bcd7e1ae8d?q=80&w=1200&auto=format&fit=crop", alt: "Crowd silhouettes under lights" },
  { src: "https://images.unsplash.com/photo-1583244532610-2a4f6c2a0e85?q=80&w=1200&auto=format&fit=crop", alt: "Abstract laser beams" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad relative">
      <SectionHeading eyebrow="Visuals" title="Gallery" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {images.map((img, i) => (
          <motion.div
            key={img.alt}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            className={`relative overflow-hidden rounded-xl group cursor-hover ${i === 0 || i === 4 ? "row-span-2" : ""}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
              style={{ aspectRatio: i === 0 || i === 4 ? "3/4" : "4/3" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-cyan-300/50 transition-all duration-500 rounded-xl" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

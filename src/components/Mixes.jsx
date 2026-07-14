import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import mixes from "../data/mixes";

function MixCard({ mix, index }) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      className="group relative rounded-2xl overflow-hidden glass glow-border transition-transform duration-500 hover:-translate-y-2 hover:shadow-glow cursor-hover"
    >
      <div className="relative aspect-video bg-ink overflow-hidden">
        {playing ? (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${mix.videoId}?autoplay=1&rel=0`}
            title={mix.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 w-full h-full"
            aria-label={`Play ${mix.title}`}
          >
            <img
              src={`https://img.youtube.com/vi/${mix.videoId}/hqdefault.jpg`}
              alt={`${mix.title} thumbnail`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-transparent" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-16 h-16 rounded-full bg-cyan-300/10 border border-cyan-300/50 flex items-center justify-center backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-300/20 group-hover:shadow-glow-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#00f0ff"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
            <span className="absolute top-3 right-3 font-mono text-[0.65rem] tracking-widest bg-void/70 border border-white/10 rounded-full px-3 py-1 text-white/70">
              {mix.duration}
            </span>
          </button>
        )}
      </div>

      <div className="p-5">
        <p className="eyebrow !text-electric mb-2">{mix.genre}</p>
        <h3 className="font-display text-lg text-bone mb-4">{mix.title}</h3>
        <a
          href={`https://www.youtube.com/watch?v=${mix.videoId}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-white/60 hover:text-cyan-300 transition-colors"
        >
          Watch on YouTube
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H8M17 7v9" /></svg>
        </a>
      </div>
    </motion.div>
  );
}

export default function Mixes() {
  return (
    <section id="mixes" className="section-pad relative">
      <SectionHeading eyebrow="Latest Mixes" title="The Mix Vault" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {mixes.map((mix, i) => (
          <MixCard key={mix.id} mix={mix} index={i} />
        ))}
      </div>
      <p className="mt-10 text-center text-white/40 text-sm font-mono tracking-wide">
        10 mixes uploaded — more dropping regularly on YouTube.
      </p>
    </section>
  );
}

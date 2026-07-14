import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import ThreeBackground from "./ThreeBackground";
import FloatingParticles from "./FloatingParticles";
import TextType from "./TextType";
import CircularText from "./CircularText";
import ElectricBorder from "./ElectricBorder";

export default function Hero() {
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const imgRef = useRef(null);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.9, defaults: { ease: "power4.out" } });
    tl.fromTo(imgRef.current, { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 1.6 })
      .fromTo(
        titleRef.current.children,
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.08 },
        "-=1.2"
      )
      .fromTo(subRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.5")
      .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.5");

    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      gsap.to(imgRef.current, { x, y, duration: 0.8, ease: "power3.out" });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" ref={sectionRef} className="relative h-[100svh] w-full overflow-hidden flex items-center justify-center">
      <ThreeBackground />
      <FloatingParticles count={20} />
      <div className="absolute inset-0 bg-grain z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-void/20 via-transparent to-void z-[2]" />

      {/* DJ image */}
      <div
        ref={imgRef}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] sm:w-[360px] md:w-[460px] h-[55svh] md:h-[70svh] z-[3] opacity-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(0,240,255,0.0), rgba(0,0,0,0.0)), url('https://images.unsplash.com/photo-1571266028243-d220c9e2b1f6?q=80&w=1200&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
          filter: "grayscale(0.4) contrast(1.1)",
        }}
      >
        <div className="absolute inset-0 mix-blend-screen bg-gradient-to-t from-cyan-400/20 via-transparent to-neon/10" />
      </div>

      <div className="relative z-[4] text-center px-6 flex flex-col items-center">
        <p className="eyebrow mb-5">Independent · Electronic Music ·  RAPPER   ·  MULTI-GENRE  ·  MUSIC EXPLORER</p>
        <h1 ref={titleRef} className="font-display font-black text-[14vw] sm:text-[9vw] md:text-[6.2vw] leading-[0.95] text-bone overflow-hidden">
          <span className="inline-block">DJ</span>{" "}
          <span className="inline-block text-gradient">CHEMBOI</span>
        </h1>
        <p ref={subRef} className="mt-6 max-w-xl text-sm md:text-base text-white/60 tracking-wide min-h-[1.5em]">
          <TextType
            text={[
              "DJ — Psytrance sets that build all night.",
              "HiTech · Hard Techno · Progressive House.",
              "Techno · EDM · Hip Hop, all one dancefloor.",
            ]}
            typingSpeed={45}
            deletingSpeed={25}
            pauseDuration={1600}
            cursorCharacter="_"
          />
        </p>
        <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
          <ElectricBorder color="#00f0ff" speed={1} chaos={0.1} thickness={1.5} style={{ borderRadius: 999 }}>
            <button onClick={() => navigate("/booking")} className="btn-primary cursor-hover">
              Book Now
            </button>
          </ElectricBorder>
          <button onClick={() => scrollTo("mixes")} className="btn-ghost cursor-hover">
            Listen Mixes
          </button>
          <button onClick={() => navigate("/shop")} className="btn-ghost cursor-hover">
            Shop Merch
          </button>
        </div>
      </div>

      <div className="hidden md:flex absolute top-28 right-8 md:right-14 z-[4] items-center justify-center text-cyan-300/80 cursor-hover">
        <CircularText
          text="BOOK * DJ CHEMBOI * LIVE SETS * "
          onHover="speedUp"
          spinDuration={22}
          size={130}
        />
        <span className="absolute w-2 h-2 rounded-full bg-cyan-300 shadow-glow-sm" />
      </div>

      <button
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[4] flex flex-col items-center gap-2 cursor-hover"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[0.6rem] tracking-widest text-white/40">SCROLL</span>
        <span className="w-[1px] h-10 bg-gradient-to-b from-cyan-300 to-transparent relative overflow-hidden">
          <span className="absolute top-0 left-0 w-full h-3 bg-cyan-300" style={{ animation: "scrollDot 1.8s ease-in-out infinite" }} />
        </span>
      </button>
      <style>{`
        @keyframes scrollDot {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(40px); opacity: 0; }
        }
      `}</style>
    </section>
  );
}

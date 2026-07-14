import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onDone }) {
  const [hide, setHide] = useState(false);
  const barRef = useRef(null);
  const wrapRef = useRef(null);
  const pctRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrapRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
          onComplete: () => {
            setHide(true);
            onDone?.();
          },
        });
      },
    });

    const counter = { val: 0 };
    tl.to(counter, {
      val: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        if (pctRef.current) pctRef.current.textContent = Math.floor(counter.val);
        if (barRef.current) barRef.current.style.width = `${counter.val}%`;
      },
    });

    return () => tl.kill();
  }, [onDone]);

  if (hide) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[10000] bg-void flex flex-col items-center justify-center"
    >
      <div className="font-display text-2xl md:text-3xl tracking-widest2 text-bone mb-6">
        DJ<span className="text-cyan-300">CHEMBOI</span>
      </div>
      <div className="w-56 md:w-72 h-[2px] bg-white/10 overflow-hidden rounded-full">
        <div ref={barRef} className="h-full w-0 bg-gradient-to-r from-cyan-300 via-electric to-neon" />
      </div>
      <div className="mt-4 font-mono text-xs tracking-widest text-white/40">
        LOADING <span ref={pctRef}>0</span>%
      </div>
    </div>
  );
}

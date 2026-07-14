import { useMemo, useState } from "react";

/**
 * CircularText — text arranged in a ring that spins continuously,
 * speeding up (or pausing) on hover. Pure SVG, no extra deps.
 *
 * Props:
 *  - text: string                 e.g. "BOOK*DJ*CHEMBOI*LIVE*SETS*"
 *  - onHover: "speedUp" | "slowDown" | "pause" | "none"   default "speedUp"
 *  - spinDuration: number (s)     base rotation duration, default 20
 *  - size: number (px)            default 140
 *  - className: string
 *  - color: string                text color, default currentColor
 */
export default function CircularText({
  text = "",
  onHover = "speedUp",
  spinDuration = 20,
  size = 140,
  className = "",
  color = "currentColor",
}) {
  const [hovered, setHovered] = useState(false);
  const id = useMemo(() => `circular-text-${Math.random().toString(36).slice(2, 9)}`, []);

  const duration = (() => {
    if (!hovered) return spinDuration;
    if (onHover === "speedUp") return Math.max(spinDuration / 4, 2);
    if (onHover === "slowDown") return spinDuration * 2.5;
    if (onHover === "pause") return spinDuration; // handled via animationPlayState
    return spinDuration;
  })();

  const paused = hovered && onHover === "pause";
  const radius = size / 2 - 10;

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        style={{
          animation: `circularTextSpin ${duration}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
          transition: "animation-duration 0.4s ease",
        }}
      >
        <defs>
          <path
            id={id}
            d={`M ${size / 2},${size / 2} m -${radius},0 a ${radius},${radius} 0 1,1 ${
              radius * 2
            },0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <text fill={color} fontSize={size * 0.082} letterSpacing="0.15em" className="font-mono uppercase">
          <textPath href={`#${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <style>{`
        @keyframes circularTextSpin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

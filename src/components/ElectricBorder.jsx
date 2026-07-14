import { useMemo } from "react";

/**
 * ElectricBorder — wraps children in a glowing, flickering animated border.
 * SVG feTurbulence + feDisplacementMap gives the border a "live current" wobble.
 * Inspired by @BalintFerenczy's electric-border CodePen concept.
 *
 * Props:
 *  - color: string          stroke/glow color, default "#00f0ff"
 *  - speed: number          animation speed multiplier, default 1
 *  - chaos: number          turbulence intensity, default 0.12
 *  - thickness: number      border thickness in px, default 2
 *  - style: object          extra styles for the outer wrapper
 *  - className: string
 */
export default function ElectricBorder({
  children,
  color = "#00f0ff",
  speed = 1,
  chaos = 0.12,
  thickness = 2,
  style = {},
  className = "",
}) {
  const id = useMemo(() => `electric-border-${Math.random().toString(36).slice(2, 9)}`, []);
  const dur = Math.max(0.6, 2.4 / speed);

  return (
    <div className={`relative isolate ${className}`} style={{ ...style }}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency={0.01 + chaos * 0.4} numOctaves="2" seed="7" result="noise">
            <animate attributeName="baseFrequency" dur={`${dur}s`} values={`${0.01 + chaos * 0.2};${0.01 + chaos * 0.5};${0.01 + chaos * 0.2}`} repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={chaos * 40} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* animated border layer */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          border: `${thickness}px solid ${color}`,
          filter: `url(#${id})`,
          opacity: 0.9,
        }}
      />
      {/* soft outer glow */}
      <div
        className="pointer-events-none absolute -inset-1 rounded-[inherit] blur-md opacity-40"
        style={{
          boxShadow: `0 0 24px ${color}, 0 0 48px ${color}`,
          animation: `electricPulse ${dur * 1.6}s ease-in-out infinite`,
        }}
      />

      <div className="relative z-10">{children}</div>

      <style>{`
        @keyframes electricPulse {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.55; }
        }
      `}</style>
    </div>
  );
}

// Ambient animated equalizer bars used as a section divider / background texture.
export default function Equalizer({ bars = 40, className = "" }) {
  return (
    <div className={`flex items-end gap-[3px] h-10 opacity-50 ${className}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="w-[3px] bg-gradient-to-t from-cyan-400 via-electric to-neon rounded-full"
          style={{
            animation: `eq 1.1s ease-in-out ${(i % 7) * 0.08}s infinite alternate`,
            height: `${20 + ((i * 37) % 60)}%`,
          }}
        />
      ))}
      <style>{`
        @keyframes eq {
          0% { transform: scaleY(0.3); opacity: 0.5; }
          100% { transform: scaleY(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

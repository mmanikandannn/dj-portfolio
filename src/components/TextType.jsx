import { useEffect, useRef, useState } from "react";

/**
 * TextType — cycles through an array of strings with a typewriter effect.
 * Lightweight, dependency-free (no GSAP/Framer needed).
 *
 * Props:
 *  - text: string | string[]            content to type
 *  - typingSpeed: number (ms/char)      default 75
 *  - deletingSpeed: number (ms/char)    default 50
 *  - pauseDuration: number (ms)         pause once fully typed, default 1500
 *  - loop: boolean                      default true
 *  - showCursor: boolean                default true
 *  - cursorCharacter: string            default "_"
 *  - cursorBlinkDuration: number (s)    default 0.5
 *  - className: string                  applied to the wrapping span
 */
export default function TextType({
  text,
  typingSpeed = 75,
  deletingSpeed = 50,
  pauseDuration = 1500,
  loop = true,
  showCursor = true,
  cursorCharacter = "_",
  cursorBlinkDuration = 0.5,
  className = "",
}) {
  const strings = Array.isArray(text) ? text : [text];
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | pausing | deleting
  const timeoutRef = useRef(null);

  useEffect(() => {
    const current = strings[index % strings.length] || "";

    if (phase === "typing") {
      if (display.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplay(current.slice(0, display.length + 1));
        }, typingSpeed);
      } else {
        timeoutRef.current = setTimeout(() => setPhase("pausing"), pauseDuration);
      }
    } else if (phase === "pausing") {
      timeoutRef.current = setTimeout(() => {
        if (strings.length > 1 || loop) setPhase("deleting");
      }, 10);
    } else if (phase === "deleting") {
      if (display.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplay(current.slice(0, display.length - 1));
        }, deletingSpeed);
      } else {
        const next = (index + 1) % strings.length;
        if (next === 0 && !loop) return;
        setIndex(next);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [display, phase, index]);

  return (
    <span className={className}>
      {display}
      {showCursor && (
        <span
          aria-hidden="true"
          style={{
            display: "inline-block",
            marginLeft: 2,
            animation: `textTypeBlink ${cursorBlinkDuration}s steps(1) infinite`,
          }}
        >
          {cursorCharacter}
        </span>
      )}
      <style>{`
        @keyframes textTypeBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
      `}</style>
    </span>
  );
}

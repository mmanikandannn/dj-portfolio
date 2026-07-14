/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        ink: "#0a0a0d",
        panel: "#0c0d12",
        electric: "#2b6dff",
        neon: "#9b3bff",
        cyan: "#00f0ff",
        bone: "#f4f4f6",
      },
      fontFamily: {
        display: ["'Unbounded'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      boxShadow: {
        glow: "0 0 30px rgba(0,240,255,0.25), 0 0 80px rgba(155,59,255,0.15)",
        "glow-sm": "0 0 16px rgba(0,240,255,0.35)",
      },
    },
  },
  plugins: [],
};

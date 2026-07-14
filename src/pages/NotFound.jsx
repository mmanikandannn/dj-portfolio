import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-void flex flex-col items-center justify-center gap-6 text-center px-6">
      <p className="eyebrow">Error 404</p>
      <h1 className="font-display text-5xl md:text-7xl text-gradient">Signal Lost</h1>
      <p className="text-white/50 max-w-md">The page you're looking for drifted off into the void.</p>
      <Link to="/" className="btn-primary cursor-hover">Back to Home</Link>
    </main>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Couldn't create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative bg-void min-h-screen flex items-center justify-center px-6 py-32">
      <div className="bg-grain absolute inset-0 -z-10" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass glow-border rounded-2xl p-8 md:p-10"
      >
        <p className="eyebrow mb-3 text-center">Join The Movement</p>
        <h1 className="font-display text-3xl text-bone text-center mb-8">Create Account</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Full Name</span>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Email</span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@email.com"
              className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">Password</span>
            <input
              required
              type="password"
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="mt-2 w-full bg-transparent border-b border-white/15 focus:border-cyan-300 outline-none py-2 text-bone placeholder-white/25"
            />
          </label>

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center cursor-hover disabled:opacity-50">
            {loading ? "Creating account..." : "Register"}
          </button>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </form>

        <p className="text-center text-white/40 text-sm mt-8">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-300 hover:underline cursor-hover">Login</Link>
        </p>
      </motion.div>
    </main>
  );
}

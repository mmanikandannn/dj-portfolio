import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { SearchIcon } from "../components/icons";
import { fetchProducts, fetchCategories } from "../api/catalog";

export default function Shop() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategories()
      .then((cats) => setCategories(cats.map((c) => c.name)))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    const timeout = setTimeout(() => {
      fetchProducts({ category: activeCategory, search: query })
        .then(setProducts)
        .catch(() => setError("Couldn't reach the store right now. Is the backend running?"))
        .finally(() => setLoading(false));
    }, 250); // light debounce for the search box
    return () => clearTimeout(timeout);
  }, [activeCategory, query]);

  return (
    <main className="relative bg-void min-h-screen pt-32 section-pad">
      <div className="bg-grain absolute inset-0 -z-10" />

      <SectionHeading eyebrow="Official Merch" title="Shop The Drop" />

      <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between mb-10">
        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`cursor-hover px-4 py-2 rounded-full text-xs font-mono tracking-widest uppercase border transition-all ${
                activeCategory === c
                  ? "bg-gradient-to-r from-cyan-400 to-electric text-white border-transparent shadow-glow-sm"
                  : "border-white/15 text-white/60 hover:text-cyan-300 hover:border-cyan-300/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <SearchIcon className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full glass rounded-full pl-11 pr-4 py-3 text-sm text-bone placeholder:text-white/40 outline-none focus:border-cyan-300/50 border border-white/10"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl aspect-[4/5] animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <p className="text-red-400/80 font-mono text-sm py-20 text-center">{error}</p>
      ) : products.length === 0 ? (
        <p className="text-white/50 font-body py-20 text-center">No products match your search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 glass glow-border rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div>
          <p className="eyebrow mb-3">Can't decide?</p>
          <h3 className="font-display text-2xl md:text-3xl text-bone">DM for custom bundle pricing on bulk fest orders.</h3>
        </div>
        <a href="/booking" className="btn-primary cursor-hover whitespace-nowrap">
          Contact Us
        </a>
      </motion.div>
    </main>
  );
}

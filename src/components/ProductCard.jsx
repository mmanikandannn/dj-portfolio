import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CartIcon, StarIcon } from "./icons";
import { useCart } from "../context/CartContext";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();

  const inStock = product.in_stock ?? product.stock > 0;
  const image = product.image || FALLBACK_IMAGE;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      className="glass glow-border rounded-2xl overflow-hidden group flex flex-col"
    >
      <Link to={`/shop/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden cursor-hover">
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-70" />
        {product.tag && (
          <span className="absolute top-3 left-3 font-mono text-[0.6rem] tracking-widest uppercase px-2.5 py-1 rounded-full bg-black/60 border border-cyan-300/40 text-cyan-300">
            {product.tag}
          </span>
        )}
        {!inStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/70 font-display text-xs tracking-widest uppercase text-white/70">
            Sold Out
          </span>
        )}
      </Link>

      <div className="p-5 flex flex-col gap-2 flex-1">
        <p className="eyebrow !text-[0.6rem]">{product.category}</p>
        <Link to={`/shop/${product.slug}`} className="cursor-hover">
          <h3 className="font-display text-base text-bone leading-snug hover:text-cyan-300 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 text-cyan-300/80 text-xs">
          <StarIcon className="w-3.5 h-3.5" />
          <span className="font-mono">{product.rating}</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg text-bone">₹{product.price}</span>
            {product.compare_at_price && (
              <span className="text-xs text-white/40 line-through">₹{product.compare_at_price}</span>
            )}
          </div>
          <button
            disabled={!inStock}
            onClick={() => inStock && addItem(product, product.sizes?.[0] || "ONE_SIZE", 1)}
            className="cursor-hover w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-cyan-300 hover:border-cyan-300/60 hover:shadow-glow-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Add to cart"
          >
            <CartIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

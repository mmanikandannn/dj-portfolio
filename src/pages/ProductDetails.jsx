import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { fetchProduct, fetchProducts } from "../api/catalog";
import { useCart } from "../context/CartContext";
import { ArrowLeftIcon, MinusIcon, PlusIcon, StarIcon, CheckIcon } from "../components/icons";
import ProductCard from "../components/ProductCard";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop";

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setProduct(null);
    setNotFound(false);
    fetchProduct(slug)
      .then((p) => {
        setProduct(p);
        setSize(p.sizes?.[0] || null);
        if (p.category) {
          fetchProducts({ category: p.category.name })
            .then((list) => setRelated(list.filter((x) => x.slug !== p.slug).slice(0, 4)))
            .catch(() => setRelated([]));
        }
      })
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <main className="min-h-screen bg-void flex flex-col items-center justify-center gap-6 text-center px-6">
        <h1 className="font-display text-3xl text-bone">Product not found</h1>
        <Link to="/shop" className="btn-primary cursor-hover">Back to Shop</Link>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-void flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-cyan-300/30 border-t-cyan-300 animate-spin" />
      </main>
    );
  }

  const gallery = product.gallery_images?.length
    ? product.gallery_images.map((g) => g.image)
    : [product.image || FALLBACK_IMAGE];
  const inStock = product.in_stock;

  return (
    <main className="relative bg-void min-h-screen pt-32 section-pad">
      <div className="bg-grain absolute inset-0 -z-10" />

      <button
        onClick={() => navigate(-1)}
        className="cursor-hover flex items-center gap-2 text-white/60 hover:text-cyan-300 transition-colors mb-10 font-mono text-xs tracking-widest uppercase"
      >
        <ArrowLeftIcon className="w-4 h-4" /> Back
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden glow-border glass mb-4">
            <img src={gallery[activeImg]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-3">
              {gallery.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImg(i)}
                  className={`cursor-hover w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImg === i ? "border-cyan-300" : "border-white/10"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <p className="eyebrow mb-4">{product.category?.name}</p>
          <h1 className="font-display text-3xl md:text-4xl text-bone mb-4">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1 text-cyan-300">
              <StarIcon className="w-4 h-4" />
              <span className="font-mono text-sm">{product.rating}</span>
            </div>
            <span className={`font-mono text-xs uppercase tracking-widest ${inStock ? "text-emerald-400" : "text-red-400"}`}>
              {product.is_digital ? "Instant download" : inStock ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>

          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-display text-3xl text-gradient">₹{product.price}</span>
            {product.compare_at_price && <span className="text-white/40 line-through">₹{product.compare_at_price}</span>}
          </div>

          <p className="text-white/60 leading-relaxed mb-8">{product.description}</p>

          {product.sizes?.length > 0 && (
            <div className="mb-6">
              <p className="font-mono text-xs tracking-widest uppercase text-white/50 mb-3">
                {product.is_digital ? "Format" : "Size"}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`cursor-hover px-4 py-2 rounded-full text-xs font-mono tracking-widest border transition-all ${
                      size === s
                        ? "bg-gradient-to-r from-cyan-400 to-electric text-void border-transparent"
                        : "border-white/15 text-white/70 hover:border-cyan-300/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-8">
            <p className="font-mono text-xs tracking-widest uppercase text-white/50 mb-3">Quantity</p>
            <div className="inline-flex items-center gap-4 glass rounded-full px-4 py-2 border border-white/10">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="cursor-hover text-white/70 hover:text-cyan-300">
                <MinusIcon className="w-4 h-4" />
              </button>
              <span className="font-mono w-6 text-center">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.is_digital ? 99 : product.stock, q + 1))} className="cursor-hover text-white/70 hover:text-cyan-300">
                <PlusIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              disabled={!inStock}
              onClick={() => addItem(product, size, qty)}
              className="btn-primary cursor-hover disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            <button
              disabled={!inStock}
              onClick={async () => {
                await addItem(product, size, qty);
                navigate("/cart");
              }}
              className="btn-ghost cursor-hover disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>
          </div>

          <div className="mt-8 flex items-center gap-2 text-white/40 text-xs font-mono">
            <CheckIcon className="w-4 h-4 text-cyan-300" /> Secure checkout · Ships in 3-5 days
          </div>
        </motion.div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <p className="eyebrow mb-6">You might also like</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import SectionHeading from "../components/SectionHeading";
import { TrashIcon, PlusIcon, MinusIcon, CartIcon } from "../components/icons";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop";

export default function Cart() {
  const { items, removeItem, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  const shipping = items.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <main className="relative bg-void min-h-screen pt-32 section-pad">
      <div className="bg-grain absolute inset-0 -z-10" />
      <SectionHeading eyebrow="Your Bag" title="Cart" />

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-6 py-20 text-center">
          <CartIcon className="w-14 h-14 text-white/20" />
          <p className="text-white/50">Your cart is empty. Time to gear up.</p>
          <Link to="/shop" className="btn-primary cursor-hover">Go to Shop</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.key}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className="glass rounded-2xl p-4 flex items-center gap-4"
                >
                  <img src={item.image || FALLBACK_IMAGE} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm text-bone truncate">{item.name}</p>
                    <p className="text-xs text-white/40 font-mono mt-1">{item.category ? `${item.category} · ` : ""}{item.size}</p>
                    <p className="font-display text-cyan-300 mt-2">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-3 glass rounded-full px-3 py-1.5 border border-white/10">
                    <button
                      onClick={() => updateQty(item.key, item.qty - 1)}
                      className="cursor-hover text-white/60 hover:text-cyan-300"
                    >
                      <MinusIcon className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-sm w-5 text-center">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.key, item.qty + 1)}
                      className="cursor-hover text-white/60 hover:text-cyan-300"
                    >
                      <PlusIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.key)}
                    aria-label="Remove item"
                    className="cursor-hover w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-red-400 hover:border-red-400/50 transition-colors"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass glow-border rounded-2xl p-6 h-fit sticky top-28"
          >
            <h3 className="font-display text-lg text-bone mb-6">Order Summary</h3>
            <div className="flex justify-between text-white/60 text-sm mb-3">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-white/60 text-sm mb-3">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>
            <div className="h-px bg-white/10 my-4" />
            <div className="flex justify-between font-display text-lg text-bone mb-6">
              <span>Total</span>
              <span className="text-gradient">₹{total}</span>
            </div>
            <button onClick={() => navigate("/checkout")} className="btn-primary w-full justify-center cursor-hover">
              Proceed to Checkout
            </button>
            <Link to="/shop" className="block text-center text-xs text-white/40 mt-4 hover:text-cyan-300 cursor-hover">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      )}
    </main>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { placeOrder } from "../api/resources";
import SectionHeading from "../components/SectionHeading";
import { CheckIcon, WhatsAppIcon } from "../components/icons";

const paymentMethods = [
  { id: "RAZORPAY", label: "Razorpay (Cards / UPI / NetBanking)" },
  { id: "COD", label: "Cash on Delivery" },
];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.first_name ? `${user.first_name} ${user.last_name || ""}`.trim() : "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: "",
    city: "",
    pincode: "",
  });
  const [payment, setPayment] = useState("RAZORPAY");
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [error, setError] = useState("");

  const shipping = items.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setPlacing(true);
    setError("");
    try {
      await placeOrder({
        full_name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        city: form.city,
        pincode: form.pincode,
        payment_method: payment,
      });

      // --- Razorpay placeholder ------------------------------------------------
      // if (payment === "RAZORPAY") {
      //   const rzp = new window.Razorpay({
      //     key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      //     order_id: order.razorpay_order_id,
      //     amount: total * 100,
      //     handler: (response) => { /* verify + mark order paid */ },
      //   });
      //   rzp.open();
      // }
      // ---------------------------------------------------------------------------

      await clearCart();
      setPlaced(true);
    } catch (err) {
      setError(err.message || "Couldn't place your order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  if (placed) {
    return (
      <main className="min-h-screen bg-void flex flex-col items-center justify-center gap-6 text-center px-6">
        <div className="w-16 h-16 rounded-full bg-cyan-300/10 border border-cyan-300/40 flex items-center justify-center">
          <CheckIcon className="w-7 h-7 text-cyan-300" />
        </div>
        <h1 className="font-display text-3xl text-bone">Order Placed</h1>
        <p className="text-white/50 max-w-md">
          Thanks {form.name || "raver"} — your order has been received and is pending confirmation. Track it from your dashboard.
        </p>
        <div className="flex gap-4">
          <Link to="/dashboard" className="btn-primary cursor-hover">View Dashboard</Link>
          <Link to="/shop" className="btn-ghost cursor-hover">Keep Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative bg-void min-h-screen pt-32 section-pad">
      <div className="bg-grain absolute inset-0 -z-10" />
      <SectionHeading eyebrow="Almost there" title="Checkout" />

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-white/50 mb-6">Your cart is empty — nothing to checkout.</p>
          <Link to="/shop" className="btn-primary cursor-hover">Go to Shop</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="glass glow-border rounded-2xl p-6">
              <h3 className="font-display text-lg text-bone mb-6">Customer Details</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" name="name" value={form.name} onChange={handleChange} required />
                <Field label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
                <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
                <Field label="Pincode" name="pincode" value={form.pincode} onChange={handleChange} required />
                <Field label="City" name="city" value={form.city} onChange={handleChange} required className="sm:col-span-1" />
                <Field label="Address" name="address" value={form.address} onChange={handleChange} required className="sm:col-span-2" />
              </div>
            </div>

            <div className="glass glow-border rounded-2xl p-6">
              <h3 className="font-display text-lg text-bone mb-6">Payment Method</h3>
              <div className="flex flex-col gap-3">
                {paymentMethods.map((m) => (
                  <label
                    key={m.id}
                    className={`cursor-hover flex items-center gap-3 p-4 rounded-xl border transition-all ${
                      payment === m.id ? "border-cyan-300/60 bg-cyan-300/5" : "border-white/10"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={m.id}
                      checked={payment === m.id}
                      onChange={() => setPayment(m.id)}
                      className="accent-cyan-400"
                    />
                    <span className="text-sm text-white/80">{m.label}</span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-white/30 font-mono mt-4">
                * Razorpay integration is a placeholder — connect your live keys on the backend to enable real payments.
              </p>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <a
              href={`https://wa.me/910000000000?text=${encodeURIComponent("Hi, I have a question about my order before checkout.")}`}
              target="_blank"
              rel="noreferrer"
              className="cursor-hover inline-flex items-center gap-2 text-sm text-white/60 hover:text-[#25D366] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" /> Questions? Enquire on WhatsApp
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass glow-border rounded-2xl p-6 h-fit sticky top-28"
          >
            <h3 className="font-display text-lg text-bone mb-6">Order Summary</h3>
            <div className="flex flex-col gap-3 mb-4 max-h-52 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="flex justify-between text-sm text-white/60">
                  <span className="truncate max-w-[60%]">{item.name} × {item.qty}</span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-white/10 my-4" />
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
            <button type="submit" disabled={placing} className="btn-primary w-full justify-center cursor-hover disabled:opacity-50">
              {placing ? "Placing Order..." : "Place Order"}
            </button>
          </motion.div>
        </form>
      )}
    </main>
  );
}

function Field({ label, className = "", ...props }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="font-mono text-[0.65rem] tracking-widest uppercase text-white/40">{label}</span>
      <input
        {...props}
        className="glass rounded-xl px-4 py-3 text-sm text-bone placeholder:text-white/30 outline-none border border-white/10 focus:border-cyan-300/50"
      />
    </label>
  );
}

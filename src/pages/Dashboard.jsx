import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { fetchOrders } from "../api/resources";
import SectionHeading from "../components/SectionHeading";
import { UserIcon, LogOutIcon, PackageIcon, DownloadIcon } from "../components/icons";

const statusStyle = {
  DELIVERED: "text-emerald-400 border-emerald-400/40",
  CONFIRMED: "text-cyan-300 border-cyan-300/40",
  PENDING: "text-amber-400 border-amber-400/40",
  SHIPPED: "text-electric border-electric/40",
  CANCELLED: "text-red-400 border-red-400/40",
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <main className="relative bg-void min-h-screen pt-32 section-pad">
      <div className="bg-grain absolute inset-0 -z-10" />
      <SectionHeading eyebrow="Your Account" title="Dashboard" />

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass glow-border rounded-2xl p-6 h-fit"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-neon flex items-center justify-center mb-4">
            <UserIcon className="w-7 h-7 text-void" />
          </div>
          <h3 className="font-display text-lg text-bone">{user?.first_name || user?.username || "Raver"}</h3>
          <p className="text-white/40 text-sm mb-6">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="cursor-hover inline-flex items-center gap-2 text-sm text-white/60 hover:text-red-400 transition-colors"
          >
            <LogOutIcon className="w-4 h-4" /> Logout
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 glass glow-border rounded-2xl p-6"
        >
          <h3 className="font-display text-lg text-bone mb-6 flex items-center gap-2">
            <PackageIcon className="w-5 h-5 text-cyan-300" /> Order History
          </h3>

          {loading ? (
            <div className="flex flex-col gap-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="h-16 rounded-xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <p className="text-white/40 text-sm">No orders yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-white/10"
                >
                  <div>
                    <p className="font-mono text-sm text-bone">{o.order_number}</p>
                    <p className="text-white/40 text-xs mt-1">
                      {new Date(o.created_at).toLocaleDateString()} · {o.items.length} item{o.items.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-cyan-300">₹{o.total}</span>
                    <span className={`font-mono text-[0.65rem] tracking-widest uppercase px-3 py-1.5 rounded-full border ${statusStyle[o.status] || "text-white/50 border-white/20"}`}>
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-white/10">
            <h4 className="font-display text-base text-bone mb-4 flex items-center gap-2">
              <DownloadIcon className="w-4 h-4 text-cyan-300" /> Digital Downloads
            </h4>
            <p className="text-white/40 text-sm">Purchased digital mixes will appear here as downloadable links.</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

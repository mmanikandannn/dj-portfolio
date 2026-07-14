import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { CheckIcon } from "./icons";

export default function CartToast() {
  const { toast } = useCart();

  return (
    <div className="fixed top-24 right-6 z-[60] pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="glass glow-border rounded-xl px-5 py-3 flex items-center gap-3 shadow-glow-sm"
          >
            <span className="w-6 h-6 rounded-full bg-cyan-300/20 text-cyan-300 flex items-center justify-center">
              <CheckIcon className="w-3.5 h-3.5" />
            </span>
            <span className="text-sm text-bone font-body">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

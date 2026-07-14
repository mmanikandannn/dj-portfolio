import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";
import { addCartItem, clearCart as apiClearCart, getCart, removeCartItem, updateCartItem } from "../api/cart";

const CartContext = createContext(null);
const GUEST_KEY = "djchemboi_guest_cart_v1";

function readGuestCart() {
  try {
    const raw = localStorage.getItem(GUEST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function writeGuestCart(items) {
  localStorage.setItem(GUEST_KEY, JSON.stringify(items));
}

// Normalizes backend cart items -> the shape the UI expects everywhere
function normalizeServerItems(serverItems) {
  return serverItems.map((i) => ({
    key: `srv-${i.id}`,
    itemId: i.id,
    productId: i.product_id,
    name: i.name,
    price: Number(i.price),
    image: i.image,
    size: i.size,
    qty: i.qty,
  }));
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(readGuestCart);
  const [toast, setToast] = useState(null);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  // Guest mode: persist to localStorage on every change
  useEffect(() => {
    if (!user) writeGuestCart(items);
  }, [items, user]);

  // On login: push any guest items to the server, then load the server cart.
  useEffect(() => {
    if (!user) return;
    (async () => {
      setSyncing(true);
      try {
        const guestItems = readGuestCart();
        for (const gi of guestItems) {
          await addCartItem(gi.productId, gi.size, gi.qty);
        }
        writeGuestCart([]);
        const cart = await getCart();
        setItems(normalizeServerItems(cart.items));
      } catch {
        // if sync fails, fall back to whatever the server already has
        try {
          const cart = await getCart();
          setItems(normalizeServerItems(cart.items));
        } catch {
          /* noop - user can retry by refreshing */
        }
      } finally {
        setSyncing(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const refreshServerCart = async () => {
    const cart = await getCart();
    setItems(normalizeServerItems(cart.items));
  };

  const addItem = async (product, size, qty = 1) => {
    if (user) {
      await addCartItem(product.id, size, qty);
      await refreshServerCart();
    } else {
      setItems((prev) => {
        const key = `${product.id}__${size}`;
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            qty,
            category: product.category,
          },
        ];
      });
    }
    setToast(`${product.name} added to cart`);
  };

  const removeItem = async (key) => {
    if (user) {
      const item = items.find((i) => i.key === key);
      if (item) {
        await removeCartItem(item.itemId);
        await refreshServerCart();
      }
    } else {
      setItems((prev) => prev.filter((i) => i.key !== key));
    }
  };

  const updateQty = async (key, qty) => {
    const safeQty = Math.max(1, qty);
    if (user) {
      const item = items.find((i) => i.key === key);
      if (item) {
        await updateCartItem(item.itemId, safeQty);
        await refreshServerCart();
      }
    } else {
      setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: safeQty } : i)));
    }
  };

  const clearCart = async () => {
    if (user) {
      await apiClearCart();
      setItems([]);
    } else {
      setItems([]);
    }
  };

  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.qty * i.price, 0), [items]);

  const value = { items, addItem, removeItem, updateQty, clearCart, count, subtotal, toast, syncing };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

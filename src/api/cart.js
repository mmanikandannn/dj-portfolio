import { apiFetch } from "./client";

export const getCart = () => apiFetch("/cart/");

export const addCartItem = (productId, size, qty = 1) =>
  apiFetch("/cart/items/", { method: "POST", body: { product_id: productId, size, qty } });

export const updateCartItem = (itemId, qty) =>
  apiFetch(`/cart/items/${itemId}/`, { method: "PATCH", body: { qty } });

export const removeCartItem = (itemId) =>
  apiFetch(`/cart/items/${itemId}/`, { method: "DELETE" });

export const clearCart = () => apiFetch("/cart/", { method: "DELETE" });

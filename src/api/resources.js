import { apiFetch } from "./client";

export const fetchOrders = async () => {
  const data = await apiFetch("/orders/");
  return data.results ?? data;
};

export const placeOrder = (payload) => apiFetch("/orders/", { method: "POST", body: payload });

export const submitBooking = (payload) =>
  apiFetch("/bookings/", { method: "POST", auth: false, body: payload });

export const fetchEvents = async () => {
  const data = await apiFetch("/events/", { auth: false });
  return data.results ?? data;
};

export const fetchTracks = async () => {
  const data = await apiFetch("/tracks/", { auth: false });
  return data.results ?? data;
};

export const fetchGallery = async () => {
  const data = await apiFetch("/gallery/", { auth: false });
  return data.results ?? data;
};

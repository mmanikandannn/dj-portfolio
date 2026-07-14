import { apiFetch } from "./client";

export async function fetchProducts({ category, search } = {}) {
  const params = new URLSearchParams();
  if (category && category !== "All") params.set("category__slug", slugify(category));
  if (search) params.set("search", search);
  const qs = params.toString() ? `?${params.toString()}` : "";
  const data = await apiFetch(`/products/${qs}`, { auth: false });
  return data.results ?? data;
}

export async function fetchProduct(slug) {
  return apiFetch(`/products/${slug}/`, { auth: false });
}

export async function fetchCategories() {
  const data = await apiFetch("/categories/", { auth: false });
  return data.results ?? data;
}

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

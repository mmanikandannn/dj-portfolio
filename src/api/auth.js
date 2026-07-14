import { apiFetch, tokenStore } from "./client";

export async function registerUser({ name, email, password, phone = "" }) {
  const data = await apiFetch("/auth/register/", {
    method: "POST",
    auth: false,
    body: { name, email, password, phone },
  });
  tokenStore.setTokens(data.access, data.refresh);
  return data.user;
}

export async function loginUser({ email, password }) {
  const data = await apiFetch("/auth/login/", {
    method: "POST",
    auth: false,
    body: { email, password },
  });
  tokenStore.setTokens(data.access, data.refresh);
  return fetchMe();
}

export async function fetchMe() {
  return apiFetch("/auth/me/");
}

export function logoutUser() {
  tokenStore.clear();
}

export function isLoggedIn() {
  return Boolean(tokenStore.getAccess());
}

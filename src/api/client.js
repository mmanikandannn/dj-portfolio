const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const ACCESS_KEY = "djchemboi_access";
const REFRESH_KEY = "djchemboi_refresh";

export const tokenStore = {
  getAccess: () => localStorage.getItem(ACCESS_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_KEY),
  setTokens: (access, refresh) => {
    if (access) localStorage.setItem(ACCESS_KEY, access);
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
  },
  clear: () => {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};

async function refreshAccessToken() {
  const refresh = tokenStore.getRefresh();
  if (!refresh) return null;
  try {
    const res = await fetch(`${BASE_URL}/auth/login/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) throw new Error("refresh failed");
    const data = await res.json();
    tokenStore.setTokens(data.access, null);
    return data.access;
  } catch {
    tokenStore.clear();
    return null;
  }
}

/**
 * Core request helper. Automatically attaches the JWT access token,
 * retries once on 401 after refreshing, and throws a normalized Error
 * (with `.status` and `.data`) on failure so callers can show a message.
 */
export async function apiFetch(path, { method = "GET", body, auth = true, isForm = false } = {}) {
  const doFetch = async (token) => {
    const headers = {};
    if (!isForm) headers["Content-Type"] = "application/json";
    if (auth && token) headers["Authorization"] = `Bearer ${token}`;

    return fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
    });
  };

  let token = tokenStore.getAccess();
  let res = await doFetch(token);

  if (res.status === 401 && auth && tokenStore.getRefresh()) {
    token = await refreshAccessToken();
    if (token) res = await doFetch(token);
  }

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const message =
      (data && (data.detail || Object.values(data)[0])) || `Request failed (${res.status})`;
    const err = new Error(Array.isArray(message) ? message[0] : message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export { BASE_URL };

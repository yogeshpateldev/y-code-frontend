const IS_SERVER = typeof window === "undefined";

export interface User {
  id: string;
  email: string;
  name: string;
}

export function getToken(): string | null {
  if (IS_SERVER) return null;
  return localStorage.getItem("codex_auth_token");
}

export function setToken(token: string): void {
  if (IS_SERVER) return;
  localStorage.setItem("codex_auth_token", token);
}

export function clearToken(): void {
  if (IS_SERVER) return;
  localStorage.removeItem("codex_auth_token");
  localStorage.removeItem("codex_auth_user");
}

export function getUser(): User | null {
  if (IS_SERVER) return null;
  const userStr = localStorage.getItem("codex_auth_user");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function setUser(user: User): void {
  if (IS_SERVER) return;
  localStorage.setItem("codex_auth_user", JSON.stringify(user));
}

export function isAuthenticated(): boolean {
  return !!getToken();
}

export function getApiUrl(path: string): string {
  if (IS_SERVER) return "";
  const activeEnv = import.meta.env.VITE_ENV || "development";
  const apiBase = activeEnv === "production" 
    ? (import.meta.env.VITE_API_URL || "") 
    : "http://localhost:3000";
  
  const cleanBase = apiBase.endsWith("/") ? apiBase.slice(0, -1) : apiBase;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

/**
 * Custom fetch wrapper that appends JWT Authorization header and handles 401 redirect to login.
 */
export async function apiFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const headers = new Headers(options.headers || {});

  const token = getToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Load active mode and API base URL from env
  const activeEnv = import.meta.env.VITE_ENV || "development";
  const apiBase = activeEnv === "production" 
    ? (import.meta.env.VITE_API_URL || "") 
    : "http://localhost:3000";
  
  if (!IS_SERVER) {
    console.log(`[Codex API] Active Mode: ${activeEnv}. Base URL:`, apiBase || "(Local Proxy)");
  }

  let targetUrl = url;
  if (apiBase && !url.startsWith("http")) {
    const cleanBase = apiBase.endsWith("/") ? apiBase.slice(0, -1) : apiBase;
    const cleanUrl = url.startsWith("/") ? url : `/${url}`;
    targetUrl = `${cleanBase}${cleanUrl}`;
  }

  const response = await fetch(targetUrl, {
    ...options,
    headers,
  });

  if (response.status === 401 && !IS_SERVER) {
    clearToken();
    if (window.location.pathname !== "/login" && window.location.pathname !== "/register") {
      window.location.href = "/login";
    }
  }

  return response;
}

const IS_SERVER = typeof window === "undefined";

export interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
}

export function getToken(): string | null {
  if (IS_SERVER) return null;
  return localStorage.getItem("ycode_auth_token");
}

export function setToken(token: string): void {
  if (IS_SERVER) return;
  localStorage.setItem("ycode_auth_token", token);
}

export function clearToken(): void {
  if (IS_SERVER) return;
  localStorage.removeItem("ycode_auth_token");
  localStorage.removeItem("ycode_auth_user");
}

export function getUser(): User | null {
  if (IS_SERVER) return null;
  const userStr = localStorage.getItem("ycode_auth_user");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function setUser(user: User): void {
  if (IS_SERVER) return;
  localStorage.setItem("ycode_auth_user", JSON.stringify(user));
}

export function isAuthenticated(): boolean {
  return !!getToken();
}

export function getApiUrl(path: string): string {
  if (IS_SERVER) return "";
  
  // Dynamically resolve base URL based on active window hostname
  const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  const apiBase = isLocal 
    ? "http://localhost:3000" 
    : (import.meta.env.VITE_API_URL || window.location.origin);
  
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

  // Dynamically resolve base URL based on active window hostname
  const isLocal = !IS_SERVER && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
  const apiBase = isLocal 
    ? "http://localhost:3000" 
    : (import.meta.env.VITE_API_URL || "");
  
  if (!IS_SERVER) {
    console.log(`[YCode API] Base URL:`, apiBase || "(Local Origin)");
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

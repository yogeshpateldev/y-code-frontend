//#region node_modules/.nitro/vite/services/ssr/assets/auth-DREGsaNd.js
var IS_SERVER = typeof window === "undefined";
function getToken() {
	if (IS_SERVER) return null;
	return localStorage.getItem("codex_auth_token");
}
function setToken(token) {
	if (IS_SERVER) return;
	localStorage.setItem("codex_auth_token", token);
}
function clearToken() {
	if (IS_SERVER) return;
	localStorage.removeItem("codex_auth_token");
	localStorage.removeItem("codex_auth_user");
}
function getUser() {
	if (IS_SERVER) return null;
	const userStr = localStorage.getItem("codex_auth_user");
	if (!userStr) return null;
	try {
		return JSON.parse(userStr);
	} catch {
		return null;
	}
}
function setUser(user) {
	if (IS_SERVER) return;
	localStorage.setItem("codex_auth_user", JSON.stringify(user));
}
function isAuthenticated() {
	return !!getToken();
}
function getApiUrl(path) {
	if (IS_SERVER) return "";
	const apiBase = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "http://localhost:3000" : "https://cip-backend-z8w5.onrender.com";
	return `${apiBase.endsWith("/") ? apiBase.slice(0, -1) : apiBase}${path.startsWith("/") ? path : `/${path}`}`;
}
/**
* Custom fetch wrapper that appends JWT Authorization header and handles 401 redirect to login.
*/
async function apiFetch(url, options = {}) {
	const headers = new Headers(options.headers || {});
	const token = getToken();
	if (token) headers.set("Authorization", `Bearer ${token}`);
	const apiBase = !IS_SERVER && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? "http://localhost:3000" : "https://cip-backend-z8w5.onrender.com";
	if (!IS_SERVER) console.log(`[Codex API] Base URL:`, apiBase || "(Local Origin)");
	let targetUrl = url;
	if (apiBase && !url.startsWith("http")) targetUrl = `${apiBase.endsWith("/") ? apiBase.slice(0, -1) : apiBase}${url.startsWith("/") ? url : `/${url}`}`;
	const response = await fetch(targetUrl, {
		...options,
		headers
	});
	if (response.status === 401 && !IS_SERVER) {
		clearToken();
		if (window.location.pathname !== "/login" && window.location.pathname !== "/register") window.location.href = "/login";
	}
	return response;
}
//#endregion
export { getUser as a, setUser as c, getToken as i, clearToken as n, isAuthenticated as o, getApiUrl as r, setToken as s, apiFetch as t };

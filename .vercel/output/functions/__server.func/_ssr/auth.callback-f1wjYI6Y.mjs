import { i as __toESM } from "../_runtime.mjs";
import { c as setUser, s as setToken } from "./auth-BmoC5qFW.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { R as LoaderCircle } from "../_libs/lucide-react.mjs";
import { p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.callback-f1wjYI6Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuthCallbackPage() {
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		const params = new URLSearchParams(window.location.search);
		const token = params.get("token");
		const id = params.get("id");
		const name = params.get("name");
		const email = params.get("email");
		const error = params.get("error");
		const action = params.get("action");
		if (error) {
			toast.error(`Authentication failed: ${error}`);
			if (action === "link_repo") navigate({ to: "/app/repositories" });
			else navigate({ to: "/login" });
			return;
		}
		if (token && id && name && email) {
			setToken(token);
			setUser({
				id,
				name,
				email
			});
			if (action === "link_repo") {
				toast.success("GitHub account connected successfully!");
				window.location.href = "/app/repositories?open_github=true";
			} else if (action === "register") {
				toast.success(`Account created successfully! Welcome, ${name}!`);
				navigate({ to: "/app" });
			} else {
				toast.success(`Welcome back, ${name}!`);
				navigate({ to: "/app" });
			}
		} else {
			toast.error("Invalid authentication callback data.");
			if (action === "link_repo") navigate({ to: "/app/repositories" });
			else navigate({ to: "/login" });
		}
	}, [navigate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen flex-col items-center justify-center bg-background bg-grid px-4 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-12 w-12 animate-spin text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-semibold",
					children: "Completing sign in..."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Please wait while we set up your session."
				})
			]
		})
	});
}
//#endregion
export { AuthCallbackPage as component };

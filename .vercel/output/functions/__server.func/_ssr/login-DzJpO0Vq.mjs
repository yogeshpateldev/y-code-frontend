import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-Dw0VHwRC.mjs";
import { t as Input } from "./input-BZsbFwzQ.mjs";
import { c as setUser, r as getApiUrl, s as setToken, t as apiFetch } from "./auth-CIrDDvH1.mjs";
import { V as LoaderCircle, X as Github } from "../_libs/lucide-react.mjs";
import { f as Link, p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-Bi14Oc-S.mjs";
import { t as AuthLayout } from "./auth-layout-B23f0FXZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DzJpO0Vq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [emailError, setEmailError] = (0, import_react.useState)("");
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	const handleEmailChange = (val) => {
		setEmail(val);
		if (val && !emailRegex.test(val)) setEmailError("Please enter a valid email address.");
		else setEmailError("");
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (loading) return;
		if (!emailRegex.test(email)) {
			setEmailError("Please enter a valid email address.");
			toast.error("Please enter a valid email address.");
			return;
		}
		setLoading(true);
		try {
			const response = await apiFetch("/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email,
					password
				})
			});
			const data = await response.json();
			if (response.ok && data.success) {
				setToken(data.token);
				setUser(data.user);
				toast.success(`Welcome back, ${data.user.name}!`);
				navigate({ to: "/app" });
			} else toast.error(data.error || "Login failed. Please check your credentials.");
		} catch (err) {
			toast.error("Failed to connect to authentication server.");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		title: "Welcome back",
		subtitle: "Sign in to access your codebases.",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Don't have an account? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/register",
			className: "text-primary hover:underline",
			children: "Create one"
		})] }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "outline",
				className: "w-full btn-shine",
				disabled: loading,
				onClick: () => {
					window.location.href = getApiUrl("/auth/github?action=login");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "mr-2 h-4 w-4" }), " Continue with GitHub"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative py-2 text-center text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "relative z-10 bg-card px-3",
					children: "or"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-1/2 h-px bg-border" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-4",
				onSubmit: handleSubmit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "Email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								placeholder: "you@company.com",
								value: email,
								onChange: (e) => handleEmailChange(e.target.value),
								required: true,
								disabled: loading,
								className: `input-glow ${emailError ? "border-destructive focus-visible:ring-destructive" : ""}`
							}),
							emailError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive mt-1 font-medium",
								children: emailError
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/forgot-password",
								className: "text-xs text-muted-foreground hover:text-foreground",
								children: "Forgot?"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "password",
							type: "password",
							placeholder: "••••••••",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							required: true,
							disabled: loading,
							className: "input-glow"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						className: "w-full shadow-glow btn-shine",
						disabled: loading,
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Sign in"]
					})
				]
			})
		]
	});
}
//#endregion
export { LoginPage as component };

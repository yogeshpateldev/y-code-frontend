import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { pt as CodeXml } from "../_libs/lucide-react.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-layout-B23f0FXZ.js
var import_jsx_runtime = require_jsx_runtime();
function AuthLayout({ title, subtitle, children, footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-screen items-center justify-center bg-background bg-grid px-4 py-12 transition-colors duration-200 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-mesh" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 noise-overlay pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[5%] left-[20%] h-80 w-80 rounded-full bg-primary/12 blur-[120px] animate-orb-1 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[10%] right-[15%] h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[100px] animate-orb-2 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[40%] right-[40%] h-48 w-48 rounded-full bg-cyan-500/8 blur-[80px] animate-orb-3 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[12%] left-[10%] h-1.5 w-1.5 rounded-full bg-primary/40 animate-twinkle pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-[30%] right-[12%] h-1 w-1 rounded-full bg-fuchsia-400/40 animate-twinkle pointer-events-none",
				style: { animationDelay: "0.7s" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-[25%] left-[15%] h-1 w-1 rounded-full bg-cyan-400/30 animate-twinkle pointer-events-none",
				style: { animationDelay: "1.4s" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-[65%] right-[30%] h-1.5 w-1.5 rounded-full bg-primary/30 animate-twinkle pointer-events-none",
				style: { animationDelay: "2.1s" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-md z-10 animate-slide-up",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "mb-8 flex items-center justify-center gap-2.5 group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse transition-transform duration-300 group-hover:scale-110",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-5 w-5 text-primary-foreground" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors",
							children: "YCode"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "glass rounded-2xl p-8 shadow-elegant border border-border/80 bg-card/90 gradient-border-active noise-overlay",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl font-bold tracking-tight text-foreground",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground leading-relaxed",
									children: subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 space-y-5",
									children
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 text-center text-sm text-muted-foreground font-medium",
						children: footer
					})
				]
			})
		]
	});
}
//#endregion
export { AuthLayout as t };

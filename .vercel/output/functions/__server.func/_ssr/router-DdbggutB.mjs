import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { c as Outlet, d as createRootRouteWithContext, f as Link, i as HeadContent, l as lazyRouteComponent, m as useRouter, r as Scripts, s as createRouter, u as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$16 } from "./app.repositories._id-vbPX1cKD.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DdbggutB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-65sVcolu.css";
function reportRuntimeError(error, context = {}) {
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	console.error("Runtime Error Captured:", message, error, context);
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background bg-grid px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-8xl font-bold gradient-text",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "This route doesn't exist in the codebase."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90",
						children: "Back home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportRuntimeError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: "Something went wrong"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$15 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "YCode — Codebase Intelligence Platform" },
			{
				name: "description",
				content: "Upload GitHub repositories and chat with them. AI-powered code understanding, documentation, and architecture insight."
			},
			{
				property: "og:title",
				content: "YCode — Codebase Intelligence Platform"
			},
			{
				property: "og:description",
				content: "Understand any codebase with AI. Semantic search, docs, and architecture graphs."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: `
              try {
                // Apply compact spacing if set
                const compact = localStorage.getItem('ycode_compact_spacing');
                if (compact === 'true') {
                  document.documentElement.classList.add('compact');
                } else {
                  document.documentElement.classList.remove('compact');
                }

                // Apply theme
                const theme = localStorage.getItem('ycode_theme') || 'dark';
                const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const isDark = theme === 'dark' || (theme === 'system' && systemPrefersDark);
                if (isDark) {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                } else {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                }

                // Apply accent color
                const accent = localStorage.getItem('ycode_accent_color') || 'indigo';
                const colors = {
                  indigo: { dark: 'oklch(0.72 0.19 265)', light: 'oklch(0.62 0.19 265)' },
                  emerald: { dark: 'oklch(0.78 0.18 150)', light: 'oklch(0.65 0.18 150)' },
                  violet: { dark: 'oklch(0.70 0.22 300)', light: 'oklch(0.58 0.22 300)' },
                  rose: { dark: 'oklch(0.68 0.20 350)', light: 'oklch(0.56 0.20 350)' },
                  amber: { dark: 'oklch(0.78 0.16 70)', light: 'oklch(0.66 0.16 70)' }
                };
                const val = colors[accent] || colors.indigo;
                const primaryVal = isDark ? val.dark : val.light;
                document.documentElement.style.setProperty('--primary', primaryVal);
                document.documentElement.style.setProperty('--sidebar-primary', primaryVal);
                document.documentElement.style.setProperty('--ring', primaryVal);
              } catch (e) {}
            ` } })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$15.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-right" })]
	});
}
var $$splitComponentImporter$14 = () => import("./routes-CPGtQVue.mjs");
var Route$14 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "YCode — Chat with any codebase" },
		{
			name: "description",
			content: "Upload a GitHub repository and interact with it using AI. Semantic search, auto-generated docs, and architecture graphs."
		},
		{
			property: "og:title",
			content: "YCode — Chat with any codebase"
		},
		{
			property: "og:description",
			content: "AI-powered codebase intelligence for developers."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./app-C0dBBRP5.mjs");
var Route$13 = createFileRoute("/app")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./forgot-password-BMFoSlqM.mjs");
var Route$12 = createFileRoute("/forgot-password")({
	head: () => ({ meta: [{ title: "Reset password — YCode" }, {
		name: "description",
		content: "Reset your YCode password."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./login-DcOf5Pkx.mjs");
var Route$11 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in — YCode" }, {
		name: "description",
		content: "Sign in to your YCode account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./register-agZHYMBV.mjs");
var Route$10 = createFileRoute("/register")({
	head: () => ({ meta: [{ title: "Create account — YCode" }, {
		name: "description",
		content: "Create a YCode account to start indexing repositories."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./app.index-2qBvkjDL.mjs");
var Route$9 = createFileRoute("/app/")({
	head: () => ({ meta: [{ title: "Dashboard — YCode" }, {
		name: "description",
		content: "Your complete codebase intelligence & analytics dashboard."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./app.admin-DETVJUNy.mjs");
var Route$8 = createFileRoute("/app/admin")({
	head: () => ({ meta: [{ title: "Admin Panel — YCode" }, {
		name: "description",
		content: "Platform administrator settings and controls."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./app.analytics-BjzWSXPM.mjs");
var Route$7 = createFileRoute("/app/analytics")({
	head: () => ({ meta: [{ title: "Analytics — YCode" }, {
		name: "description",
		content: "Real-time insight into your codebases, queries, and system indexing."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./app.architecture-DkVBWc0c.mjs");
var Route$6 = createFileRoute("/app/architecture")({
	head: () => ({ meta: [{ title: "Architecture — YCode" }, {
		name: "description",
		content: "System architecture overview and module dependency graph."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./app.chat-_dqB0bIp.mjs");
var Route$5 = createFileRoute("/app/chat")({
	head: () => ({ meta: [{ title: "AI Chat — YCode" }, {
		name: "description",
		content: "Chat with your codebase using AI."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./app.docs-DJyxCo7b.mjs");
var Route$4 = createFileRoute("/app/docs")({
	head: () => ({ meta: [{ title: "Documentation — YCode" }, {
		name: "description",
		content: "AI-generated documentation."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./app.graph-CDDucLdp.mjs");
var Route$3 = createFileRoute("/app/graph")({
	head: () => ({ meta: [{ title: "Dependency Graph — YCode" }, {
		name: "description",
		content: "Interactive dependency graph of your codebase."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./app.settings-ByuMBrnf.mjs");
var Route$2 = createFileRoute("/app/settings")({
	head: () => ({ meta: [{ title: "Settings — YCode" }, {
		name: "description",
		content: "Manage your account and integrations."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./auth.callback-f1wjYI6Y.mjs");
var Route$1 = createFileRoute("/auth/callback")({
	head: () => ({ meta: [{ title: "Authenticating — YCode" }, {
		name: "description",
		content: "Finalizing session authentication."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./app.repositories.index-DDF8at_D.mjs");
var Route = createFileRoute("/app/repositories/")({
	head: () => ({ meta: [{ title: "Repositories — YCode" }, {
		name: "description",
		content: "Manage your indexed GitHub repositories."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$14.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$15
});
var AppRoute = Route$13.update({
	id: "/app",
	path: "/app",
	getParentRoute: () => Route$15
});
var ForgotPasswordRoute = Route$12.update({
	id: "/forgot-password",
	path: "/forgot-password",
	getParentRoute: () => Route$15
});
var LoginRoute = Route$11.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$15
});
var RegisterRoute = Route$10.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$15
});
var AppIndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => AppRoute
});
var AppAdminRoute = Route$8.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AppRoute
});
var AppAnalyticsRoute = Route$7.update({
	id: "/analytics",
	path: "/analytics",
	getParentRoute: () => AppRoute
});
var AppArchitectureRoute = Route$6.update({
	id: "/architecture",
	path: "/architecture",
	getParentRoute: () => AppRoute
});
var AppChatRoute = Route$5.update({
	id: "/chat",
	path: "/chat",
	getParentRoute: () => AppRoute
});
var AppDocsRoute = Route$4.update({
	id: "/docs",
	path: "/docs",
	getParentRoute: () => AppRoute
});
var AppGraphRoute = Route$3.update({
	id: "/graph",
	path: "/graph",
	getParentRoute: () => AppRoute
});
var AppSettingsRoute = Route$2.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AppRoute
});
var AuthCallbackRoute = Route$1.update({
	id: "/auth/callback",
	path: "/auth/callback",
	getParentRoute: () => Route$15
});
var AppRepositoriesIndexRoute = Route.update({
	id: "/repositories/",
	path: "/repositories/",
	getParentRoute: () => AppRoute
});
var AppRouteChildren = {
	AppAdminRoute,
	AppAnalyticsRoute,
	AppArchitectureRoute,
	AppChatRoute,
	AppDocsRoute,
	AppGraphRoute,
	AppSettingsRoute,
	AppIndexRoute,
	AppRepositoriesIdRoute: Route$16.update({
		id: "/repositories/$id",
		path: "/repositories/$id",
		getParentRoute: () => AppRoute
	}),
	AppRepositoriesIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AppRoute: AppRoute._addFileChildren(AppRouteChildren),
	ForgotPasswordRoute,
	LoginRoute,
	RegisterRoute,
	AuthCallbackRoute
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };

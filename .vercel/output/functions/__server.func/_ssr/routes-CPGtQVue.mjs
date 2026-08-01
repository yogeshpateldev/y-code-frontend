import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-BpE9Czok.mjs";
import { A as Moon, G as Globe, J as Folder, K as Github, O as Network, P as MessagesSquare, S as Search, X as FileText, Y as File, d as Sun, g as ShieldCheck, ht as ChartColumn, it as CodeXml, mt as Check, p as Sparkles, r as Zap, tt as Database, u as Terminal, xt as ArrowRight } from "../_libs/lucide-react.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Badge } from "./badge-DHlcf1ty.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CPGtQVue.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useInView(threshold = .15) {
	const ref = (0, import_react.useRef)(null);
	const [inView, setInView] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const obs = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				setInView(true);
				obs.unobserve(el);
			}
		}, { threshold });
		obs.observe(el);
		return () => obs.disconnect();
	}, [threshold]);
	return {
		ref,
		inView
	};
}
function AnimatedCounter({ target, suffix = "", duration = 2e3 }) {
	const [count, setCount] = (0, import_react.useState)(0);
	const { ref, inView } = useInView(.5);
	(0, import_react.useEffect)(() => {
		if (!inView) return;
		let start = 0;
		const step = Math.ceil(target / (duration / 16));
		const timer = setInterval(() => {
			start += step;
			if (start >= target) {
				setCount(target);
				clearInterval(timer);
			} else setCount(start);
		}, 16);
		return () => clearInterval(timer);
	}, [
		inView,
		target,
		duration
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		className: "tabular-nums",
		children: [count.toLocaleString(), suffix]
	});
}
function Landing() {
	const [theme, setTheme] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined") return document.documentElement.classList.contains("dark") ? "dark" : "light";
		return "dark";
	});
	(0, import_react.useEffect)(() => {
		const isDark = theme === "dark";
		if (isDark) {
			document.documentElement.classList.add("dark");
			document.documentElement.classList.remove("light");
		} else {
			document.documentElement.classList.add("light");
			document.documentElement.classList.remove("dark");
		}
		localStorage.setItem("ycode_theme", theme);
		try {
			const accent = localStorage.getItem("ycode_accent_color") || "indigo";
			const colors = {
				indigo: {
					dark: "oklch(0.72 0.19 265)",
					light: "oklch(0.62 0.19 265)"
				},
				emerald: {
					dark: "oklch(0.78 0.18 150)",
					light: "oklch(0.65 0.18 150)"
				},
				violet: {
					dark: "oklch(0.70 0.22 300)",
					light: "oklch(0.58 0.22 300)"
				},
				rose: {
					dark: "oklch(0.68 0.20 350)",
					light: "oklch(0.56 0.20 350)"
				},
				amber: {
					dark: "oklch(0.78 0.16 70)",
					light: "oklch(0.66 0.16 70)"
				}
			};
			const val = colors[accent] || colors.indigo;
			const primaryVal = isDark ? val.dark : val.light;
			document.documentElement.style.setProperty("--primary", primaryVal);
			document.documentElement.style.setProperty("--sidebar-primary", primaryVal);
			document.documentElement.style.setProperty("--ring", primaryVal);
		} catch (e) {}
	}, [theme]);
	const toggleTheme = () => {
		setTheme((prev) => prev === "dark" ? "light" : "dark");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground transition-colors duration-200",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {
				theme,
				toggleTheme
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogoStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Architecture, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Demo, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function Nav({ theme, toggleTheme }) {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: `sticky top-0 z-50 transition-all duration-500 ${scrolled ? "glass shadow-[0_1px_20px_-6px_oklch(0_0_0/0.3)]" : "bg-transparent border-b border-transparent"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse transition-transform duration-300 group-hover:scale-110",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-5 w-5 text-primary-foreground" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors",
						children: "YCode"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex",
					children: [
						"features",
						"architecture",
						"demo",
						"pricing"
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${s}`,
						className: "nav-underline hover:text-foreground transition-colors capitalize py-1",
						children: s
					}, s))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							onClick: toggleTheme,
							className: "rounded-xl border border-border bg-card/40 hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105",
							"aria-label": "Toggle theme",
							children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							size: "sm",
							className: "hidden sm:inline-flex rounded-xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/login",
								children: "Sign in"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							className: "rounded-xl shadow-glow hover:opacity-95 btn-shine",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/register",
								children: ["Get started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-1.5 h-4 w-4" })]
							})
						})
					]
				})
			]
		})
	});
}
function Hero() {
	const [activeTab, setActiveTab] = (0, import_react.useState)("chat");
	const [typedText, setTypedText] = (0, import_react.useState)("");
	const [typingIndex, setTypingIndex] = (0, import_react.useState)(0);
	const chatQuestion = "How does database pooling work here?";
	(0, import_react.useEffect)(() => {
		if (activeTab !== "chat") {
			setTypedText("");
			setTypingIndex(0);
			return;
		}
		const timer = setTimeout(() => {
			if (typingIndex < 36) {
				setTypedText((prev) => prev + chatQuestion[typingIndex]);
				setTypingIndex((prev) => prev + 1);
			}
		}, 45);
		return () => clearTimeout(timer);
	}, [activeTab, typingIndex]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden bg-grid",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-mesh" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[10%] left-[15%] h-72 w-72 rounded-full bg-primary/15 blur-[120px] animate-orb-1 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[15%] right-[10%] h-64 w-64 rounded-full bg-fuchsia-500/12 blur-[100px] animate-orb-2 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[50%] left-[60%] h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px] animate-orb-3 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 noise-overlay pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-7xl px-6 pt-24 pb-32 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						className: "mb-6 border-primary/30 bg-primary/10 text-primary px-4 py-1.5 text-xs animate-slide-up font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-1.5 h-3.5 w-3.5" }), " Powered by frontier LLMs"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mx-auto max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "animate-text-reveal inline-block",
							children: "Chat with any "
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "gradient-text-animated animate-text-reveal delay-2 inline-block",
							children: "codebase"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-slide-up delay-3",
						style: { animationFillMode: "both" },
						children: "YCode indexes your GitHub repositories and turns them into an intelligent, searchable knowledge base. Ask questions, generate docs, and understand architecture — instantly."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap items-center justify-center gap-4 animate-slide-up delay-4",
						style: { animationFillMode: "both" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							className: "shadow-glow rounded-xl px-8 py-6 text-md font-semibold btn-shine",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/register",
								children: ["Start indexing free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-5 w-5" })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							className: "rounded-xl px-8 py-6 text-md hover:scale-[1.02] transition-transform",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#demo",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "mr-2 h-5 w-5" }), " View demo"]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mt-20 max-w-5xl animate-slide-up delay-5",
						style: { animationFillMode: "both" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "card-3d glass rounded-2xl p-2.5 shadow-elegant border border-border/80 gradient-border-active noise-overlay",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 rounded-xl border border-border bg-card/90 overflow-hidden shadow-inner",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-border bg-muted/20 px-4 py-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-3 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-colors" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-3 rounded-full bg-green-500/70 hover:bg-green-500 transition-colors" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 bg-card border border-border/60 rounded-lg p-0.5 shadow-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => setActiveTab("chat"),
													className: `px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === "chat" ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30" : "text-muted-foreground hover:text-foreground"}`,
													children: "💬 AI Chat"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => setActiveTab("search"),
													className: `px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === "search" ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30" : "text-muted-foreground hover:text-foreground"}`,
													children: "🔍 Semantic Search"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => setActiveTab("graph"),
													className: `px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === "graph" ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30" : "text-muted-foreground hover:text-foreground"}`,
													children: "🕸️ Dependency Graph"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[52px] hidden sm:block" })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-12 gap-0 min-h-[320px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-12 md:col-span-3 border-b md:border-b-0 md:border-r border-border p-4 text-left bg-card/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] uppercase font-bold tracking-wider text-muted-foreground/70 mb-3 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "h-3.5 w-3.5 text-primary/70" }), " Project Workspace"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5 font-mono text-xs text-muted-foreground select-none",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-foreground py-0.5 px-1.5 rounded bg-muted/40 font-semibold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "h-3.5 w-3.5 text-yellow-500/80" }), " src"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "h-3.5 w-3.5 text-yellow-500/80" }), " lib"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 pl-8 py-0.5 text-primary bg-primary/5 rounded border-l-2 border-primary px-1 font-semibold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3.5 w-3.5 text-primary" }), " db.ts"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 pl-8 py-0.5 hover:text-foreground cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3.5 w-3.5 text-muted-foreground/75" }), " auth.ts"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "h-3.5 w-3.5 text-yellow-500/80" }), " routes"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3.5 w-3.5 text-muted-foreground/75" }), " middleware.ts"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 py-0.5 hover:text-foreground cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3.5 w-3.5 text-muted-foreground/75" }), " package.json"]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-12 md:col-span-9 bg-card/20",
										children: [
											activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-5 text-left flex flex-col h-full justify-between min-h-[320px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-4 overflow-y-auto max-h-[250px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-8 w-8 rounded-full bg-secondary border border-border grid place-items-center text-xs font-semibold shrink-0",
															children: "U"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "rounded-2xl bg-muted/70 px-4 py-2 text-sm max-w-[85%] text-foreground font-medium shadow-sm",
															children: [typedText || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-muted-foreground italic",
																children: "Typing..."
															}), typingIndex < 36 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-1.5 h-4 ml-0.5 bg-primary caret-blink" })]
														})]
													}), typingIndex >= 36 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-3 animate-slide-up",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-8 w-8 rounded-full bg-gradient-to-br from-primary to-fuchsia-500 shadow-glow grid place-items-center shrink-0",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary-foreground" })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-3 max-w-[85%]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "rounded-2xl bg-gradient-to-br from-primary/10 to-fuchsia-500/5 border border-primary/20 p-4 text-sm text-foreground shadow-sm",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "leading-relaxed",
																	children: [
																		"Database pooling is configured in ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "font-mono bg-muted/60 px-1 rounded text-primary text-xs font-semibold",
																			children: "src/lib/db.ts"
																		}),
																		" using ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "font-mono text-xs bg-muted/60 px-1 rounded text-foreground",
																			children: "pg.Pool"
																		}),
																		"."
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "mt-3 bg-background/80 p-3 rounded-lg border border-border/50 font-mono text-[11px] text-muted-foreground overflow-x-auto leading-normal",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-primary font-semibold",
																			children: "export const"
																		}),
																		" db = ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-fuchsia-400",
																			children: "new"
																		}),
																		" ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-indigo-400",
																			children: "Pool"
																		}),
																		"(",
																		`{`,
																		"\n",
																		"  max: ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-amber-400",
																			children: "20"
																		}),
																		",",
																		"\n",
																		"  idleTimeoutMillis: ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-amber-400",
																			children: "30000"
																		}),
																		",",
																		"\n",
																		"  ssl: ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-primary font-semibold",
																			children: "true"
																		}),
																		"\n",
																		`})`
																	]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap gap-2 items-center",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[10px] uppercase font-bold text-muted-foreground mr-1",
																		children: "References:"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline cursor-pointer bg-primary/5 px-2.5 py-0.5 rounded-full border border-primary/10 hover:border-primary/30 transition-colors",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }), " db.ts:10-18"]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer bg-muted/50 px-2.5 py-0.5 rounded-full border border-border hover:border-primary/20 transition-colors",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }), " server.ts:42"]
																	})
																]
															})]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "border-t border-border/75 pt-3 mt-auto flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														disabled: true,
														placeholder: "Ask YCode a question...",
														className: "bg-background/40 border border-border px-3.5 py-1.5 rounded-xl text-xs flex-grow focus:outline-none"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														className: "rounded-xl px-4 text-xs",
														disabled: true,
														children: "Send"
													})]
												})]
											}),
											activeTab === "search" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-5 text-left flex flex-col h-full justify-between min-h-[320px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-4",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															readOnly: true,
															value: "database connection pool settings",
															className: "w-full bg-background/60 border border-border pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none text-foreground font-semibold"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-2.5 overflow-y-auto max-h-[190px]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "p-3 bg-muted/40 rounded-xl border border-border/60 hover:border-primary/40 hover:bg-muted/60 transition-all cursor-pointer shadow-sm hover:-translate-y-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between mb-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-mono text-xs font-semibold text-foreground flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3.5 w-3.5 text-primary" }), " src/lib/db.ts"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-bold text-success bg-success/15 px-2.5 py-0.5 rounded-full border border-success/20",
																	children: "98% match"
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-muted-foreground line-clamp-1 font-mono bg-background/50 p-1.5 rounded border border-border/40",
																children: ["line 12: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-foreground font-medium",
																	children: "max: parseInt(process.env.DB_POOL_MAX || \"20\"),"
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "p-3 bg-muted/20 rounded-xl border border-border/40 hover:border-primary/30 hover:bg-muted/40 transition-all cursor-pointer shadow-sm hover:-translate-y-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between mb-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-mono text-xs font-semibold text-muted-foreground flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3.5 w-3.5" }), " src/server.ts"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[10px] font-bold text-primary/80 bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20",
																	children: "84% match"
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-muted-foreground line-clamp-1 font-mono bg-background/50 p-1.5 rounded border border-border/40",
																children: ["line 42: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-muted-foreground",
																	children: "logger.info(\"Database pool established with size: \" + dbConfig.max);"
																})]
															})]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-muted-foreground text-center italic mt-auto",
													children: "Semantic search analyzes embedding models to discover conceptual context rather than simple text keywords."
												})]
											}),
											activeTab === "graph" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 text-left flex flex-col h-full justify-between min-h-[320px] relative overflow-hidden bg-card/10",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative flex-grow flex items-center justify-center min-h-[220px]",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
																className: "absolute inset-0 w-full h-full pointer-events-none",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
																		d: "M 180,110 L 260,110",
																		stroke: "var(--primary)",
																		strokeWidth: "2",
																		fill: "none",
																		className: "animate-draw-line opacity-65"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
																		d: "M 340,110 L 420,110",
																		stroke: "var(--primary)",
																		strokeWidth: "2",
																		fill: "none",
																		className: "animate-draw-line opacity-65"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
																		d: "M 300,135 L 300,195",
																		stroke: "var(--primary)",
																		strokeWidth: "2",
																		fill: "none",
																		className: "animate-draw-line opacity-65"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
																		d: "M 300,85 L 300,30",
																		stroke: "var(--primary)",
																		strokeWidth: "2",
																		fill: "none",
																		className: "animate-draw-line opacity-65"
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "absolute z-10 p-2 rounded-xl glass border-primary bg-background/95 shadow-glow flex flex-col items-center gap-1 select-none animate-pulse-glow",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "h-6 w-6 rounded-lg bg-primary/20 text-primary grid place-items-center",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-3.5 w-3.5" })
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[9px] font-bold text-foreground",
																	children: "src/lib/db.ts"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "absolute top-[10%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-110 hover:border-primary/20 transition-all select-none cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3 w-3 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[9px] text-muted-foreground font-semibold",
																	children: "server.ts"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "absolute left-[8%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-110 hover:border-primary/20 transition-all select-none cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3 w-3 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[9px] text-muted-foreground font-semibold",
																	children: "auth.ts"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "absolute right-[8%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-110 hover:border-primary/20 transition-all select-none cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3 w-3 text-primary/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[9px] text-foreground font-semibold",
																	children: "middleware.ts"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "absolute bottom-[10%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-110 hover:border-primary/20 transition-all select-none cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3 w-3 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[9px] text-muted-foreground font-semibold",
																	children: "routes/index.tsx"
																})]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "relative text-[10px] text-muted-foreground text-center bg-background/50 py-1.5 px-3 rounded-lg border border-border/40 mt-auto",
														children: "Hovering or clicking nodes details references, imports, and cross-file dependencies."
													})
												]
											})
										]
									})]
								})]
							})
						})
					})
				]
			})
		]
	});
}
function StatsStrip() {
	const { ref, inView } = useInView(.3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref,
		className: "relative border-y border-border bg-card/30 backdrop-blur-sm py-8 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-mesh opacity-40 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative mx-auto max-w-7xl px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 gap-6",
				children: [
					{
						value: 1e4,
						suffix: "+",
						label: "Repos Indexed",
						icon: Database
					},
					{
						value: 5e5,
						suffix: "+",
						label: "Queries Answered",
						icon: MessagesSquare
					},
					{
						value: 99,
						suffix: "%",
						label: "Uptime SLA",
						icon: Globe
					},
					{
						value: 50,
						suffix: "ms",
						label: "Avg Response",
						icon: Zap
					}
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`,
					style: { transitionDelay: `${i * 120}ms` },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary mb-2 mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl sm:text-3xl font-extrabold text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedCounter, {
								target: s.value,
								suffix: s.suffix
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground font-medium mt-1",
							children: s.label
						})
					]
				}, s.label))
			})
		})]
	});
}
function LogoStrip() {
	const logos = [
		"Vercel",
		"Linear",
		"Supabase",
		"Prisma",
		"Stripe",
		"Cloudflare",
		"Shopify",
		"Notion"
	];
	const doubled = [...logos, ...logos];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-b border-border bg-card/10 backdrop-blur-sm relative overflow-hidden py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-background via-transparent to-background pointer-events-none z-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-7xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground/60 mb-8",
				children: "Trusted by engineers at"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden relative",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-8 animate-marquee w-max",
					children: doubled.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 px-5 py-2.5 rounded-xl glass border-border/40 hover:border-primary/30 text-muted-foreground/60 hover:text-foreground transition-all duration-300 shadow-sm cursor-pointer select-none shrink-0 text-sm font-semibold hover:scale-105 grayscale hover:grayscale-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-primary/50 animate-pulse-dot" }),
							" ",
							n
						]
					}, `${n}-${i}`))
				})
			})]
		})]
	});
}
function Features() {
	const { ref, inView } = useInView(.1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "features",
		className: "mx-auto max-w-7xl px-6 py-28 relative",
		ref,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-orb-1" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[10%] right-[-5%] w-[250px] h-[250px] bg-fuchsia-500/8 rounded-full blur-[100px] pointer-events-none animate-orb-2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-2xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "outline",
						className: "mb-4 border-primary/20 bg-primary/5 text-primary",
						children: "Core Capabilities"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-4xl font-extrabold tracking-tight sm:text-5xl",
						children: "Everything you need to understand code"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground text-md leading-relaxed",
						children: "A complete platform for indexing, exploring, and reasoning about repositories."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 relative",
				children: [
					{
						icon: MessagesSquare,
						title: "AI Chat",
						desc: "Ask questions in natural language and get grounded answers with file references."
					},
					{
						icon: Search,
						title: "Semantic Search",
						desc: "Find code by meaning, not just keywords. Powered by embeddings."
					},
					{
						icon: FileText,
						title: "Auto Documentation",
						desc: "Generate READMEs, API docs, and architecture guides in seconds."
					},
					{
						icon: Network,
						title: "Dependency Graph",
						desc: "Visualize how modules, files, and functions connect."
					},
					{
						icon: ChartColumn,
						title: "Analytics",
						desc: "Understand your codebase at a glance with rich charts and insights."
					},
					{
						icon: ShieldCheck,
						title: "Secure by design",
						desc: "Your code stays private. Bring your own LLM or vector DB."
					}
				].map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `group relative overflow-hidden rounded-2xl border border-border/80 bg-card/45 p-6 card-hover-glow gradient-border transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
					style: { transitionDelay: `${i * 100}ms` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/5 text-primary group-hover:from-primary/30 group-hover:to-fuchsia-500/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "h-5.5 w-5.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-bold text-foreground group-hover:text-primary transition-colors",
								children: f.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground leading-relaxed",
								children: f.desc
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-transparent group-hover:to-fuchsia-500/5 transition-all duration-500 z-0 pointer-events-none" })]
				}, f.title))
			})
		]
	});
}
function Architecture() {
	const { ref, inView } = useInView(.15);
	const layers = [
		{
			icon: Github,
			label: "GitHub Repo",
			desc: "Clone & sync",
			num: "01"
		},
		{
			icon: Zap,
			label: "Parser + Chunker",
			desc: "AST-aware splitting",
			num: "02"
		},
		{
			icon: Database,
			label: "Vector Store",
			desc: "Embeddings index",
			num: "03"
		},
		{
			icon: Sparkles,
			label: "LLM Reasoning",
			desc: "Retrieval augmented",
			num: "04"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "architecture",
		className: "border-y border-border bg-card/10 backdrop-blur-sm relative py-28 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-mesh opacity-30 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 noise-overlay pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-7xl px-6",
				ref,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-2xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "mb-4 border-primary/20 bg-primary/5 text-primary",
							children: "Data Ingestion"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-4xl font-extrabold tracking-tight sm:text-5xl",
							children: "How it works"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground text-md leading-relaxed",
							children: "A modern semantic retrieval pipeline built specifically for code."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 grid gap-6 md:grid-cols-4",
					children: layers.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `group relative rounded-2xl border border-border/80 bg-background/80 p-6 text-center card-hover-glow gradient-border transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
						style: { transitionDelay: `${i * 150}ms` },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute -top-3 -right-3 h-7 w-7 rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground text-[10px] font-bold grid place-items-center shadow-glow z-10",
								children: l.num
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mb-4 grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary shadow-inner group-hover:scale-110 group-hover:shadow-glow transition-all duration-300",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(l.icon, { className: "h-6 w-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-semibold text-foreground",
								children: l.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground mt-1.5",
								children: l.desc
							}),
							i < layers.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-1/2 -right-4 hidden -translate-y-1/2 text-primary/40 md:block z-10 text-xl font-bold",
								children: "→"
							})
						]
					}, l.label))
				})]
			})
		]
	});
}
function Demo() {
	const { ref, inView } = useInView(.15);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "demo",
		className: "mx-auto max-w-7xl px-6 py-28",
		ref,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-center gap-16 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `text-left transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "outline",
						className: "mb-4 border-success/30 bg-success/10 text-success font-medium",
						children: "Live terminal preview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-4xl font-extrabold tracking-tight sm:text-5xl",
						children: "See YCode think"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground text-md leading-relaxed",
						children: "Every answer is grounded in your actual source code. YCode retrieves the most relevant snippets, reasons across them, and cites its sources."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 space-y-3.5",
						children: [
							"Ground answers in real files with line-level references",
							"Streaming responses with confidence scores",
							"Works with private repos via access token",
							"One-click documentation export"
						].map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `flex items-start gap-3 text-sm text-muted-foreground transition-all duration-500 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`,
							style: { transitionDelay: `${300 + i * 100}ms` },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 h-5 w-5 rounded-full bg-success/15 grid place-items-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-success" })
							}), b]
						}, b))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							className: "rounded-xl px-6 shadow-glow btn-shine",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/app",
								children: ["Open dashboard ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
							})
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`,
				style: { transitionDelay: "200ms" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "glass rounded-2xl p-4 shadow-elegant border border-border/80 card-3d gradient-border-active noise-overlay",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-border/60 pb-2 mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "h-3.5 w-3.5 text-success" }), " ycode-cli v1.0.4"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2.5 w-2.5 rounded-full bg-red-500/60" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2.5 w-2.5 rounded-full bg-yellow-500/60" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2.5 w-2.5 rounded-full bg-green-500/60" })
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
							className: "overflow-x-auto text-left rounded-lg bg-background/80 p-4 text-xs leading-relaxed font-mono text-muted-foreground",
							children: [
								`> ycode ask "where is rate limiting?"

`,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-success font-semibold",
									children: "✓"
								}),
								` Retrieved 4 files (avg similarity: `,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "0.87"
								}),
								`)
`,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-success font-semibold",
									children: "✓"
								}),
								` Reasoning across `,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "128"
								}),
								` tokens

`,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground font-semibold",
									children: "Answer:"
								}),
								`
Rate limiting is implemented in \`src/middleware.ts\`
using Upstash Redis via the \`@upstash/ratelimit\` package.
It runs on the edge for all /api/* routes with a
sliding window of `,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-400",
									children: "10"
								}),
								` requests / `,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-400",
									children: "10"
								}),
								` seconds per IP.

`,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground/60",
									children: "References:"
								}),
								`
  `,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "↳"
								}),
								` src/middleware.ts:12-38
  `,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "↳"
								}),
								` src/lib/rate-limit.ts:1-24
  `,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "↳"
								}),
								` package.json:34`
							]
						})]
					})
				})
			})]
		})
	});
}
function CTA() {
	const { ref, inView } = useInView(.2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "pricing",
		className: "mx-auto max-w-5xl px-6 py-20",
		ref,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-primary/10 via-card to-fuchsia-500/10 p-12 sm:p-16 text-center shadow-elegant gradient-border-active noise-overlay transition-all duration-700 ${inView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-mesh opacity-60 pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[15%] left-[10%] h-2 w-2 rounded-full bg-primary/40 animate-twinkle pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-[25%] right-[15%] h-1.5 w-1.5 rounded-full bg-fuchsia-400/40 animate-twinkle pointer-events-none",
					style: { animationDelay: "0.5s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-[20%] left-[20%] h-1.5 w-1.5 rounded-full bg-cyan-400/40 animate-twinkle pointer-events-none",
					style: { animationDelay: "1s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-[60%] right-[25%] h-2 w-2 rounded-full bg-primary/30 animate-twinkle pointer-events-none",
					style: { animationDelay: "1.5s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-[35%] left-[60%] h-1 w-1 rounded-full bg-fuchsia-300/50 animate-twinkle pointer-events-none",
					style: { animationDelay: "2s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-[40%] left-[5%] h-1 w-1 rounded-full bg-primary/50 animate-twinkle pointer-events-none",
					style: { animationDelay: "0.8s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-2xl mx-auto z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-4xl font-extrabold tracking-tight sm:text-5xl",
							children: "Ready to understand your code?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-4 max-w-lg text-muted-foreground text-md leading-relaxed",
							children: "Free while in beta. No credit card required. Connect your first repository in 30 seconds."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								className: "shadow-glow rounded-xl px-8 py-6 text-md font-semibold btn-shine",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/register",
									children: ["Get started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								variant: "outline",
								className: "rounded-xl px-8 py-6 text-md hover:scale-[1.02] transition-transform",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/app",
									children: "Open dashboard"
								})
							})]
						})
					]
				})
			]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "relative border-t border-border overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 font-semibold",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-3.5 w-3.5 text-primary-foreground" })
					}),
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" YCode Labs"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-6 font-medium",
				children: [
					"Privacy",
					"Terms",
					"Docs",
					"GitHub"
				].map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#",
					className: "nav-underline hover:text-foreground transition-colors py-1",
					children: link
				}, link))
			})]
		})]
	});
}
//#endregion
export { Landing as component };

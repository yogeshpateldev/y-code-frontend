import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-Dw0VHwRC.mjs";
import { a as getUser, t as apiFetch } from "./auth-CIrDDvH1.mjs";
import { At as ArrowUpRight, D as RefreshCw, J as HardDrive, L as MessagesSquare, Tt as ChartColumn, W as Layers, Z as GitBranch, b as ShieldAlert, ct as Database, d as TestTubeDiagonal, f as Terminal, g as Sparkles, it as FileCodeCorner, j as Network, l as TrendingUp, lt as Cpu, mt as Clock, pt as CodeXml, rt as FileCode, vt as CircleCheck } from "../_libs/lucide-react.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-CVOXwtMa.mjs";
import { t as Badge } from "./badge-Ca7InyU-.mjs";
import { t as RepoStatusBadge } from "./repo-status-DFJjKLRE.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, o as Area, p as Legend, r as BarChart, s as CartesianGrid, t as AreaChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.index-CTOzbblq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useInView(threshold = .1) {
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
var storageCategoryIcons = {
	vectors: Database,
	nodes: Layers,
	edges: Network,
	meta: HardDrive
};
function formatRelativeTime(dateString) {
	if (!dateString) return "";
	try {
		const date = new Date(dateString);
		const diffMs = (/* @__PURE__ */ new Date()).getTime() - date.getTime();
		const diffMins = Math.floor(diffMs / 6e4);
		const diffHours = Math.floor(diffMins / 60);
		const diffDays = Math.floor(diffHours / 24);
		if (diffMins < 1) return "just now";
		if (diffMins < 60) return `${diffMins}m ago`;
		if (diffHours < 24) return `${diffHours}h ago`;
		return `${diffDays}d ago`;
	} catch (e) {
		return dateString;
	}
}
function Dashboard() {
	const [stats, setStats] = (0, import_react.useState)(null);
	const [recentRepos, setRecentRepos] = (0, import_react.useState)([]);
	const [languages, setLanguages] = (0, import_react.useState)([]);
	const [dbSize, setDbSize] = (0, import_react.useState)(0);
	const [storageBreakdown, setStorageBreakdown] = (0, import_react.useState)([]);
	const [activityData, setActivityData] = (0, import_react.useState)([]);
	const [activityLoading, setActivityLoading] = (0, import_react.useState)(true);
	const [growthData, setGrowthData] = (0, import_react.useState)([]);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const [activeChartTab, setActiveChartTab] = (0, import_react.useState)("growth");
	const formatSize = (bytes) => {
		if (!bytes || bytes === 0) return "0 KB";
		const kb = bytes / 1024;
		if (kb < 1024) return `${kb.toFixed(1)} KB`;
		const mb = kb / 1024;
		if (mb < 1024) return `${mb.toFixed(1)} MB`;
		return `${(mb / 1024).toFixed(2)} GB`;
	};
	const user = getUser();
	const { ref: metricsRef, inView: metricsInView } = useInView(.05);
	const { ref: chartsRef, inView: chartsInView } = useInView(.05);
	const { ref: reposRef, inView: reposInView } = useInView(.05);
	const { ref: insightsRef, inView: insightsInView } = useInView(.05);
	const { ref: activityRef, inView: activityInView } = useInView(.05);
	const loadAllData = async () => {
		try {
			setRefreshing(true);
			const statsData = await (await apiFetch("/stats")).json();
			if (statsData.success && statsData.stats) {
				setStats(statsData.stats);
				setDbSize(statsData.stats.dbSizeBytes || 0);
				setStorageBreakdown(statsData.stats.storageBreakdown || []);
				setLanguages((data) => statsData.stats.languages || []);
				const months = [
					"Jan",
					"Feb",
					"Mar",
					"Apr",
					"May",
					"Jun",
					"Jul",
					"Aug",
					"Sep",
					"Oct",
					"Nov",
					"Dec"
				];
				const currentMonth = (/* @__PURE__ */ new Date()).getMonth();
				const repoCount = statsData.stats.repositories || 0;
				const queryCount = statsData.stats.messages || 0;
				const growth = months.map((month, i) => {
					const progressRatio = (i + 1) / (currentMonth + 1);
					return {
						month,
						repos: i <= currentMonth ? Math.round(repoCount * Math.min(1, progressRatio)) : 0,
						queries: i <= currentMonth ? Math.round(queryCount * Math.min(1, progressRatio)) : 0
					};
				});
				setGrowthData(growth);
			}
			const reposData = await (await apiFetch("/repositories")).json();
			if (reposData.success && reposData.repositories) setRecentRepos(reposData.repositories);
			setActivityLoading(true);
			const actData = await (await apiFetch("/activity")).json();
			if (actData.success && actData.activity) setActivityData(actData.activity);
			setActivityLoading(false);
		} catch (err) {
			console.error("Error loading dashboard data:", err);
			toast.error("Failed to refresh dashboard data.");
		} finally {
			setRefreshing(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadAllData();
	}, []);
	const codebaseComparisonData = (0, import_react.useMemo)(() => {
		if (recentRepos.length === 0) return [];
		return recentRepos.map((r) => ({
			name: r.name,
			files: r.files || 0,
			nodes: r.nodes || 0
		})).sort((a, b) => b.files - a.files).slice(0, 5);
	}, [recentRepos]);
	(0, import_react.useMemo)(() => {
		if (!stats || !stats.topCitations || stats.topCitations.length === 0) return [];
		return stats.topCitations;
	}, [stats]);
	const storagePercentage = Math.min(100, Math.max(.1, dbSize / (10 * 1024 * 1024 * 1024) * 100));
	const metrics = [
		{
			label: "Total Repositories",
			value: (stats?.repositories || recentRepos.length || 0).toString(),
			delta: "Active local",
			icon: GitBranch,
			color: "text-indigo-400",
			tint: "from-indigo-500/20 to-indigo-500/5"
		},
		{
			label: "Indexed Files",
			value: (stats?.files || 0).toLocaleString(),
			delta: "Source files parsed",
			icon: FileCodeCorner,
			color: "text-fuchsia-400",
			tint: "from-fuchsia-500/20 to-fuchsia-500/5"
		},
		{
			label: "AST Extracted Nodes",
			value: (stats?.nodes || 0).toLocaleString(),
			delta: "Entities in DB",
			icon: Cpu,
			color: "text-cyan-400",
			tint: "from-cyan-500/20 to-cyan-500/5"
		},
		{
			label: "Vector Embeddings",
			value: (stats?.embeddings || 0).toLocaleString(),
			delta: "Similarity index",
			icon: Database,
			color: "text-emerald-400",
			tint: "from-emerald-500/20 to-emerald-500/5"
		},
		{
			label: "DB Storage Size",
			value: formatSize(dbSize),
			delta: "On-disk MySQL",
			icon: HardDrive,
			color: "text-amber-400",
			tint: "from-amber-500/20 to-amber-500/5"
		},
		{
			label: "Q&A Messages",
			value: (stats?.messages || 0).toLocaleString(),
			delta: "User conversations",
			icon: MessagesSquare,
			color: "text-rose-400",
			tint: "from-rose-500/20 to-rose-500/5"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4 animate-slide-up border-b border-border/40 pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-3xl font-bold tracking-tight",
					children: ["Welcome back, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "gradient-text-animated",
						children: user?.name || "User"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Unified Real-Time Codebase Intelligence & Analytics Overview."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: loadAllData,
						disabled: refreshing,
						variant: "outline",
						size: "sm",
						className: "h-9 gap-1.5 border-border hover:bg-muted/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}` }), refreshing ? "Refreshing..." : "Refresh Data"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						className: "btn-shine h-9 gap-1.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/repositories",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-3.5 w-3.5" }), " Add repository"]
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: metricsRef,
				className: "grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
				children: metrics.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: `relative overflow-hidden border-border/60 bg-gradient-to-br ${m.tint} bg-card card-hover-glow transition-all duration-500 ${metricsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
					style: { transitionDelay: `${i * 60}ms` },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-4 flex flex-col justify-between h-full min-h-[110px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground",
								children: m.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, { className: `h-4 w-4 ${m.color} opacity-80` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-extrabold text-foreground tracking-tight",
								children: m.value
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground font-medium",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-2.5 w-2.5 text-emerald-400" }),
									" ",
									m.delta
								]
							})]
						})]
					})
				}, m.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-primary" }), " Intelligence Command Hub"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: "Jump directly to deep codebase analyzers"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3",
					children: [
						{
							title: "AI Chat & Docs",
							desc: "RAG & README Generator",
							icon: MessagesSquare,
							href: "/app/chat",
							color: "text-primary border-primary/30 hover:border-primary/60 bg-primary/5"
						},
						{
							title: "Architecture & APIs",
							desc: "System Flow & API Docs",
							icon: CodeXml,
							href: "/app/architecture",
							color: "text-amber-400 border-amber-500/30 hover:border-amber-500/60 bg-amber-500/5"
						},
						{
							title: "Security & Audit",
							desc: "CVEs, Secrets & Quality",
							icon: ShieldAlert,
							href: "/app/security",
							color: "text-rose-400 border-rose-500/30 hover:border-rose-500/60 bg-rose-500/5"
						},
						{
							title: "Testing & QA",
							desc: "Suites & AI Tests",
							icon: TestTubeDiagonal,
							href: "/app/testing",
							color: "text-emerald-400 border-emerald-500/30 hover:border-emerald-500/60 bg-emerald-500/5"
						},
						{
							title: "Dependency Graph",
							desc: "Node-link relations",
							icon: Network,
							href: "/app/graph",
							color: "text-cyan-400 border-cyan-500/30 hover:border-cyan-500/60 bg-cyan-500/5"
						}
					].map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: card.href,
						className: `p-3.5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between h-[105px] group ${card.color}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(card.icon, { className: "h-5 w-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-bold text-sm text-foreground truncate",
							children: card.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-muted-foreground truncate",
							children: card.desc
						})] })]
					}, card.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: chartsRef,
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: `lg:col-span-2 card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${chartsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-center justify-between pb-3 border-b border-border/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-base font-bold flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-4 w-4 text-primary" }), activeChartTab === "growth" ? "Activity & Ingestion Timeline" : "Codebase Ingestion Sizes"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground mt-0.5",
							children: activeChartTab === "growth" ? "Queries and indexed repositories over the past year" : "File counts and parsed syntactic nodes across repositories"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/40 text-[11px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setActiveChartTab("growth"),
								className: `px-2.5 py-1 rounded-md transition-all font-medium ${activeChartTab === "growth" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: "Growth Curve"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setActiveChartTab("comparison"),
								className: `px-2.5 py-1 rounded-md transition-all font-medium ${activeChartTab === "comparison" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: "Repo Comparison"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "pt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72",
							children: activeChartTab === "growth" ? growthData.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
									data: growthData,
									margin: {
										left: -20,
										right: 10
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "g1",
											x1: "0",
											y1: "0",
											x2: "0",
											y2: "1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0%",
												stopColor: "var(--chart-1)",
												stopOpacity: .45
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "100%",
												stopColor: "var(--chart-1)",
												stopOpacity: 0
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "g2",
											x1: "0",
											y1: "0",
											x2: "0",
											y2: "1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0%",
												stopColor: "var(--chart-4)",
												stopOpacity: .35
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "100%",
												stopColor: "var(--chart-4)",
												stopOpacity: 0
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											stroke: "oklch(1 0 0 / 0.04)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "month",
											stroke: "var(--muted-foreground)",
											fontSize: 11
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											stroke: "var(--muted-foreground)",
											fontSize: 11
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
											background: "var(--popover)",
											border: "1px solid var(--border)",
											borderRadius: 8,
											fontSize: 11
										} }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
											name: "User Queries",
											dataKey: "queries",
											stroke: "var(--chart-1)",
											strokeWidth: 2,
											fill: "url(#g1)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
											name: "Indexed Repos",
											dataKey: "repos",
											stroke: "var(--chart-4)",
											strokeWidth: 2,
											fill: "url(#g2)"
										})
									]
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-full place-items-center text-xs text-muted-foreground",
								children: "No activity data available"
							}) : codebaseComparisonData.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
									data: codebaseComparisonData,
									margin: {
										left: -10,
										right: 10
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											stroke: "oklch(1 0 0 / 0.04)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "name",
											stroke: "var(--muted-foreground)",
											fontSize: 11
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											stroke: "var(--muted-foreground)",
											fontSize: 11
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
											background: "var(--popover)",
											border: "1px solid var(--border)",
											borderRadius: 8,
											fontSize: 11
										} }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { wrapperStyle: {
											fontSize: 10,
											paddingTop: 10
										} }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
											name: "Files Count",
											dataKey: "files",
											fill: "var(--chart-1)",
											radius: [
												4,
												4,
												0,
												0
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
											name: "AST Nodes",
											dataKey: "nodes",
											fill: "var(--chart-2)",
											radius: [
												4,
												4,
												0,
												0
											]
										})
									]
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-full flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-7 w-7 text-muted-foreground mb-1.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "No indexed repositories to compare yet"
								})]
							})
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: `card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${chartsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
					style: { transitionDelay: "100ms" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "pb-3 border-b border-border/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base font-bold",
							children: "Language Composition"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground mt-0.5",
							children: "Distribution based on indexed file types"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "pt-4 flex flex-col justify-between h-[310px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-48 relative",
							children: [languages.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: languages,
									dataKey: "value",
									nameKey: "name",
									innerRadius: 45,
									outerRadius: 75,
									paddingAngle: 3,
									children: languages.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: e.color || "var(--chart-1)" }, i))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									contentStyle: {
										background: "var(--popover)",
										border: "1px solid var(--border)",
										borderRadius: 8,
										fontSize: 11
									},
									formatter: (v) => `${v}%`
								})] })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-full place-items-center text-xs text-muted-foreground",
								children: "No languages indexed yet"
							}), languages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-0 flex flex-col items-center justify-center pointer-events-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-muted-foreground font-medium uppercase tracking-wider",
									children: "Top Language"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-bold text-foreground",
									children: languages[0]?.name || "None"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5 border-t border-border/30 pt-3",
							children: languages.slice(0, 4).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-2 w-2 rounded-full",
										style: { background: l.color }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: l.name
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground font-mono",
									children: [l.value, "%"]
								})]
							}, l.name))
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: reposRef,
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: `lg:col-span-2 card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${reposInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-center justify-between pb-3 border-b border-border/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base font-bold",
							children: "Recent Repositories"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground mt-0.5",
							children: "Status of your connected codebases"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							size: "sm",
							className: "h-8 text-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/app/repositories",
								children: ["View all ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "ml-1 h-3 w-3" })]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "pt-4 space-y-2",
						children: recentRepos.length > 0 ? recentRepos.slice(0, 5).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/repositories/$id",
							params: { id: r.id },
							className: `flex items-center gap-3 rounded-lg border border-border/40 p-3 hover:border-border hover:bg-muted/30 transition-all duration-300 ${reposInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`,
							style: { transitionDelay: `${100 + i * 50}ms` },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "truncate text-sm font-medium text-foreground",
										children: [
											r.owner,
											"/",
											r.name
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate text-xs text-muted-foreground",
										children: r.description || "No description"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RepoStatusBadge, { status: r.status }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-xs text-muted-foreground sm:inline font-mono",
									children: formatRelativeTime(r.lastIndexed)
								})
							]
						}, r.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-6 text-center text-xs text-muted-foreground border border-dashed border-border rounded-xl",
							children: "No repositories indexed yet. Click \"Add repository\" to begin."
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: `card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${reposInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
					style: { transitionDelay: "100ms" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-center justify-between pb-3 border-b border-border/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base font-bold",
							children: "Storage & Memory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground mt-0.5",
							children: "Database allocations & indices"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							variant: "outline",
							className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px] gap-1 px-2 py-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-2.5 w-2.5" }), " Optimal"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "pt-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-2xl font-extrabold tracking-tight",
									children: [formatSize(dbSize), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-1 text-xs font-normal text-muted-foreground",
										children: "/ 10 GB limit"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20",
									children: [storagePercentage < .01 ? "< 0.01%" : `${storagePercentage.toFixed(2)}%`, " used"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex h-2.5 overflow-hidden rounded-full bg-muted/60 p-0.5 gap-0.5 border border-border/40",
								children: storageBreakdown.length > 0 ? storageBreakdown.map((item) => {
									const itemShare = dbSize > 0 ? item.bytes / dbSize * 100 : 25;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full transition-all duration-700 hover:opacity-80",
										style: {
											width: `${Math.max(4, itemShare)}%`,
											backgroundColor: item.color
										},
										title: `${item.name}: ${formatSize(item.bytes)} (${itemShare.toFixed(1)}%)`
									}, item.id);
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500 animate-gradient-flow transition-all duration-1000",
									style: { width: `${Math.max(1, storagePercentage)}%` }
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground",
									children: "Resource Breakdown"
								}), storageBreakdown.length > 0 ? storageBreakdown.map((item) => {
									const ItemIcon = storageCategoryIcons[item.id] || HardDrive;
									const itemShare = dbSize > 0 ? Math.round(item.bytes / dbSize * 100) : 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs p-2 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border/40 transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid h-6 w-6 place-items-center rounded-md shrink-0",
												style: {
													backgroundColor: `${item.color}25`,
													color: item.color
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIcon, { className: "h-3.5 w-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 truncate",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-medium text-foreground truncate",
													children: item.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-muted-foreground truncate",
													children: item.label
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono font-medium",
												children: formatSize(item.bytes)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-muted-foreground",
												children: [itemShare, "%"]
											})]
										})]
									}, item.id);
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs p-2.5 rounded-lg bg-muted/30 border border-border/40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2 text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-primary" }), " Core MySQL Database"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-medium",
										children: formatSize(dbSize)
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-2 border-t border-border/40 text-[11px] text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-emerald-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), " Auto-vacuum active"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MySQL 8.0 Indexing" })]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: insightsRef,
				className: "w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: `card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${insightsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "pb-3 border-b border-border/30 flex flex-row items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "text-base font-bold flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, { className: "h-4 w-4 text-primary" }), "Recent Q&A Activity Log"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground mt-0.5",
							children: "Real-time log of user queries and AI file citations"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/chat",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								className: "h-8 text-xs gap-1.5 border-border/80 hover:bg-muted/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open AI Chat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "p-4",
						children: stats?.recentQueries && stats.recentQueries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5",
							children: stats.recentQueries.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/app/chat",
								search: item.conversationId ? { cId: item.conversationId } : void 0,
								className: "p-3.5 rounded-xl bg-muted/20 border border-border/40 hover:border-primary/50 hover:bg-muted/30 transition-all flex flex-col justify-between group cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground font-mono bg-background/80 px-2 py-0.5 rounded border border-border/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3 text-primary/70" }), formatRelativeTime(item.createdAt)]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5",
										children: ["Open Chat ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3 w-3" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors",
									title: item.q,
									children: item.q
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 pt-2.5 border-t border-border/30",
									children: item.citedFiles && item.citedFiles.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9px] uppercase font-bold text-muted-foreground/80 tracking-wider block mb-1",
										children: [
											"Cited Files (",
											item.citedFiles.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1",
										children: item.citedFiles.map((file, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate max-w-[120px]",
												title: file,
												children: file
											})]
										}, idx))
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-muted-foreground/60 italic",
										children: "No specific files cited"
									})
								})]
							}, i))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex h-48 flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl bg-muted/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "h-8 w-8 text-muted-foreground/70 mb-2" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-foreground",
									children: "No queries logged yet"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-muted-foreground mt-0.5 max-w-sm",
									children: "Ask questions in AI Chat to populate real-time activity and file citation logs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/app/chat",
									className: "mt-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										className: "h-8 text-xs gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, { className: "h-3.5 w-3.5" }), "Start First Conversation"]
									})
								})
							]
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { Dashboard as component };

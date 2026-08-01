import { i as __toESM } from "../_runtime.mjs";
import { t as apiFetch } from "./auth-BmoC5qFW.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-BpE9Czok.mjs";
import { K as GitBranch, N as MessageSquare, R as LoaderCircle, St as Activity, W as HardDrive, X as FileCode, et as Database, it as Clock, tt as Cpu, u as Terminal, w as RefreshCw } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-BM637P_-.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, o as Area, p as Legend, r as BarChart, s as CartesianGrid, t as AreaChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.analytics-BjzWSXPM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function formatBytes(bytes, decimals = 2) {
	if (bytes === 0) return "0 Bytes";
	const k = 1024;
	const dm = decimals < 0 ? 0 : decimals;
	const sizes = [
		"Bytes",
		"KB",
		"MB",
		"GB",
		"TB"
	];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}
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
		return "";
	}
}
function AnalyticsPage() {
	const [stats, setStats] = (0, import_react.useState)(null);
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const fetchData = async () => {
		try {
			setLoading(true);
			const statsData = await (await apiFetch("/stats")).json();
			if (statsData.success && statsData.stats) setStats(statsData.stats);
			const reposData = await (await apiFetch("/repositories")).json();
			if (reposData.success && reposData.repositories) setRepos(reposData.repositories);
		} catch (err) {
			console.error("Error fetching analytics data:", err);
			toast.error("Failed to load real-time analytics.");
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchData();
	}, []);
	const codebaseComparisonData = (0, import_react.useMemo)(() => {
		if (repos.length === 0) return [];
		return repos.map((r) => ({
			name: r.name,
			files: r.files || 0,
			nodes: r.nodes || 0
		})).sort((a, b) => b.files - a.files).slice(0, 5);
	}, [repos]);
	const pieChartData = (0, import_react.useMemo)(() => {
		if (!stats || !stats.languages || stats.languages.length === 0) return [{
			name: "No data",
			value: 100,
			color: "var(--muted-foreground)"
		}];
		return stats.languages;
	}, [stats]);
	const citationBarData = (0, import_react.useMemo)(() => {
		if (!stats || !stats.topCitations || stats.topCitations.length === 0) return [{
			name: "No data",
			count: 0
		}];
		return stats.topCitations;
	}, [stats]);
	const repositoryGrowthData = (0, import_react.useMemo)(() => {
		if (repos.length === 0) return [
			{
				month: "Jan",
				repos: 0
			},
			{
				month: "Feb",
				repos: 0
			},
			{
				month: "Mar",
				repos: 0
			},
			{
				month: "Apr",
				repos: 0
			},
			{
				month: "May",
				repos: 0
			},
			{
				month: "Jun",
				repos: 0
			}
		];
		const sortedRepos = [...repos].sort((a, b) => {
			return (a.lastIndexed ? new Date(a.lastIndexed).getTime() : 0) - (b.lastIndexed ? new Date(b.lastIndexed).getTime() : 0);
		});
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
		const monthCounts = {};
		sortedRepos.forEach((repo) => {
			const date = repo.lastIndexed ? new Date(repo.lastIndexed) : /* @__PURE__ */ new Date();
			const monthName = months[date.getMonth()];
			monthCounts[monthName] = (monthCounts[monthName] || 0) + 1;
		});
		let runningTotal = 0;
		return months.map((m) => {
			const count = monthCounts[m] || 0;
			runningTotal += count;
			return {
				month: m,
				repos: runningTotal
			};
		});
	}, [repos]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[80vh] flex-col items-center justify-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Gathering system-wide intelligence..."
		})]
	});
	const activeRepos = stats?.repositories || 0;
	const activeFiles = stats?.files || 0;
	const activeEmbeddings = stats?.embeddings || 0;
	const activeDbSize = stats?.dbSizeBytes ? formatBytes(stats.dbSizeBytes) : "0 Bytes";
	const activeConversations = stats?.conversations || 0;
	const activeMessages = stats?.messages || 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground/70 bg-clip-text text-transparent",
					children: "System Analytics"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Monitor codebase ingestion sizes, language compositions, and Q&A search queries."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: fetchData,
					variant: "outline",
					className: "h-9 gap-1.5 hover:bg-muted/40 border-border",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), " Refresh Data"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
				children: [
					{
						label: "Repositories",
						val: activeRepos,
						desc: "Total codebases",
						icon: GitBranch,
						color: "text-indigo-400"
					},
					{
						label: "Ingested Files",
						val: activeFiles.toLocaleString(),
						desc: "Total files indexed",
						icon: FileCode,
						color: "text-emerald-400"
					},
					{
						label: "AST Nodes",
						val: (stats?.nodes || 0).toLocaleString(),
						desc: "Extracted elements",
						icon: Cpu,
						color: "text-fuchsia-400"
					},
					{
						label: "Vector Embeddings",
						val: activeEmbeddings.toLocaleString(),
						desc: "Vector index chunks",
						icon: Database,
						color: "text-cyan-400"
					},
					{
						label: "DB Storage Size",
						val: activeDbSize,
						desc: "On-disk size",
						icon: HardDrive,
						color: "text-amber-400"
					},
					{
						label: "Active Chats",
						val: activeConversations,
						desc: "User conversations",
						icon: MessageSquare,
						color: "text-rose-400"
					}
				].map((metric) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "border border-border/60 bg-card/60 shadow-sm relative group hover:border-primary/20 transition-all overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-4 flex flex-col justify-between h-full min-h-[105px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground",
								children: metric.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(metric.icon, { className: `h-4 w-4 ${metric.color} opacity-80 group-hover:scale-110 transition-transform` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-black text-foreground tracking-tight",
								children: metric.val
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[9px] text-muted-foreground mt-0.5 font-medium",
								children: metric.desc
							})]
						})]
					})
				}, metric.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-2 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "pb-3 border-b border-border/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base font-bold",
							children: "Codebase Ingestion Sizes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground leading-tight mt-0.5",
							children: "File counts and parsed syntactic nodes across indexed codebases."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "h-80 pt-6",
						children: codebaseComparisonData.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex h-full flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-7 w-7 text-muted-foreground mb-1.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold text-foreground",
									children: "No repositories comparison data"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground max-w-xs mt-0.5",
									children: "Repositories must be successfully indexed before their sizes appear here."
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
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
										fontSize: 11,
										fontStyle: "italic"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "var(--muted-foreground)",
										fontSize: 10
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										contentStyle: {
											background: "var(--popover)",
											border: "1px solid var(--border)",
											borderRadius: 8,
											fontSize: 11
										},
										labelStyle: { fontWeight: "bold" }
									}),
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
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "pb-3 border-b border-border/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-base font-bold",
							children: "Language Composition"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground leading-tight mt-0.5",
							children: "Codebase composition based on file extensions."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "h-80 pt-4 flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-56 relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: pieChartData,
									dataKey: "value",
									nameKey: "name",
									innerRadius: 50,
									outerRadius: 80,
									paddingAngle: 3,
									children: pieChartData.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: e.color || "var(--chart-5)" }, i))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									contentStyle: {
										background: "var(--popover)",
										border: "1px solid var(--border)",
										borderRadius: 8,
										fontSize: 11
									},
									formatter: (value) => `${value}%`
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-0 flex flex-col items-center justify-center pointer-events-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground font-semibold",
									children: "Primary Mix"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg font-bold text-foreground",
									children: pieChartData[0]?.name || "None"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[10px] font-semibold text-muted-foreground pb-2",
							children: pieChartData.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block h-2 w-2 rounded-full",
										style: { backgroundColor: e.color || "var(--muted-foreground)" }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: e.name }),
									e.value !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-foreground/60",
										children: [
											"(",
											e.value,
											"%)"
										]
									})
								]
							}, i))
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "lg:col-span-1 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "pb-3 border-b border-border/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-base font-bold",
								children: "Index Growth Curve"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground leading-tight mt-0.5",
								children: "Cumulative number of repositories indexed over months."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "h-80 pt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
									data: repositoryGrowthData,
									margin: {
										left: -30,
										right: 10
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "a1",
											x1: "0",
											y1: "0",
											x2: "0",
											y2: "1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0%",
												stopColor: "var(--chart-1)",
												stopOpacity: .4
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "100%",
												stopColor: "var(--chart-1)",
												stopOpacity: 0
											})]
										}) }),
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
											fontSize: 10,
											allowDecimals: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
											background: "var(--popover)",
											border: "1px solid var(--border)",
											borderRadius: 8,
											fontSize: 11
										} }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
											dataKey: "repos",
											stroke: "var(--chart-1)",
											strokeWidth: 2.5,
											fill: "url(#a1)"
										})
									]
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "lg:col-span-1 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "pb-3 border-b border-border/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-base font-bold",
								children: "Q&A File Citations"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground leading-tight mt-0.5",
								children: "Codebase files most frequently referenced in assistant answers."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "h-80 pt-6",
							children: !stats || !stats.topCitations || stats.topCitations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-full flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-7 w-7 text-muted-foreground mb-1.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-bold text-foreground",
										children: "No citations recorded"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground max-w-xs mt-0.5",
										children: "Start conversations with code citations to build aggregated metrics."
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
									data: citationBarData,
									layout: "vertical",
									margin: {
										left: 10,
										right: 10
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											stroke: "oklch(1 0 0 / 0.04)",
											horizontal: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											type: "number",
											stroke: "var(--muted-foreground)",
											fontSize: 10,
											allowDecimals: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											dataKey: "name",
											type: "category",
											stroke: "var(--muted-foreground)",
											fontSize: 10,
											width: 90
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
											background: "var(--popover)",
											border: "1px solid var(--border)",
											borderRadius: 8,
											fontSize: 11
										} }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
											name: "Citations count",
											dataKey: "count",
											fill: "var(--chart-3)",
											radius: [
												0,
												4,
												4,
												0
											]
										})
									]
								})
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "lg:col-span-1 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
							className: "pb-3 border-b border-border/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
								className: "text-base font-bold",
								children: "Recent Q&A Activity"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground leading-tight mt-0.5",
								children: "Feed of the latest questions asked inside chats."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
							className: "flex-1 p-0 overflow-y-auto max-h-[300px] divide-y divide-border/40",
							children: !stats || !stats.recentQueries || stats.recentQueries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-56 flex-col items-center justify-center text-center p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "h-7 w-7 text-muted-foreground mb-1.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-bold text-foreground",
										children: "No queries recorded"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground mt-0.5",
										children: "Ask a question in Codex Q&A to view logs."
									})
								]
							}) : stats.recentQueries.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 flex items-start gap-3 hover:bg-muted/10 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2 rounded-lg bg-muted text-primary shrink-0 mt-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-3.5 w-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-foreground leading-snug line-clamp-2",
										title: item.q,
										children: item.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1.5 flex items-center gap-1 text-[9px] text-muted-foreground font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatRelativeTime(item.createdAt) })]
									})]
								})]
							}, i))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					{
						label: "Cache Hit Rate",
						val: "78%",
						icon: Activity,
						desc: "Embedding retrieval cache"
					},
					{
						label: "Q&A Latency",
						val: "1.2s",
						icon: Clock,
						desc: "Avg response processing time"
					},
					{
						label: "Message Exchange Logs",
						val: activeMessages,
						icon: Terminal,
						desc: "System interaction nodes"
					}
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "border border-border/60 bg-muted/20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] uppercase tracking-wider text-muted-foreground font-bold",
								children: s.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-2xl font-black text-foreground tracking-tight",
								children: s.val
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[9px] text-muted-foreground mt-0.5 leading-snug",
								children: s.desc
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "h-6 w-6 text-muted-foreground/30 shrink-0" })]
					})
				}, s.label))
			})
		]
	});
}
//#endregion
export { AnalyticsPage as component };

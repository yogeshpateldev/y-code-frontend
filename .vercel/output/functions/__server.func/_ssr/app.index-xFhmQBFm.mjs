import { i as __toESM } from "../_runtime.mjs";
import { a as getUser, t as apiFetch } from "./auth-k2dyb-e2.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-BpE9Czok.mjs";
import { A as MessagesSquare, B as HardDrive, H as GitBranch, _t as Activity, ht as ArrowUpRight, q as FileCodeCorner, s as TrendingUp } from "../_libs/lucide-react.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-Bmhn9hYF.mjs";
import { a as XAxis, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, o as Area, t as AreaChart, u as Cell } from "../_libs/recharts+[...].mjs";
import { t as Badge } from "./badge-DHlcf1ty.mjs";
import { t as RepoStatusBadge } from "./repo-status-DLJDUTVE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.index-xFhmQBFm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var activity = [
	{
		id: "a1",
		type: "index",
		repo: "next-commerce",
		time: "2m ago",
		detail: "Indexed 24 files in src/lib/checkout"
	},
	{
		id: "a2",
		type: "query",
		repo: "supabase",
		time: "12m ago",
		detail: "\"How does row level security work?\""
	},
	{
		id: "a3",
		type: "doc",
		repo: "shadcn-ui",
		time: "1h ago",
		detail: "Generated README.md from source"
	},
	{
		id: "a4",
		type: "upload",
		repo: "prisma",
		time: "3h ago",
		detail: "Repository added and queued"
	},
	{
		id: "a5",
		type: "query",
		repo: "linear-cli",
		time: "5h ago",
		detail: "\"Explain the auth flow\""
	}
];
var growthData = Array.from({ length: 12 }).map((_, i) => ({
	month: [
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
	][i],
	repos: Math.round(4 + i * 1.4 + Math.random() * 3),
	queries: Math.round(20 + i * 18 + Math.random() * 40)
}));
function Dashboard() {
	const [metrics, setMetrics] = (0, import_react.useState)([
		{
			label: "Total Repositories",
			value: "0",
			delta: "Active local",
			icon: GitBranch,
			tint: "from-primary/20 to-primary/5"
		},
		{
			label: "Indexed Files",
			value: "0",
			delta: "Source files",
			icon: FileCodeCorner,
			tint: "from-fuchsia-500/20 to-fuchsia-500/5"
		},
		{
			label: "AST Extracted Nodes",
			value: "0",
			delta: "Entities in DB",
			icon: MessagesSquare,
			tint: "from-cyan-500/20 to-cyan-500/5"
		},
		{
			label: "Graph Relationships",
			value: "0",
			delta: "Edges created",
			icon: HardDrive,
			tint: "from-emerald-500/20 to-emerald-500/5"
		}
	]);
	const [recentRepos, setRecentRepos] = (0, import_react.useState)([]);
	const [languages, setLanguages] = (0, import_react.useState)([]);
	const [dbSize, setDbSize] = (0, import_react.useState)(0);
	const formatSize = (bytes) => {
		if (bytes === 0) return "0 MB";
		const mb = bytes / (1024 * 1024);
		if (mb < 1024) return `${mb.toFixed(1)} MB`;
		return `${(mb / 1024).toFixed(1)} GB`;
	};
	const user = getUser();
	(0, import_react.useEffect)(() => {
		apiFetch("/stats").then((r) => r.json()).then((data) => {
			if (data.success && data.stats) {
				setMetrics([
					{
						label: "Total Repositories",
						value: (data.stats.repositories || 0).toString(),
						delta: "Active local",
						icon: GitBranch,
						tint: "from-primary/20 to-primary/5"
					},
					{
						label: "Indexed Files",
						value: data.stats.files.toLocaleString(),
						delta: "Source files",
						icon: FileCodeCorner,
						tint: "from-fuchsia-500/20 to-fuchsia-500/5"
					},
					{
						label: "AST Extracted Nodes",
						value: data.stats.nodes.toLocaleString(),
						delta: "Entities in DB",
						icon: MessagesSquare,
						tint: "from-cyan-500/20 to-cyan-500/5"
					},
					{
						label: "Graph Relationships",
						value: data.stats.edges.toLocaleString(),
						delta: "Edges created",
						icon: HardDrive,
						tint: "from-emerald-500/20 to-emerald-500/5"
					}
				]);
				setDbSize(data.stats.dbSizeBytes || 0);
				setLanguages(data.stats.languages || []);
			}
		}).catch((err) => console.error("Error fetching stats:", err));
		apiFetch("/repositories").then((r) => r.json()).then((data) => {
			if (data.success && data.repositories) setRecentRepos(data.repositories);
		}).catch((err) => console.error("Error fetching repos:", err));
	}, []);
	const storagePercentage = Math.min(100, dbSize / (10 * 1024 * 1024 * 1024) * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-3xl font-bold tracking-tight",
					children: ["Welcome back, ", user?.name || "User"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Here's what's happening across your repositories today."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/repositories",
						children: "Add repository"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: metrics.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: `relative overflow-hidden border-border bg-gradient-to-br ${m.tint} bg-card`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs uppercase tracking-wider text-muted-foreground",
									children: m.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 text-3xl font-semibold",
									children: m.value
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex items-center gap-1 text-xs text-success",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3 w-3" }),
										" ",
										m.delta
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 place-items-center rounded-lg border border-border bg-background/40",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, { className: "h-4 w-4" })
							})]
						})
					})
				}, m.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Activity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Queries and indexing over the past year"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							children: "Last 12 months"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: growthData,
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
										stopOpacity: .5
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
										stopOpacity: .4
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "var(--chart-4)",
										stopOpacity: 0
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "month",
									stroke: "var(--muted-foreground)",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									stroke: "var(--muted-foreground)",
									fontSize: 12
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
									background: "var(--popover)",
									border: "1px solid var(--border)",
									borderRadius: 8
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									dataKey: "queries",
									stroke: "var(--chart-1)",
									strokeWidth: 2,
									fill: "url(#g1)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									dataKey: "repos",
									stroke: "var(--chart-4)",
									strokeWidth: 2,
									fill: "url(#g2)"
								})
							]
						}) })
					}) })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Language mix" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-52",
					children: languages.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
						data: languages,
						dataKey: "value",
						nameKey: "name",
						innerRadius: 45,
						outerRadius: 75,
						paddingAngle: 3,
						children: languages.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: e.color }, i))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
						background: "var(--popover)",
						border: "1px solid var(--border)",
						borderRadius: 8
					} })] }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-full place-items-center text-xs text-muted-foreground",
						children: "No languages indexed yet"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 space-y-1.5",
					children: languages.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-2 w-2 rounded-full",
									style: { background: l.color }
								}),
								" ",
								l.name
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [l.value, "%"]
						})]
					}, l.name))
				})] })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Recent repositories" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/app/repositories",
								children: ["View all ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "ml-1 h-3 w-3" })]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "space-y-2",
						children: recentRepos.length > 0 ? recentRepos.slice(0, 5).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/repositories/$id",
							params: { id: r.id },
							className: "flex items-center gap-3 rounded-lg border border-transparent p-3 hover:border-border hover:bg-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-9 w-9 place-items-center rounded-lg bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "truncate text-sm font-medium",
										children: [
											r.owner,
											"/",
											r.name
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate text-xs text-muted-foreground",
										children: r.description
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RepoStatusBadge, { status: r.status }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-xs text-muted-foreground sm:inline",
									children: r.lastIndexed
								})
							]
						}, r.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 text-center text-sm text-muted-foreground border border-dashed border-border rounded-xl",
							children: "No repositories indexed yet. Click \"Add repository\" to begin."
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Storage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "h-4 w-4 text-muted-foreground" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-3xl font-semibold",
						children: [formatSize(dbSize), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1 text-sm font-normal text-muted-foreground",
							children: "/ 10 GB"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-2 overflow-hidden rounded-full bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500",
							style: { width: `${storagePercentage}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-2 text-xs",
						children: [{
							name: "Metadata & Embeddings Database",
							val: formatSize(dbSize),
							color: "var(--chart-1)"
						}].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-2 w-2 rounded-full",
										style: { background: s.color }
									}),
									" ",
									s.name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: s.val
							})]
						}, s.name))
					})
				] })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "flex flex-row items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Recent activity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-4 w-4 text-muted-foreground" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "divide-y divide-border",
				children: activity.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 py-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "capitalize",
							children: a.type
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-primary",
							children: a.repo
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate text-muted-foreground",
							children: a.detail
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: a.time
						})
					]
				}, a.id))
			})] })
		]
	});
}
//#endregion
export { Dashboard as component };

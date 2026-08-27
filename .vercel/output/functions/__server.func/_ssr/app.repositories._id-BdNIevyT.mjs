import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { t as Link } from "./link-DtBMhYOm.mjs";
import { n as apiFetch, u as toast } from "./auth-DwXkBOsj.mjs";
import { t as ChevronRight } from "./chevron-right-4IwWxCGB.mjs";
import { t as CodeXml } from "./code-xml-BW-Qabnq.mjs";
import { t as GitBranch } from "./git-branch-CNrHji1C.mjs";
import { t as MessagesSquare } from "./messages-square-B9RCWnvZ.mjs";
import { t as Network } from "./network-BwBW60MW.mjs";
import { t as ShieldAlert } from "./shield-alert-Dgap-8Tn.mjs";
import { t as TestTubeDiagonal } from "./test-tube-diagonal-p62P7U7V.mjs";
import { r as cn, t as Button } from "./button-Be6XNfWQ.mjs";
import { t as Database } from "./database-ButeV76L.mjs";
import { n as CardContent, t as Card } from "./card-iezxgvzl.mjs";
import { t as FileCodeCorner } from "./file-code-corner-D6IpSyKJ.mjs";
import { t as Badge } from "./badge-wDWfF8DF.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-C9eONpze.mjs";
import { t as ArrowUpRight } from "./arrow-up-right-BaK0Affd.mjs";
import { n as RepoStatusBadge, t as Clock } from "./repo-status-NbiWzvfp.mjs";
import { t as Route } from "./app.repositories._id-BWODXIrR.mjs";
import { n as Folder, t as File } from "./folder-mFtNoaTQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.repositories._id-BdNIevyT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RepoDetail() {
	const { repo } = Route.useLoaderData();
	const [rawFiles, setRawFiles] = (0, import_react.useState)([]);
	const [fileTreeData, setFileTreeData] = (0, import_react.useState)([]);
	const [loadingFiles, setLoadingFiles] = (0, import_react.useState)(true);
	const [activeFilePath, setActiveFilePath] = (0, import_react.useState)(null);
	const [activeFileContent, setActiveFileContent] = (0, import_react.useState)("");
	const [loadingContent, setLoadingContent] = (0, import_react.useState)(false);
	const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
	(0, import_react.useEffect)(() => {
		setLoadingFiles(true);
		apiFetch(`/repositories/${repo.id}/files`).then((res) => res.json()).then((data) => {
			if (data.success && data.files) {
				setRawFiles(data.files);
				const tree = buildFileTree(data.files, repo.path);
				setFileTreeData(tree);
			}
		}).catch((err) => console.error("Error fetching files:", err)).finally(() => setLoadingFiles(false));
	}, [repo.id, repo.path]);
	const detectedApiFiles = (0, import_react.useMemo)(() => {
		return rawFiles.filter((f) => {
			const p = (f.filePath || "").replace(/\\/g, "/").toLowerCase();
			const n = (f.name || "").toLowerCase();
			if (p.includes("/schema") || p.includes("/models/") || p.includes("/db/") || n.includes("schema")) return false;
			return p.includes("/routes/") || p.includes("/routes.") || p.includes("/route/") || p.includes("/api/") || p.includes("controller") || p.includes("server") || p.includes("router") || n.includes("route") || n.includes("controller");
		});
	}, [rawFiles]);
	const detectedDbFiles = (0, import_react.useMemo)(() => {
		return rawFiles.filter((f) => {
			const p = (f.filePath || "").replace(/\\/g, "/").toLowerCase();
			const n = (f.name || "").toLowerCase();
			return p.includes("schema") || p.includes("/db/") || p.includes("/models/") || p.includes("mysql") || p.includes("postgres") || p.includes("prisma") || p.includes(".sql") || n.includes("db") || n.includes("schema") || n.includes("model") || n.endsWith(".sql");
		});
	}, [rawFiles]);
	const handleFileClick = async (filePath) => {
		setActiveFilePath(filePath);
		setActiveTab("files");
		setLoadingContent(true);
		setActiveFileContent("");
		try {
			const data = await (await apiFetch(`/file?path=${encodeURIComponent(filePath)}`)).json();
			if (data.success) setActiveFileContent(data.content);
			else setActiveFileContent(`Error loading file: ${data.error || "Unknown error"}`);
		} catch (err) {
			setActiveFileContent(`Failed to connect to backend: ${err.message || String(err)}`);
		} finally {
			setLoadingContent(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-4 p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-start justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-3.5 w-3.5" }),
						" ",
						repo.owner,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground",
							children: repo.name
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-1 text-3xl font-bold tracking-tight",
					children: [
						repo.owner,
						"/",
						repo.name
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-2xl text-sm text-muted-foreground",
					children: repo.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RepoStatusBadge, { status: repo.status }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							variant: "outline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mr-1 inline-block h-2 w-2 rounded-full bg-primary" }), repo.language]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-3 w-3" }),
								" ",
								repo.files.toLocaleString(),
								" files"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
								" ",
								repo.lastIndexed
							]
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						className: "gap-1.5 bg-primary text-primary-foreground shadow-glow-sm cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/chat",
							search: { repoId: repo.id },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ask AI Chat" })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "gap-1.5 border-border hover:border-rose-500/40 text-xs cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/security",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Security" })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "gap-1.5 border-border hover:border-emerald-500/40 text-xs cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/testing",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestTubeDiagonal, { className: "h-3.5 w-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Testing" })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "gap-1.5 border-border hover:border-amber-500/40 text-xs cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/architecture",
							search: { repoId: repo.id },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-3.5 w-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Architecture" })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "gap-1.5 border-border hover:border-primary/40 text-xs cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/graph",
							search: { repoId: repo.id },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "h-3.5 w-3.5 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Graph" })]
						})
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[280px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "h-fit",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 px-2 text-[11px] uppercase tracking-wider text-muted-foreground",
						children: "Explorer"
					}), loadingFiles ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 p-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted animate-pulse rounded w-3/4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted animate-pulse rounded w-5/6" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted animate-pulse rounded w-2/3" })
						]
					}) : fileTreeData.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileTree, {
						nodes: fileTreeData,
						depth: 0,
						onFileClick: handleFileClick
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2 text-xs text-muted-foreground",
						children: "No files indexed for this repository."
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: activeTab,
					onValueChange: setActiveTab,
					className: "w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-b border-border px-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
								className: "h-auto bg-transparent",
								children: [
									"overview",
									"files",
									"api",
									"database"
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: t,
									className: "capitalize data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none",
									children: t
								}, t))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "overview",
							className: "p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-3",
								children: [
									{
										label: "Files Count",
										val: repo.files.toLocaleString()
									},
									{
										label: "AST Entities",
										val: repo.nodes.toLocaleString()
									},
									{
										label: "Graph Relationships",
										val: repo.edges.toLocaleString()
									}
								].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border bg-background/40 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: s.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-2xl font-semibold",
										children: s.val
									})]
								}, s.label))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-semibold",
									children: "Summary"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: [
										repo.name,
										" is a local ",
										repo.language,
										" project. Codex has parsed the repository files and built semantic vector embeddings for classes, functions, and key declarations."
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "files",
							className: "p-6",
							children: activeFilePath ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono",
										children: activeFilePath
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => {
											navigator.clipboard.writeText(activeFileContent);
											toast.success("Code copied to clipboard!");
										},
										children: "Copy Code"
									})]
								}), loadingContent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted animate-pulse rounded" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted animate-pulse rounded w-5/6" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 bg-muted animate-pulse rounded w-4/5" })
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "overflow-x-auto p-4 font-mono text-xs leading-relaxed border border-border bg-background/80 rounded-xl max-h-[60vh]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: activeFileContent })
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground text-center py-12",
								children: "Browse files using the explorer on the left. Click a file to preview its code here."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "api",
							className: "p-6",
							children: detectedApiFiles.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "text-sm font-bold flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "h-4 w-4 text-primary" }),
											" Detected API & Route Entrypoints (",
											detectedApiFiles.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-0.5",
										children: "Route controllers and API handlers mapped in this repository"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: "bg-primary/10 text-primary border-primary/20 text-xs",
										children: "AST Auto-Detected"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2 sm:grid-cols-2",
									children: detectedApiFiles.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => handleFileClick(f.filePath),
										className: "flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/20 hover:border-primary/40 hover:bg-muted/40 transition-all cursor-pointer group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-7 w-7 rounded-lg bg-primary/10 text-primary grid place-items-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-3.5 w-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold text-foreground truncate font-mono",
													children: f.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-muted-foreground truncate font-mono",
													children: f.filePath
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											className: "h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity",
											children: ["View ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "ml-1 h-3 w-3" })]
										})]
									}, f.id))
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-8 space-y-2 border border-dashed border-border/70 rounded-xl bg-muted/10 p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "h-8 w-8 text-muted-foreground/60 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-semibold text-foreground",
										children: "No REST API routes explicitly mapped for this codebase"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground max-w-md mx-auto",
										children: "Scan through function definitions or component files in the Explorer tab to inspect custom route handlers and internal entrypoints."
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "database",
							className: "p-6",
							children: detectedDbFiles.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "text-sm font-bold flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-4 w-4 text-fuchsia-400" }),
											" Database & Schema Files (",
											detectedDbFiles.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-0.5",
										children: "Database schemas, ORM configs, and migrations mapped in this repository"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20 text-xs",
										children: "Schema Auto-Detected"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2 sm:grid-cols-2",
									children: detectedDbFiles.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => handleFileClick(f.filePath),
										className: "flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/20 hover:border-fuchsia-500/40 hover:bg-muted/40 transition-all cursor-pointer group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-7 w-7 rounded-lg bg-fuchsia-500/10 text-fuchsia-400 grid place-items-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-3.5 w-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold text-foreground truncate font-mono",
													children: f.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-muted-foreground truncate font-mono",
													children: f.filePath
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "ghost",
											className: "h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity",
											children: ["View ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "ml-1 h-3 w-3" })]
										})]
									}, f.id))
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-8 space-y-2 border border-dashed border-border/70 rounded-xl bg-muted/10 p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-8 w-8 text-muted-foreground/60 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-semibold text-foreground",
										children: "No schema files identified"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground max-w-md mx-auto",
										children: "Scan libraries or ORM configuration files in the Explorer tab to inspect database definitions."
									})
								]
							})
						})
					]
				})
			}) })]
		})]
	});
}
function buildFileTree(files, repoPath) {
	const root = [];
	const normalizedRepoPath = repoPath.replace(/\\/g, "/");
	const repoName = normalizedRepoPath.split("/").pop() || "";
	files.forEach((f) => {
		const normalizedFilePath = f.filePath.replace(/\\/g, "/");
		let relativePath = normalizedFilePath;
		if (normalizedFilePath.startsWith(normalizedRepoPath)) relativePath = normalizedFilePath.substring(normalizedRepoPath.length).replace(/^[/\\]/, "");
		else {
			const boundary = "/" + repoName + "/";
			const idx = normalizedFilePath.indexOf(boundary);
			if (idx !== -1) relativePath = normalizedFilePath.substring(idx + boundary.length);
		}
		const parts = relativePath.split("/");
		let currentLevel = root;
		parts.forEach((part, index) => {
			const isLast = index === parts.length - 1;
			let existing = currentLevel.find((item) => item.name === part);
			if (!existing) {
				existing = {
					name: part,
					type: isLast ? "file" : "folder",
					...isLast && {
						id: f.id,
						filePath: f.filePath
					},
					...!isLast && { children: [] }
				};
				currentLevel.push(existing);
			}
			if (!isLast && existing.children) currentLevel = existing.children;
		});
	});
	const sortTree = (nodes) => {
		nodes.sort((a, b) => {
			if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
			return a.name.localeCompare(b.name);
		});
		nodes.forEach((n) => {
			if (n.children) sortTree(n.children);
		});
	};
	sortTree(root);
	return root;
}
function FileTree({ nodes, depth, onFileClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: cn(depth === 0 ? "space-y-0.5" : "ml-3 border-l border-border pl-2"),
		children: nodes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeItem, {
			node: n,
			depth,
			onFileClick
		}, n.name))
	});
}
function TreeItem({ node, depth, onFileClick }) {
	const [open, setOpen] = (0, import_react.useState)(depth < 1);
	if (node.type === "folder") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick: () => setOpen((o) => !o),
		className: "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-xs hover:bg-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: cn("h-3 w-3 text-muted-foreground transition-transform", open && "rotate-90") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "h-3.5 w-3.5 text-primary" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: node.name })
		]
	}), open && node.children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileTree, {
		nodes: node.children,
		depth: depth + 1,
		onFileClick
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick: () => node.filePath && onFileClick(node.filePath),
		className: "flex w-full items-center gap-1.5 rounded-md px-2 py-1 pl-5 text-left text-xs text-muted-foreground hover:bg-muted hover:text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono",
			children: node.name
		})]
	}) });
}
//#endregion
export { RepoDetail as component };

import { i as __toESM } from "../_runtime.mjs";
import { t as apiFetch } from "./auth-k2dyb-e2.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as cn, t as Button } from "./button-BpE9Czok.mjs";
import { H as GitBranch, U as Folder, W as File, et as Clock, q as FileCodeCorner, st as ChevronRight } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as CardContent, t as Card } from "./card-Bmhn9hYF.mjs";
import { t as Badge } from "./badge-DHlcf1ty.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-DO3DZj4v.mjs";
import { t as RepoStatusBadge } from "./repo-status-DLJDUTVE.mjs";
import { t as Route } from "./app.repositories._id-BHJH51St.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.repositories._id-CswTsnjI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RepoDetail() {
	const { repo } = Route.useLoaderData();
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
				const tree = buildFileTree(data.files, repo.path);
				setFileTreeData(tree);
			}
		}).catch((err) => console.error("Error fetching files:", err)).finally(() => setLoadingFiles(false));
	}, [repo.id, repo.path]);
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
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-start justify-between gap-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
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
			] })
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2 font-mono text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm text-muted-foreground mb-4",
									children: "No REST API routes explicitly mapped for this local codebase. Scan through functions or components to find entrypoints."
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "database",
							className: "p-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground mb-4",
								children: "No schema files identified. Scan libraries or ORM config files in files tab to inspect."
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

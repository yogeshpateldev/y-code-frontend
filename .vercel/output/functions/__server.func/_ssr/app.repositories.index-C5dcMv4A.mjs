import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { t as Link } from "./link-DtBMhYOm.mjs";
import { a as getToken, i as getApiUrl, n as apiFetch, u as toast } from "./auth-DwXkBOsj.mjs";
import { t as createLucideIcon } from "./createLucideIcon-ujavOd5c.mjs";
import { t as GitBranch } from "./git-branch-CNrHji1C.mjs";
import { t as Search } from "./search-CTEEqtmJ.mjs";
import { r as cn, t as Button } from "./button-Be6XNfWQ.mjs";
import { c as DialogFooter, f as DialogTitle, i as DialogContent, l as DialogHeader, m as DialogTrigger, o as DialogDescription, t as Dialog } from "./dialog-D-Ndi1-6.mjs";
import { t as Input } from "./input-Dl1JBjEP.mjs";
import { t as RefreshCw } from "./refresh-cw-DtQs77qW.mjs";
import { t as Trash2 } from "./trash-2-DQTnNPq3.mjs";
import { n as CardContent, t as Card } from "./card-iezxgvzl.mjs";
import { t as FileCodeCorner } from "./file-code-corner-D6IpSyKJ.mjs";
import { t as Lock } from "./lock-BSaW66-w.mjs";
import { t as Badge } from "./badge-wDWfF8DF.mjs";
import { t as Plus } from "./plus-BaxKE91T.mjs";
import { n as RepoStatusBadge } from "./repo-status-NbiWzvfp.mjs";
import { t as Github } from "./github-Btw-exIW.mjs";
import { t as Label } from "./label-BfyWcdUb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.repositories.index-C5dcMv4A.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Star = createLucideIcon("star", [["path", {
	d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
	key: "r04s7s"
}]]);
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RepositoriesPage() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [q, setQ] = (0, import_react.useState)("");
	const fetchRepos = async () => {
		try {
			const data = await (await apiFetch("/repositories")).json();
			if (data.success && data.repositories) setRepos(data.repositories);
		} catch (err) {
			console.error("Error fetching repositories:", err);
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		fetchRepos();
		if (new URLSearchParams(window.location.search).get("open_github") === "true") {
			setOpen(true);
			window.history.replaceState({}, document.title, window.location.pathname);
		}
	}, []);
	const handleReindex = async (repo) => {
		const toastId = toast.loading(`Reindexing repository at "${repo.path}"...`);
		try {
			const response = await apiFetch("/index", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ path: repo.path })
			});
			const data = await response.json();
			if (response.ok && data.success) {
				toast.success(`Repository "${repo.name}" reindexed successfully!`, { id: toastId });
				fetchRepos();
			} else throw new Error(data.error || "Failed to reindex.");
		} catch (err) {
			toast.error(`Reindexing failed: ${err.message || String(err)}`, { id: toastId });
		}
	};
	const handleDelete = async (id, name) => {
		if (!confirm(`Are you sure you want to delete indexed data for "${name}"?`)) return;
		const toastId = toast.loading(`Deleting repository "${name}"...`);
		try {
			const response = await apiFetch(`/repositories/${id}`, { method: "DELETE" });
			const data = await response.json();
			if (response.ok && data.success) {
				toast.success(`Repository "${name}" deleted successfully!`, { id: toastId });
				fetchRepos();
			} else throw new Error(data.error || "Failed to delete.");
		} catch (err) {
			toast.error(`Deletion failed: ${err.message || String(err)}`, { id: toastId });
		}
	};
	const filtered = repos.filter((r) => (r.name + r.owner).toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-bold tracking-tight",
					children: "Repositories"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Index a codebase directory to chat with it."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Filter",
							className: "pl-9 w-64"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddRepoDialog, {
						open,
						setOpen,
						onCompleted: fetchRepos
					})]
				})]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: [
					1,
					2,
					3
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { className: "animate-pulse h-[180px] bg-card border-border" }, i))
			}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center justify-center p-12 border border-dashed border-border rounded-2xl bg-card/20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-10 w-10 text-muted-foreground mb-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-medium",
						children: "No repositories found"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-1 max-w-xs text-center",
						children: q ? "No repositories match your filter query." : "You haven't indexed any codebase directories yet."
					}),
					!q && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => setOpen(true),
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 h-4 w-4" }), " Index a Directory"]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "group relative overflow-hidden transition-all hover:border-primary/40 hover:shadow-glow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-fuchsia-500/10 text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: r.owner
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold",
										children: r.name
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RepoStatusBadge, { status: r.status })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 line-clamp-2 text-sm text-muted-foreground",
								children: r.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									className: "font-normal",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mr-1 inline-block h-2 w-2 rounded-full bg-primary" }),
										" ",
										r.language
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-3 w-3" }),
										" ",
										r.files.toLocaleString(),
										" files"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center justify-between border-t border-border pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted-foreground",
									children: ["Indexed ", r.lastIndexed]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1 opacity-70 transition-opacity group-hover:opacity-100",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											onClick: () => handleReindex(r),
											title: "Reindex repository",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											onClick: () => handleDelete(r.id, r.name),
											title: "Delete index",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "ghost",
											size: "icon",
											title: "View details",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/app/repositories/$id",
												params: { id: r.id },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" })
											})
										})
									]
								})]
							})
						]
					})
				}, r.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setOpen(true),
				className: "fixed bottom-6 right-6 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground shadow-glow transition-transform hover:scale-105 lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-5 w-5" })
			})
		]
	});
}
function AddRepoDialog({ open, setOpen, onCompleted }) {
	const [path, setPath] = (0, import_react.useState)("src");
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [logs, setLogs] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("github");
	const [gitHubRepos, setGitHubRepos] = (0, import_react.useState)([]);
	const [githubLoading, setGithubLoading] = (0, import_react.useState)(false);
	const [githubError, setGithubError] = (0, import_react.useState)(null);
	const [githubSearch, setGithubSearch] = (0, import_react.useState)("");
	const fetchGithubRepos = async () => {
		setGithubLoading(true);
		setGithubError(null);
		try {
			const res = await apiFetch("/auth/github/repos");
			const data = await res.json();
			if (res.ok && data.success) setGitHubRepos(data.repositories || []);
			else setGithubError(data.error || "Failed to fetch GitHub repositories.");
		} catch (err) {
			setGithubError(err.message || "Failed to connect to server.");
		} finally {
			setGithubLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (open && activeTab === "github") fetchGithubRepos();
	}, [open, activeTab]);
	const startIndexing = async (targetPath) => {
		if (!targetPath.trim()) return;
		setStatus("loading");
		setLogs([`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] Submitting indexing request...`]);
		setError(null);
		let repoId = "";
		try {
			const resolveRes = await apiFetch(`/repositories/resolve-id?path=${encodeURIComponent(targetPath.trim())}`);
			const resolveData = await resolveRes.json();
			if (!resolveRes.ok || !resolveData.success || !resolveData.repoId) throw new Error(resolveData.error || "Failed to resolve repository ID.");
			repoId = resolveData.repoId;
		} catch (err) {
			setStatus("error");
			setError(err.message || "Failed to resolve repository ID.");
			toast.error(err.message || "Failed to resolve repository ID.");
			return;
		}
		let isFinished = false;
		const pollInterval = setInterval(async () => {
			if (isFinished) return;
			try {
				const res = await apiFetch(`/repositories/${repoId}`);
				if (res.ok) {
					const data = await res.json();
					if (data.success && data.repository) {
						const repo = data.repository;
						if (repo.logs) setLogs(repo.logs.split("\n"));
						if (repo.status === "indexed") {
							clearInterval(pollInterval);
							setStatus("success");
							onCompleted();
						} else if (repo.status === "failed") {
							clearInterval(pollInterval);
							setStatus("error");
							setError("Indexing failed on the backend server.");
						}
					}
				}
			} catch (err) {}
		}, 1e3);
		try {
			const response = await apiFetch("/index", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ path: targetPath })
			});
			const data = await response.json();
			isFinished = true;
			clearInterval(pollInterval);
			try {
				const finalRes = await apiFetch(`/repositories/${repoId}`);
				if (finalRes.ok) {
					const finalData = await finalRes.json();
					if (finalData.success && finalData.repository && finalData.repository.logs) setLogs(finalData.repository.logs.split("\n"));
				}
			} catch (e) {}
			if (response.ok && data.success) {
				setStatus("success");
				toast.success(`Repository at "${targetPath}" indexed successfully!`);
				onCompleted();
			} else {
				setStatus("error");
				setError(data.error || "Failed to index codebase.");
				toast.error(data.error || "Failed to index codebase.");
			}
		} catch (err) {
			isFinished = true;
			clearInterval(pollInterval);
			setStatus("error");
			setError(err.message || String(err));
			toast.error(`Indexing request failed: ${err.message || String(err)}`);
		}
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		startIndexing(path);
	};
	const handleClose = () => {
		setOpen(false);
		setTimeout(() => {
			setStatus("idle");
			setLogs([]);
			setError(null);
			setGithubSearch("");
		}, 300);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (v) => {
			if (status !== "loading") setOpen(v);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 h-4 w-4" }), " Add Repository"] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-xl bg-card border-border max-h-[85vh] flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Index a new repository" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Codex will scan the local directory path, generate tree-sitter AST nodes, build graph relations, and compute Gemini embeddings." })] }), status === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 py-2 flex-1 flex flex-col min-h-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex border-b border-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("flex-1 pb-2.5 text-sm font-semibold border-b-2 text-center transition-colors", activeTab === "github" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"),
							onClick: () => setActiveTab("github"),
							children: "GitHub Account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("flex-1 pb-2.5 text-sm font-semibold border-b-2 text-center transition-colors", activeTab === "manual" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"),
							onClick: () => setActiveTab("manual"),
							children: "Local / Custom Git URL"
						})]
					}),
					activeTab === "github" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 flex flex-col min-h-0 space-y-3",
						children: [
							githubLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 flex items-center justify-center py-12",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-6 w-6 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 text-sm text-muted-foreground",
									children: "Loading repositories..."
								})]
							}),
							githubError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 flex flex-col items-center justify-center text-center py-8 px-4 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-full bg-destructive/10 p-3 text-destructive",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "h-6 w-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5 max-w-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-semibold",
											children: "GitHub Integration Needed"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground leading-normal",
											children: githubError
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										onClick: () => {
											window.location.href = getApiUrl(`/auth/github?action=link_repo&token=${getToken() || ""}`);
										},
										className: "shadow-glow",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "mr-2 h-4 w-4" }), " Connect GitHub Account"]
									})
								]
							}),
							!githubLoading && !githubError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: githubSearch,
									onChange: (e) => setGithubSearch(e.target.value),
									placeholder: "Search your GitHub repositories...",
									className: "pl-9"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 min-h-[220px] max-h-[350px] overflow-y-auto border border-border rounded-lg bg-background divide-y divide-border pr-1",
								children: gitHubRepos.filter((r) => r.name.toLowerCase().includes(githubSearch.toLowerCase())).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center py-12 text-sm text-muted-foreground",
									children: "No repositories found."
								}) : gitHubRepos.filter((r) => r.name.toLowerCase().includes(githubSearch.toLowerCase())).map((repo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between p-3.5 hover:bg-muted/40 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 min-w-0 flex-1 mr-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-sm truncate",
														children: repo.name
													}),
													repo.private && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
														variant: "secondary",
														className: "gap-1 text-[10px] px-1.5 py-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }), " Private"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-muted-foreground font-mono",
														children: repo.language
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground line-clamp-1 break-words leading-normal",
												children: repo.description || "No description provided."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-[10px] text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3 fill-amber-400 text-amber-400" }),
														" ",
														repo.stars
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground font-mono text-[9px] break-all",
													children: repo.fullName
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										onClick: () => {
											setPath(repo.htmlUrl);
											startIndexing(repo.htmlUrl);
										},
										children: "Import"
									})]
								}, repo.id))
							})] })
						]
					}),
					activeTab === "manual" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-4",
						onSubmit: handleSubmit,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "path",
								children: "Local Directory Path or Git URL"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "path",
								placeholder: "e.g. src or https://github.com/owner/repo.git",
								value: path,
								onChange: (e) => setPath(e.target.value),
								required: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							onClick: () => setOpen(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							children: "Start indexing"
						})] })]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 py-2 flex-1 flex flex-col min-h-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [
								status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 animate-spin text-primary" }),
								status === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-success" }),
								status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-destructive" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "capitalize",
									children: [status, "..."]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-muted-foreground break-all",
							children: path
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-destructive bg-destructive/10 border border-destructive/20 p-3 rounded-lg font-mono",
						children: ["Error: ", error]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 min-h-[220px] rounded-lg border border-border bg-background p-3 overflow-y-auto font-mono text-[11px] leading-relaxed text-muted-foreground flex flex-col-reverse",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col",
							children: logs.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cn("whitespace-pre-wrap py-0.5", l.includes("SUCCESS") && "text-success", l.includes("ERROR") && "text-destructive"),
								children: l
							}, i))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: handleClose,
						disabled: status === "loading",
						className: "w-full sm:w-auto",
						children: "Close"
					}) })
				]
			})]
		})]
	});
}
//#endregion
export { RepositoriesPage as component };

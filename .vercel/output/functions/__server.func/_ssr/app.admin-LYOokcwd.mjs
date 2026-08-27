import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { t as useNavigate } from "./useNavigate-nkblW_AY.mjs";
import { n as apiFetch, o as getUser, u as toast } from "./auth-DwXkBOsj.mjs";
import { t as createLucideIcon } from "./createLucideIcon-ujavOd5c.mjs";
import { t as FileCode } from "./file-code-BGVQOvG5.mjs";
import { t as GitBranch } from "./git-branch-CNrHji1C.mjs";
import { t as LoaderCircle } from "./loader-circle-DFt3Uw1l.mjs";
import { t as Search } from "./search-CTEEqtmJ.mjs";
import { t as ShieldAlert } from "./shield-alert-Dgap-8Tn.mjs";
import { t as Shield } from "./shield-BYFghHxI.mjs";
import { r as cn, t as Button } from "./button-Be6XNfWQ.mjs";
import { t as Input } from "./input-Dl1JBjEP.mjs";
import { t as ArrowRight } from "./arrow-right-U6vYpKy5.mjs";
import { a as SelectItem, i as SelectContent, o as SelectTrigger, r as Select, s as SelectValue } from "./select-BnMVJ1Xz.mjs";
import { n as Server, t as CircleAlert } from "./server-ByAISWDz.mjs";
import { t as CircleCheck } from "./circle-check-D15-L7Uu.mjs";
import { t as Database } from "./database-ButeV76L.mjs";
import { t as HardDrive } from "./hard-drive-CDJaEHmn.mjs";
import { t as RefreshCw } from "./refresh-cw-DtQs77qW.mjs";
import { t as Trash2 } from "./trash-2-DQTnNPq3.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-iezxgvzl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.admin-LYOokcwd.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Activity = createLucideIcon("activity", [["path", {
	d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
	key: "169zse"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquare = createLucideIcon("message-square", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Users = createLucideIcon("users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["path", {
		d: "M16 3.128a4 4 0 0 1 0 7.744",
		key: "16gr8j"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminPage() {
	const navigate = useNavigate();
	const currentUser = getUser();
	const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
	const [stats, setStats] = (0, import_react.useState)(null);
	const [users, setUsers] = (0, import_react.useState)([]);
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [loadingStats, setLoadingStats] = (0, import_react.useState)(true);
	const [loadingUsers, setLoadingUsers] = (0, import_react.useState)(false);
	const [loadingRepos, setLoadingRepos] = (0, import_react.useState)(false);
	const [userQuery, setUserQuery] = (0, import_react.useState)("");
	const [repoQuery, setRepoQuery] = (0, import_react.useState)("");
	const [dbHealth, setDbHealth] = (0, import_react.useState)("unchecked");
	const [systemLogs, setSystemLogs] = (0, import_react.useState)(["System initialized.", `Admin session authenticated for ${currentUser?.email}.`]);
	(0, import_react.useEffect)(() => {
		if (!currentUser || currentUser.role !== "admin") {
			toast.error("Access denied: Administrator privileges required.");
			navigate({ to: "/app" });
		}
	}, [currentUser?.role, navigate]);
	const fetchStats = async () => {
		try {
			setLoadingStats(true);
			const res = await apiFetch("/admin/stats");
			const data = await res.json();
			if (res.ok && data.success) {
				setStats(data.stats);
				addLog("📊 Successfully fetched global system statistics.");
			} else {
				toast.error(data.error || "Failed to load system stats.");
				addLog(`❌ Failed to fetch global stats: ${data.error || "Unknown error"}`);
			}
		} catch (err) {
			console.error(err);
			toast.error("Network error loading admin stats.");
			addLog(`❌ Network error fetching global stats: ${err.message || err}`);
		} finally {
			setLoadingStats(false);
		}
	};
	const fetchUsers = async () => {
		try {
			setLoadingUsers(true);
			const res = await apiFetch("/admin/users");
			const data = await res.json();
			if (res.ok && data.success) {
				setUsers(data.users || []);
				addLog(`👥 Successfully fetched user directory (${data.users?.length || 0} users found).`);
			} else {
				toast.error(data.error || "Failed to load users list.");
				addLog(`❌ Failed to fetch user directory: ${data.error || "Unknown error"}`);
			}
		} catch (err) {
			console.error(err);
			toast.error("Network error loading users list.");
			addLog(`❌ Network error fetching users directory: ${err.message || err}`);
		} finally {
			setLoadingUsers(false);
		}
	};
	const fetchRepos = async () => {
		try {
			setLoadingRepos(true);
			const res = await apiFetch("/admin/repositories");
			const data = await res.json();
			if (res.ok && data.success) {
				setRepos(data.repositories || []);
				addLog(`📦 Successfully fetched global repository index (${data.repositories?.length || 0} codebases found).`);
			} else {
				toast.error(data.error || "Failed to load repositories.");
				addLog(`❌ Failed to fetch repositories index: ${data.error || "Unknown error"}`);
			}
		} catch (err) {
			console.error(err);
			toast.error("Network error loading repositories list.");
			addLog(`❌ Network error fetching repositories: ${err.message || err}`);
		} finally {
			setLoadingRepos(false);
		}
	};
	(0, import_react.useEffect)(() => {
		addLog(`🔄 Switched to tab: "${activeTab}"`);
		if (activeTab === "overview") fetchStats();
		if (activeTab === "users") fetchUsers();
		if (activeTab === "repositories") fetchRepos();
	}, [activeTab]);
	(0, import_react.useEffect)(() => {
		if (userQuery.trim()) {
			const delay = setTimeout(() => {
				addLog(`🔍 Filtered user directory by search query: "${userQuery}"`);
			}, 800);
			return () => clearTimeout(delay);
		}
	}, [userQuery]);
	(0, import_react.useEffect)(() => {
		if (repoQuery.trim()) {
			const delay = setTimeout(() => {
				addLog(`🔍 Filtered repositories catalog by search query: "${repoQuery}"`);
			}, 800);
			return () => clearTimeout(delay);
		}
	}, [repoQuery]);
	const handleUpdateRole = async (userId, newRole) => {
		if (userId === currentUser?.id) {
			toast.error("You cannot demote yourself from the admin role.");
			return;
		}
		const toastId = toast.loading("Updating user privilege...");
		try {
			const res = await apiFetch(`/admin/users/${userId}/role`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ role: newRole })
			});
			const data = await res.json();
			if (res.ok && data.success) {
				toast.success(data.message || "User role updated successfully.", { id: toastId });
				setUsers((prev) => prev.map((u) => u.id === userId ? {
					...u,
					role: newRole
				} : u));
				addLog(`Updated User Role (ID: ${userId}) to ${newRole}.`);
			} else toast.error(data.error || "Failed to update role.", { id: toastId });
		} catch (err) {
			toast.error("Network error updating role.", { id: toastId });
		}
	};
	const handleDeleteUser = async (userId, name) => {
		if (userId === currentUser?.id) {
			toast.error("Security policy prevents you from deleting your own account.");
			return;
		}
		if (!confirm(`Are you absolutely sure you want to delete user "${name}"?\nThis will wipe all their repositories, chats, and parsed data permanently!`)) return;
		const toastId = toast.loading(`Deleting user ${name}...`);
		try {
			const res = await apiFetch(`/admin/users/${userId}`, { method: "DELETE" });
			const data = await res.json();
			if (res.ok && data.success) {
				toast.success("User and all files deleted successfully.", { id: toastId });
				setUsers((prev) => prev.filter((u) => u.id !== userId));
				addLog(`Deleted User "${name}" (ID: ${userId}) from the system.`);
				fetchStats();
			} else toast.error(data.error || "Failed to delete user.", { id: toastId });
		} catch (err) {
			toast.error("Network error deleting user.", { id: toastId });
		}
	};
	const handleDeleteRepo = async (repoId, repoName) => {
		if (!confirm(`Wipe codebase index for "${repoName}"?\nAll nodes, vector embeddings, and relations will be deleted.`)) return;
		const toastId = toast.loading(`Wiping index for repository ${repoName}...`);
		try {
			const res = await apiFetch(`/admin/repositories/${repoId}`, { method: "DELETE" });
			const data = await res.json();
			if (res.ok && data.success) {
				toast.success(data.message || "Repository deleted.", { id: toastId });
				setRepos((prev) => prev.filter((r) => r.id !== repoId));
				addLog(`Wiped Index for Repository "${repoName}" (ID: ${repoId}).`);
				fetchStats();
			} else toast.error(data.error || "Failed to delete repository.", { id: toastId });
		} catch (err) {
			toast.error("Network error deleting repository.", { id: toastId });
		}
	};
	const checkDbHealth = async () => {
		setDbHealth("checking");
		addLog("Initiating DB connection and health checks...");
		try {
			if ((await apiFetch("/admin/stats")).ok) {
				setDbHealth("healthy");
				addLog("Database health check: SUCCESS. Connection pool active.");
			} else {
				setDbHealth("error");
				addLog("Database health check: FAILED. Response code invalid.");
			}
		} catch (e) {
			setDbHealth("error");
			addLog("Database health check: CRITICAL. Connection refused.");
		}
	};
	const addLog = (msg) => {
		const time = (/* @__PURE__ */ new Date()).toLocaleTimeString();
		setSystemLogs((prev) => [`[${time}] ${msg}`, ...prev].slice(0, 100));
	};
	const formatBytes = (bytes) => {
		if (bytes === 0) return "0 Bytes";
		const k = 1024;
		const sizes = [
			"Bytes",
			"KB",
			"MB",
			"GB"
		];
		const i = Math.floor(Math.log(bytes) / Math.log(k));
		return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
	};
	const filteredUsers = users.filter((u) => u.name.toLowerCase().includes(userQuery.toLowerCase()) || u.email.toLowerCase().includes(userQuery.toLowerCase()) || u.id.toLowerCase().includes(userQuery.toLowerCase()));
	const filteredRepos = repos.filter((r) => r.name.toLowerCase().includes(repoQuery.toLowerCase()) || r.owner.toLowerCase().includes(repoQuery.toLowerCase()) || r.ownerEmail && r.ownerEmail.toLowerCase().includes(repoQuery.toLowerCase()));
	if (currentUser?.role !== "admin") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container mx-auto p-4 space-y-6 max-w-7xl animate-fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-3 w-3 animate-pulse" }), " Security Center"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent",
						children: "Admin Management"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm mt-1",
						children: "Global metrics, indexing engines, and database administration tools."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2 self-start md:self-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => {
							if (activeTab === "overview") fetchStats();
							if (activeTab === "users") fetchUsers();
							if (activeTab === "repositories") fetchRepos();
							toast.success("Refreshed state data.");
						},
						className: "cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 mr-2" }), " Refresh Data"]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex border-b border-border/40 gap-1 overflow-x-auto p-1 bg-card/40 rounded-lg max-w-md",
				children: [
					"overview",
					"users",
					"repositories",
					"system"
				].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setActiveTab(tab),
					className: cn("px-4 py-2 text-xs font-semibold rounded-md transition-all duration-300 capitalize cursor-pointer", activeTab === tab ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"),
					children: tab
				}, tab))
			}),
			activeTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6",
				children: loadingStats ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center justify-center py-20 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Retrieving platform indices..."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
									className: "pb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase tracking-wider font-semibold",
										children: "Total Users"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-3xl font-extrabold",
										children: stats?.users
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground mt-1",
										children: "Registered accounts"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 bg-indigo-500/10 rounded-xl text-indigo-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-6 w-6" })
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-pink-500/10 to-transparent rounded-bl-full pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
									className: "pb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase tracking-wider font-semibold",
										children: "Repositories"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-3xl font-extrabold",
										children: stats?.repositories
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-muted-foreground mt-1",
										children: ["Active indexed codebases ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-rose-400 font-semibold",
											children: [
												"(",
												stats?.deletedRepositories || 0,
												" deleted)"
											]
										})]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 bg-pink-500/10 rounded-xl text-pink-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-6 w-6" })
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-violet-500/10 to-transparent rounded-bl-full pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
									className: "pb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase tracking-wider font-semibold",
										children: "Graph Entities"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xl font-extrabold truncate max-w-[150px]",
										children: [(stats?.nodes ?? 0).toLocaleString(), " Nodes"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-muted-foreground mt-0.5",
										children: [(stats?.edges ?? 0).toLocaleString(), " relations parsed"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 bg-violet-500/10 rounded-xl text-violet-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-6 w-6" })
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
									className: "pb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs uppercase tracking-wider font-semibold",
										children: "Database Sizing"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-3xl font-extrabold",
										children: formatBytes(stats?.dbSizeBytes || 0)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground mt-1",
										children: "MySQL tables storage"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-3 bg-emerald-500/10 rounded-xl text-emerald-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "h-6 w-6" })
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "md:col-span-2 border-border/60 bg-card/35 backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-lg font-bold",
							children: "Platform Activity Summary"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "System usage records and indices health state." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 p-3 bg-muted/40 rounded-xl",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: "Conversations"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-bold",
											children: stats?.conversations
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 p-3 bg-muted/40 rounded-xl",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-5 w-5 text-fuchsia-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: "Total Messages"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-bold",
											children: stats?.messages
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 p-3 bg-muted/40 rounded-xl",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-5 w-5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: "Embeddings Count"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-lg font-bold",
											children: stats?.embeddings
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 p-3 bg-muted/40 rounded-xl",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "h-5 w-5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground",
											children: "Server Node Config"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-bold text-foreground",
											children: "MySQL Active"
										})] })]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5 text-indigo-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-foreground leading-relaxed",
										children: [
											"Need to run database diagnostics or inspect user data? Toggle the ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Users" }),
											" or ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Repositories" }),
											" panels above."
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-indigo-400 shrink-0 hidden sm:block" })]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-border/60 bg-card/35 backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-lg font-bold",
							children: "Admin Privileges"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Authorized console profile." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "space-y-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: "Admin Identity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-foreground",
										children: currentUser?.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: "Authenticated Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono text-xs",
										children: currentUser?.email
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: "Security Clearance"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-rose-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-rose-500 uppercase tracking-widest bg-rose-500/10 px-1.5 py-0.5 rounded",
											children: "Root Admin"
										})]
									})]
								})
							]
						})]
					})]
				})] })
			}),
			activeTab === "users" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border/60 bg-card/35 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-xl font-bold",
						children: "User Directory"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Modify user administrative permissions or delete accounts." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Search name, email, or user ID...",
							value: userQuery,
							onChange: (e) => setUserQuery(e.target.value),
							className: "pl-8 text-xs bg-background/50"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: loadingUsers ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center justify-center py-20 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Fetching platform users..."
					})]
				}) : filteredUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center py-10 text-muted-foreground text-sm",
					children: [
						"No users found matching query \"",
						userQuery,
						"\"."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto border border-border/60 rounded-xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left border-collapse text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-muted/80 text-muted-foreground font-semibold border-b border-border/80",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "User"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Joined Date"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Role Badge"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-center",
									children: "Active Repos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-center",
									children: "Deleted Repos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-center",
									children: "Conversations"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-right",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border/60 bg-card/20",
							children: filteredUsers.map((user) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-muted/20 transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-foreground",
												children: user.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-muted-foreground font-mono mt-0.5",
												children: user.email
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[9px] text-muted-foreground/60 font-mono mt-0.5",
												children: ["ID: ", user.id]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-muted-foreground font-mono",
										children: new Date(user.createdAt).toLocaleDateString()
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3",
										children: user.id === currentUser?.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20",
											children: "Admin (You)"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											defaultValue: user.role,
											onValueChange: (val) => handleUpdateRole(user.id, val),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												className: "w-24 h-7 text-[10px] bg-background/50 border-border",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
												className: "bg-card border-border",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "user",
													className: "text-xs",
													children: "User"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "admin",
													className: "text-xs",
													children: "Admin"
												})]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-center font-semibold font-mono text-indigo-400",
										children: user.repoCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-center font-mono",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold",
											children: user.deletedReposCount || 0
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-center font-semibold font-mono text-fuchsia-400",
										children: user.convCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											disabled: user.id === currentUser?.id,
											onClick: () => handleDeleteUser(user.id, user.name),
											className: "h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer rounded-lg disabled:opacity-30 disabled:cursor-not-allowed",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										})
									})
								]
							}, user.id))
						})]
					})
				}) })]
			}),
			activeTab === "repositories" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border/60 bg-card/35 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-xl font-bold",
						children: "Platform Repositories"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Inspect indexed repository paths and clean up search graphs." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Search repository name or owner...",
							value: repoQuery,
							onChange: (e) => setRepoQuery(e.target.value),
							className: "pl-8 text-xs bg-background/50"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: loadingRepos ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center justify-center py-20 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Fetching indexed repositories..."
					})]
				}) : filteredRepos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center py-10 text-muted-foreground text-sm",
					children: [
						"No repositories found matching query \"",
						repoQuery,
						"\"."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto border border-border/60 rounded-xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left border-collapse text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-muted/80 text-muted-foreground font-semibold border-b border-border/80",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Repository & Owner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Local Cwd Path"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3",
									children: "Language"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-center",
									children: "Files"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-center",
									children: "AST Nodes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-center",
									children: "Edges"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "p-3 text-right",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border/60 bg-card/20",
							children: filteredRepos.map((repo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-muted/20 transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-foreground",
												children: repo.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-muted-foreground font-mono mt-0.5",
												children: ["owner: ", repo.owner]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[9px] text-primary/70 font-mono mt-0.5",
												children: repo.ownerName ? `${repo.ownerName} (${repo.ownerEmail})` : "No owner account"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-muted-foreground font-mono truncate max-w-[200px]",
										title: repo.path,
										children: repo.path
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("px-1.5 py-0.5 rounded text-[10px] font-semibold border", repo.language.toLowerCase() === "typescript" ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" : repo.language.toLowerCase() === "javascript" ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" : "bg-slate-500/10 text-slate-400 border-slate-500/20"),
											children: repo.language
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-center font-mono font-semibold text-muted-foreground",
										children: repo.files
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-center font-mono font-semibold text-muted-foreground",
										children: repo.nodes
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-center font-mono font-semibold text-muted-foreground",
										children: repo.edges
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3 text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											onClick: () => handleDeleteRepo(repo.id, repo.name),
											className: "h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer rounded-lg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
										})
									})
								]
							}, repo.id))
						})]
					})
				}) })]
			}),
			activeTab === "system" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "md:col-span-1 border-border/60 bg-card/35 backdrop-blur-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-lg font-bold",
						children: "System Health"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Run diagnostics on platform engines." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-3 bg-muted/40 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-4 w-4 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium",
									children: "MySQL Database"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [
									dbHealth === "unchecked" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-muted-foreground uppercase bg-muted px-1.5 py-0.5 rounded",
										children: "Unchecked"
									}),
									dbHealth === "checking" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-muted-foreground",
											children: "Checking..."
										})]
									}),
									dbHealth === "healthy" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-emerald-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase",
											children: "Online"
										})]
									}),
									dbHealth === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 text-destructive",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase",
											children: "Offline"
										})]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: checkDbHealth,
								disabled: dbHealth === "checking",
								className: "w-full text-xs cursor-pointer font-medium",
								children: dbHealth === "checking" ? "Verifying..." : "Run Connections Diagnostic"
							})
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "md:col-span-2 border-border/60 bg-card/35 backdrop-blur-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-lg font-bold",
							children: "Admin Console Audits"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, { children: "Live auditing log for operations run in this session." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-black/60 rounded-xl p-3 h-48 overflow-y-auto font-mono text-[10px] text-indigo-300 border border-border/40 space-y-1 scrollbar-thin",
						children: systemLogs.map((log, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "leading-relaxed hover:bg-muted/10 px-1 py-0.5 rounded",
							children: log
						}, idx))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10px] text-muted-foreground mt-2 text-right",
						children: [
							"Showing last ",
							systemLogs.length,
							" audit lines. Logs are temporary."
						]
					})] })]
				})]
			})
		]
	});
}
//#endregion
export { AdminPage as component };

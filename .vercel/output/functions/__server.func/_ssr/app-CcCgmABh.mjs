import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as cn, t as Button } from "./button-Dw0VHwRC.mjs";
import { t as Input } from "./input-BZsbFwzQ.mjs";
import { a as getUser, n as clearToken, o as isAuthenticated, t as apiFetch } from "./auth-CIrDDvH1.mjs";
import { L as MessagesSquare, Ot as Bell, St as ChevronRight, T as Search, U as LayoutDashboard, V as LoaderCircle, Z as GitBranch, b as ShieldAlert, d as TestTubeDiagonal, ft as Command, ht as Circle, j as Network, pt as CodeXml, rt as FileCode, v as Shield, wt as Check, x as Settings, z as LogOut } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-CeXuDfGc.mjs";
import { n as AvatarFallback, t as Avatar } from "./avatar-D1nx50vV.mjs";
import { a as useRouterState, c as Outlet, f as Link, p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Label2, c as Root2, d as SubTrigger2, f as Trigger, i as ItemIndicator2, l as Separator2, n as Content2, o as Portal2, r as Item2, s as RadioItem2, t as CheckboxItem2, u as SubContent2 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-CcCgmABh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DropdownMenu = Root2;
var DropdownMenuTrigger = Trigger;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SubTrigger2, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = SubTrigger2.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubContent2, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = SubContent2.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = Content2.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = Item2.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CheckboxItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	checked,
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = CheckboxItem2.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = RadioItem2.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label2, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = Label2.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator2, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = Separator2.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var nav = [
	{
		to: "/app",
		label: "Dashboard",
		icon: LayoutDashboard,
		exact: true
	},
	{
		to: "/app/repositories",
		label: "Repositories",
		icon: GitBranch
	},
	{
		to: "/app/chat",
		label: "AI Chat & Docs",
		icon: MessagesSquare
	},
	{
		to: "/app/graph",
		label: "Dependency Graph",
		icon: Network
	},
	{
		to: "/app/architecture",
		label: "Architecture & APIs",
		icon: CodeXml
	},
	{
		to: "/app/security",
		label: "Security & Audit",
		icon: ShieldAlert
	},
	{
		to: "/app/testing",
		label: "Testing & QA",
		icon: TestTubeDiagonal
	},
	{
		to: "/app/settings",
		label: "Settings",
		icon: Settings
	}
];
function AppLayout() {
	const navigate = useNavigate();
	const [verified, setVerified] = (0, import_react.useState)(false);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [user, setUserState] = (0, import_react.useState)(getUser());
	const [repoCount, setRepoCount] = (0, import_react.useState)(0);
	const dynamicNav = [...nav, ...user?.role === "admin" ? [{
		to: "/app/admin",
		label: "Admin Panel",
		icon: Shield
	}] : []];
	const fetchUserProfile = async () => {
		try {
			const res = await apiFetch("/auth/me");
			const data = await res.json();
			if (res.ok && data.success && data.user) {
				setUserState(data.user);
				localStorage.setItem("ycode_auth_user", JSON.stringify(data.user));
			}
		} catch (err) {
			console.error("Failed to load user profile:", err);
		}
	};
	const [notifications, setNotifications] = (0, import_react.useState)([]);
	const fetchNotifications = async () => {
		try {
			const res = await apiFetch("/auth/notifications");
			const data = await res.json();
			if (res.ok && data.success) setNotifications(data.notifications || []);
		} catch (err) {
			console.error("Failed to fetch notifications:", err);
		}
	};
	const handleMarkAllRead = async () => {
		try {
			if ((await apiFetch("/auth/notifications/read", { method: "POST" })).ok) setNotifications((prev) => prev.map((n) => ({
				...n,
				isRead: 1
			})));
		} catch (err) {
			console.error("Failed to mark notifications as read:", err);
		}
	};
	(0, import_react.useEffect)(() => {
		if (verified) fetchNotifications();
	}, [verified]);
	(0, import_react.useEffect)(() => {
		if (!verified) return;
		const interval = setInterval(fetchNotifications, 8e3);
		return () => clearInterval(interval);
	}, [verified]);
	const unreadCount = notifications.filter((n) => !n.isRead).length;
	const [bellBounce, setBellBounce] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (unreadCount > 0) {
			setBellBounce(true);
			const timeout = setTimeout(() => setBellBounce(false), 1e3);
			return () => clearTimeout(timeout);
		}
	}, [unreadCount]);
	const [cmdOpen, setCmdOpen] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [searchResults, setSearchResults] = (0, import_react.useState)([]);
	const [isSearching, setIsSearching] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!isAuthenticated()) navigate({ to: "/login" });
		else {
			setVerified(true);
			fetchUserProfile();
			fetchRepoCount();
		}
	}, [navigate]);
	const fetchRepoCount = async () => {
		try {
			const data = await (await apiFetch("/repositories")).json();
			if (data.success && data.repositories) setRepoCount(data.repositories.length);
		} catch (err) {
			console.error("Failed to load repositories count:", err);
		}
	};
	(0, import_react.useEffect)(() => {
		const handleStorageChange = () => {
			setUserState(getUser());
		};
		window.addEventListener("storage", handleStorageChange);
		window.addEventListener("repositories-changed", fetchRepoCount);
		const handleKeyDown = (e) => {
			if ((e.metaKey || e.ctrlKey) && e.key === "k") {
				e.preventDefault();
				setCmdOpen((open) => !open);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("storage", handleStorageChange);
			window.removeEventListener("repositories-changed", fetchRepoCount);
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!searchQuery.trim()) {
			setSearchResults([]);
			return;
		}
		const delayDebounceFn = setTimeout(async () => {
			setIsSearching(true);
			try {
				const data = await (await apiFetch(`/search?q=${encodeURIComponent(searchQuery)}`)).json();
				if (data.success && data.results) setSearchResults(data.results);
			} catch (err) {
				console.error("Command menu search error:", err);
			} finally {
				setIsSearching(false);
			}
		}, 400);
		return () => clearTimeout(delayDebounceFn);
	}, [searchQuery]);
	const [searchFocused, setSearchFocused] = (0, import_react.useState)(false);
	if (!verified) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted-foreground font-medium",
				children: "Verifying session..."
			})]
		})
	});
	const userInitials = user?.name ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "YC";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex h-16 items-center gap-2 border-b border-sidebar-border px-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-4 w-4 text-primary-foreground" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-lg font-semibold tracking-tight",
							children: "YCode"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "relative flex-1 space-y-0.5 p-3 overflow-y-auto",
						children: dynamicNav.map((item) => {
							const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.to,
								className: cn("group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200 relative", active ? "bg-sidebar-accent text-sidebar-accent-foreground sidebar-active-bar" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: cn("h-4 w-4 transition-all duration-200", active ? "text-primary" : "group-hover:text-primary/70") }), item.label]
							}, item.to);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative border-t border-sidebar-border p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass rounded-xl p-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-medium text-foreground",
									children: "Free plan"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 text-muted-foreground",
									children: [repoCount, " of 5 repos used"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 h-1.5 overflow-hidden rounded-full bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500 animate-gradient-flow transition-all duration-500",
										style: { width: `${Math.min(100, repoCount / 5 * 100)}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									asChild: true,
									className: "mt-3 w-full cursor-pointer btn-shine",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/app/settings",
										children: "Manage Keys"
									})
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("relative transition-all duration-300 ease-out", searchFocused ? "w-full max-w-lg" : "w-full max-w-md"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setCmdOpen(true),
							onFocus: () => setSearchFocused(true),
							onBlur: () => setSearchFocused(false),
							className: cn("w-full flex items-center justify-between pl-9 pr-4 py-2 bg-card/60 hover:bg-card border rounded-md text-sm text-muted-foreground cursor-pointer transition-all duration-300", searchFocused ? "border-primary/40 shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_12%,transparent)]" : "border-input"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Search repositories, files, symbols..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("kbd", {
								className: "pointer-events-none flex items-center gap-1 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Command, { className: "h-3 w-3" }), " K"]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "icon",
								className: cn("relative cursor-pointer transition-all duration-200 hover:scale-105", bellBounce && "animate-bell-bounce"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }), unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-2 top-2 h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_6px_color-mix(in_oklab,var(--primary)_60%,transparent)]" })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							align: "end",
							className: "w-80 bg-card border-border p-2 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between px-2 py-1.5 border-b border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-foreground",
									children: "Notifications"
								}), unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleMarkAllRead,
									className: "text-[10px] text-primary hover:underline font-semibold cursor-pointer",
									children: "Mark all as read"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-h-[260px] overflow-y-auto pr-1 divide-y divide-border/60",
								children: notifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center py-8 text-xs text-muted-foreground",
									children: "No notifications yet."
								}) : notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("px-2 py-2.5 text-xs transition-all duration-200 rounded-md", !n.isRead ? "bg-muted/40 font-medium hover:bg-muted/60" : "text-muted-foreground hover:bg-muted/20"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "leading-relaxed text-foreground",
										children: n.message
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] text-muted-foreground/60 mt-1 block font-mono",
										children: new Date(n.createdAt).toLocaleTimeString([], {
											hour: "2-digit",
											minute: "2-digit"
										})
									})]
								}, n.id))
							})]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "flex items-center gap-2 rounded-full outline-none cursor-pointer group",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									className: "h-8 w-8 border border-border group-hover:animate-ring-pulse transition-all duration-200 group-hover:border-primary/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
										className: "bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground text-xs font-medium",
										children: userInitials
									})
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
							align: "end",
							className: "w-56 bg-card border-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuLabel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-medium",
									children: user?.name || "User"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: user?.email || "user@ycode.dev"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, { className: "bg-border" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									asChild: true,
									className: "cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/app/settings",
										children: "Settings"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									asChild: true,
									className: "cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/app/repositories",
										children: "Repositories"
									})
								}),
								user?.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
									asChild: true,
									className: "cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/app/admin",
										children: "Admin Panel"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, { className: "bg-border" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
									onClick: () => {
										clearToken();
										navigate({ to: "/login" });
									},
									className: "cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "mr-2 h-4 w-4" }), " Sign out"]
								})
							]
						})] })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: cmdOpen,
				onOpenChange: setCmdOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-2xl bg-card border-border p-0 overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
						className: "p-4 border-b border-border/80 flex flex-row items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Search across files, classes, methods, and variables...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "border-none focus-visible:ring-0 focus-visible:ring-offset-0 px-1 bg-transparent text-base",
							autoFocus: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-h-[400px] overflow-y-auto p-2",
						children: [
							!searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2",
									children: "Navigation"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-1.5",
									children: dynamicNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setCmdOpen(false);
											navigate({ to: item.to });
										},
										className: "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-muted/60 text-left transition-all duration-200 cursor-pointer hover:translate-x-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4 text-primary" }), item.label]
									}, item.to))
								})]
							}),
							isSearching && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center py-10 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: "Searching codebases..."
								})]
							}),
							searchQuery && !isSearching && searchResults.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 py-1",
									children: "Code Matches"
								}), searchResults.map((res) => {
									const node = res.node;
									const filePath = node.filePath.split(/[\\/]/).pop();
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setCmdOpen(false);
											navigate({
												to: "/app/chat",
												search: { repoId: node.repoId }
											});
											toast.success(`Selected matching file: ${filePath}`);
										},
										className: "w-full flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/80 text-left transition-all duration-200 cursor-pointer border border-transparent hover:border-border/60 hover-slide-indicator",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid h-8 w-8 shrink-0 place-items-center rounded bg-primary/10 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-semibold text-foreground truncate",
													children: node.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-mono text-muted-foreground uppercase border border-border/60 rounded px-1 shrink-0 bg-background/50",
													children: node.type
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-muted-foreground truncate mt-0.5",
												children: [
													filePath,
													" • Lines ",
													node.startLine,
													"-",
													node.endLine
												]
											})]
										})]
									}, node.id);
								})]
							}),
							searchQuery && !isSearching && searchResults.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-10 space-y-2 text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-8 w-8 mx-auto text-muted-foreground/60" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-semibold",
										children: "No results found"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs",
										children: [
											"We couldn't find any code entities matching \"",
											searchQuery,
											"\" in your indexed repositories."
										]
									})
								]
							})
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { AppLayout as component };

import { Link, Outlet, createFileRoute, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, GitBranch, MessagesSquare, FileText, Network,
  BarChart3, Settings, Search, Bell, Code2, Command, LogOut, Loader2, FileCode, Folder, Shield, ShieldAlert, TestTube2, Wrench
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { isAuthenticated, getUser, clearToken, apiFetch } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

const nav: { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean }[] = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/app/repositories", label: "Repositories", icon: GitBranch },
  { to: "/app/chat", label: "AI Chat & Docs", icon: MessagesSquare },
  { to: "/app/graph", label: "Dependency Graph", icon: Network },
  { to: "/app/architecture", label: "Architecture & APIs", icon: Code2 },
  { to: "/app/security", label: "Security & Audit", icon: ShieldAlert },
  { to: "/app/testing", label: "Testing & QA", icon: TestTube2 },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

function AppLayout() {
  const navigate = useNavigate();
  const [verified, setVerified] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Dynamic user & repo stats state
  const [user, setUserState] = useState(getUser());
  const [repoCount, setRepoCount] = useState(0);

  const dynamicNav = [
    ...nav,
    ...(user?.role === "admin" ? [{ to: "/app/admin", label: "Admin Panel", icon: Shield }] : [])
  ];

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

  // Notifications states
  const [notifications, setNotifications] = useState<any[]>([]);

  const fetchNotifications = async () => {
    try {
      const res = await apiFetch("/auth/notifications");
      const data = await res.json();
      if (res.ok && data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      const res = await apiFetch("/auth/notifications/read", { method: "POST" });
      if (res.ok) {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: 1 })));
      }
    } catch (err) {
      console.error("Failed to mark notifications as read:", err);
    }
  };

  useEffect(() => {
    // Initial fetch on verify
    if (verified) {
      fetchNotifications();
    }
  }, [verified]);

  useEffect(() => {
    if (!verified) return;
    const interval = setInterval(fetchNotifications, 8000);
    return () => clearInterval(interval);
  }, [verified]);

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const [bellBounce, setBellBounce] = useState(false);

  // Trigger bell bounce on new notification
  useEffect(() => {
    if (unreadCount > 0) {
      setBellBounce(true);
      const timeout = setTimeout(() => setBellBounce(false), 1000);
      return () => clearTimeout(timeout);
    }
  }, [unreadCount]);

  // Command Menu search modal states
  const [cmdOpen, setCmdOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Session verification and initial metadata fetch
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate({ to: "/login" });
    } else {
      setVerified(true);
      fetchUserProfile();
      fetchRepoCount();
    }
  }, [navigate]);

  // Read actual repository counts from API
  const fetchRepoCount = async () => {
    try {
      const res = await apiFetch("/repositories");
      const data = await res.json();
      if (data.success && data.repositories) {
        setRepoCount(data.repositories.length);
      }
    } catch (err) {
      console.error("Failed to load repositories count:", err);
    }
  };

  // Event listeners for profile changes and repository indices
  useEffect(() => {
    const handleStorageChange = () => {
      setUserState(getUser());
    };
    window.addEventListener("storage", handleStorageChange);

    // Custom trigger to refresh repository limits
    window.addEventListener("repositories-changed", fetchRepoCount);

    // Keyboard shortcut for Command Menu (Cmd + K or Ctrl + K)
    const handleKeyDown = (e: KeyboardEvent) => {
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

  // Quick hybrid search query execution inside Command Menu modal
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await apiFetch(`/search?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        if (data.success && data.results) {
          setSearchResults(data.results);
        }
      } catch (err) {
        console.error("Command menu search error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 400); // 400ms debounce

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Search bar focus state
  const [searchFocused, setSearchFocused] = useState(false);

  if (!verified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="mt-4 text-sm text-muted-foreground font-medium">Verifying session...</p>
        </div>
      </div>
    );
  }

  const userInitials = user?.name
    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "YC";

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar navigation */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex overflow-hidden">
        {/* Subtle sidebar background glow */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

        <div className="relative flex h-16 items-center gap-2 border-b border-sidebar-border px-5">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse">
            <Code2 className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">YCode</span>
        </div>

        <nav className="relative flex-1 space-y-0.5 p-3 overflow-y-auto">
          {dynamicNav.map((item) => {
            const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200 relative",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground sidebar-active-bar"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <item.icon className={cn(
                  "h-4 w-4 transition-all duration-200",
                  active ? "text-primary" : "group-hover:text-primary/70"
                )} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Dynamic repository limits tracker */}
        <div className="relative border-t border-sidebar-border p-3">
          <div className="glass rounded-xl p-3 text-xs">
            <div className="font-medium text-foreground">Free plan</div>
            <div className="mt-1 text-muted-foreground">{repoCount} of 5 repos used</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500 animate-gradient-flow transition-all duration-500"
                style={{ width: `${Math.min(100, (repoCount / 5) * 100)}%` }}
              />
            </div>
            <Button size="sm" asChild className="mt-3 w-full cursor-pointer btn-shine">
              <Link to="/app/settings">Manage Keys</Link>
            </Button>
          </div>
        </div>
      </aside>

      {/* Main viewport */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
          <div className={cn(
            "relative transition-all duration-300 ease-out",
            searchFocused ? "w-full max-w-lg" : "w-full max-w-md"
          )}>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <button
              onClick={() => setCmdOpen(true)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className={cn(
                "w-full flex items-center justify-between pl-9 pr-4 py-2 bg-card/60 hover:bg-card border rounded-md text-sm text-muted-foreground cursor-pointer transition-all duration-300",
                searchFocused ? "border-primary/40 shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_12%,transparent)]" : "border-input"
              )}
            >
              <span>Search repositories, files, symbols...</span>
              <kbd className="pointer-events-none flex items-center gap-1 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                <Command className="h-3 w-3" /> K
              </kbd>
            </button>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className={cn(
                  "relative cursor-pointer transition-all duration-200 hover:scale-105",
                  bellBounce && "animate-bell-bounce"
                )}>
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_6px_color-mix(in_oklab,var(--primary)_60%,transparent)]" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 bg-card border-border p-2 space-y-1">
                <div className="flex items-center justify-between px-2 py-1.5 border-b border-border">
                  <span className="text-xs font-semibold text-foreground">Notifications</span>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-[10px] text-primary hover:underline font-semibold cursor-pointer"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="max-h-[260px] overflow-y-auto pr-1 divide-y divide-border/60">
                  {notifications.length === 0 ? (
                    <div className="text-center py-8 text-xs text-muted-foreground">
                      No notifications yet.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={cn(
                          "px-2 py-2.5 text-xs transition-all duration-200 rounded-md",
                          !n.isRead ? "bg-muted/40 font-medium hover:bg-muted/60" : "text-muted-foreground hover:bg-muted/20"
                        )}
                      >
                        <p className="leading-relaxed text-foreground">{n.message}</p>
                        <span className="text-[9px] text-muted-foreground/60 mt-1 block font-mono">
                          {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full outline-none cursor-pointer group">
                  <Avatar className="h-8 w-8 border border-border group-hover:animate-ring-pulse transition-all duration-200 group-hover:border-primary/40">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground text-xs font-medium">
                      {userInitials}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                <DropdownMenuLabel>
                  <div className="text-sm font-medium">{user?.name || "User"}</div>
                  <div className="text-xs text-muted-foreground">{user?.email || "user@ycode.dev"}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link to="/app/settings">Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link to="/app/repositories">Repositories</Link>
                </DropdownMenuItem>
                {user?.role === "admin" && (
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link to="/app/admin">Admin Panel</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem
                  onClick={() => { clearToken(); navigate({ to: "/login" }); }}
                  className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                >
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>

      {/* Command Search Menu Dialog */}
      <Dialog open={cmdOpen} onOpenChange={setCmdOpen}>
        <DialogContent className="max-w-2xl bg-card border-border p-0 overflow-hidden shadow-2xl">
          <DialogHeader className="p-4 border-b border-border/80 flex flex-row items-center gap-2">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search across files, classes, methods, and variables..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-none focus-visible:ring-0 focus-visible:ring-offset-0 px-1 bg-transparent text-base"
              autoFocus
            />
          </DialogHeader>

          <div className="max-h-[400px] overflow-y-auto p-2">
            {/* Quick Jumps */}
            {!searchQuery && (
              <div className="p-2 space-y-2">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">
                  Navigation
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {dynamicNav.map((item) => (
                    <button
                      key={item.to}
                      onClick={() => {
                        setCmdOpen(false);
                        navigate({ to: item.to });
                      }}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-muted/60 text-left transition-all duration-200 cursor-pointer hover:translate-x-0.5"
                    >
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading Search indicators */}
            {isSearching && (
              <div className="flex items-center justify-center py-10 gap-2">
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Searching codebases...</span>
              </div>
            )}

            {/* Search results list */}
            {searchQuery && !isSearching && searchResults.length > 0 && (
              <div className="space-y-1">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 py-1">
                  Code Matches
                </div>
                {searchResults.map((res: any) => {
                  const node = res.node;
                  const filePath = node.filePath.split(/[\\/]/).pop();
                  return (
                    <button
                      key={node.id}
                      onClick={() => {
                        setCmdOpen(false);
                        // Redirect to chat with prefilled context search or repo page
                        navigate({
                          to: "/app/chat",
                          search: { repoId: node.repoId }
                        });
                        toast.success(`Selected matching file: ${filePath}`);
                      }}
                      className="w-full flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/80 text-left transition-all duration-200 cursor-pointer border border-transparent hover:border-border/60 hover-slide-indicator"
                    >
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded bg-primary/10 text-primary">
                        <FileCode className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-foreground truncate">
                            {node.name}
                          </span>
                          <span className="text-[10px] font-mono text-muted-foreground uppercase border border-border/60 rounded px-1 shrink-0 bg-background/50">
                            {node.type}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground truncate mt-0.5">
                          {filePath} • Lines {node.startLine}-{node.endLine}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* No matches fallback */}
            {searchQuery && !isSearching && searchResults.length === 0 && (
              <div className="text-center py-10 space-y-2 text-muted-foreground">
                <Search className="h-8 w-8 mx-auto text-muted-foreground/60" />
                <div className="text-sm font-semibold">No results found</div>
                <p className="text-xs">
                  We couldn't find any code entities matching "{searchQuery}" in your indexed repositories.
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

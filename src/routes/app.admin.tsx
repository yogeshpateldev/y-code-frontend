import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { apiFetch, getUser } from "@/lib/auth";
import {
  Loader2, Users, GitBranch, Database, Shield, Trash2, Search,
  MessageSquare, Calendar, RefreshCw, AlertCircle, CheckCircle2,
  Server, ShieldAlert, Activity, HardDrive, FileCode, BarChart3, ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — YCode" },
      { name: "description", content: "Platform administrator settings and controls." }
    ]
  }),
  component: AdminPage,
});

interface AdminStats {
  users: number;
  repositories: number;
  deletedRepositories?: number;
  nodes: number;
  edges: number;
  embeddings: number;
  conversations: number;
  messages: number;
  dbSizeBytes: number;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  repoCount: number;
  deletedReposCount?: number;
  convCount: number;
}

interface AdminRepo {
  id: string;
  name: string;
  owner: string;
  path: string;
  status: string;
  language: string;
  stars: number;
  files: number;
  nodes: number;
  edges: number;
  lastIndexed: string;
  description: string;
  ownerName?: string;
  ownerEmail?: string;
}

function AdminPage() {
  const navigate = useNavigate();
  const currentUser = getUser();
  
  // Tabs: 'overview' | 'users' | 'repositories' | 'system'
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "repositories" | "system">("overview");

  // State managers
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [repos, setRepos] = useState<AdminRepo[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingRepos, setLoadingRepos] = useState(false);

  // Search filter terms
  const [userQuery, setUserQuery] = useState("");
  const [repoQuery, setRepoQuery] = useState("");

  // DB health status
  const [dbHealth, setDbHealth] = useState<"unchecked" | "checking" | "healthy" | "error">("unchecked");
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "System initialized.",
    `Admin session authenticated for ${currentUser?.email}.`
  ]);

  // Authorization check
  useEffect(() => {
    if (!currentUser || currentUser.role !== "admin") {
      toast.error("Access denied: Administrator privileges required.");
      navigate({ to: "/app" });
    }
  }, [currentUser?.role, navigate]);  // Load Admin Data on demand or tab swap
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
    } catch (err: any) {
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
    } catch (err: any) {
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
    } catch (err: any) {
      console.error(err);
      toast.error("Network error loading repositories list.");
      addLog(`❌ Network error fetching repositories: ${err.message || err}`);
    } finally {
      setLoadingRepos(false);
    }
  };

  useEffect(() => {
    addLog(`🔄 Switched to tab: "${activeTab}"`);
    if (activeTab === "overview") fetchStats();
    if (activeTab === "users") fetchUsers();
    if (activeTab === "repositories") fetchRepos();
  }, [activeTab]);

  // Debounced logs for search filters
  useEffect(() => {
    if (userQuery.trim()) {
      const delay = setTimeout(() => {
        addLog(`🔍 Filtered user directory by search query: "${userQuery}"`);
      }, 800);
      return () => clearTimeout(delay);
    }
  }, [userQuery]);

  useEffect(() => {
    if (repoQuery.trim()) {
      const delay = setTimeout(() => {
        addLog(`🔍 Filtered repositories catalog by search query: "${repoQuery}"`);
      }, 800);
      return () => clearTimeout(delay);
    }
  }, [repoQuery]);

  // User Actions
  const handleUpdateRole = async (userId: string, newRole: string) => {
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
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
        addLog(`Updated User Role (ID: ${userId}) to ${newRole}.`);
      } else {
        toast.error(data.error || "Failed to update role.", { id: toastId });
      }
    } catch (err) {
      toast.error("Network error updating role.", { id: toastId });
    }
  };

  const handleDeleteUser = async (userId: string, name: string) => {
    if (userId === currentUser?.id) {
      toast.error("Security policy prevents you from deleting your own account.");
      return;
    }

    if (!confirm(`Are you absolutely sure you want to delete user "${name}"?\nThis will wipe all their repositories, chats, and parsed data permanently!`)) {
      return;
    }

    const toastId = toast.loading(`Deleting user ${name}...`);
    try {
      const res = await apiFetch(`/admin/users/${userId}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("User and all files deleted successfully.", { id: toastId });
        setUsers(prev => prev.filter(u => u.id !== userId));
        addLog(`Deleted User "${name}" (ID: ${userId}) from the system.`);
        fetchStats(); // Update totals
      } else {
        toast.error(data.error || "Failed to delete user.", { id: toastId });
      }
    } catch (err) {
      toast.error("Network error deleting user.", { id: toastId });
    }
  };

  // Repository Actions
  const handleDeleteRepo = async (repoId: string, repoName: string) => {
    if (!confirm(`Wipe codebase index for "${repoName}"?\nAll nodes, vector embeddings, and relations will be deleted.`)) {
      return;
    }

    const toastId = toast.loading(`Wiping index for repository ${repoName}...`);
    try {
      const res = await apiFetch(`/admin/repositories/${repoId}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(data.message || "Repository deleted.", { id: toastId });
        setRepos(prev => prev.filter(r => r.id !== repoId));
        addLog(`Wiped Index for Repository "${repoName}" (ID: ${repoId}).`);
        fetchStats();
      } else {
        toast.error(data.error || "Failed to delete repository.", { id: toastId });
      }
    } catch (err) {
      toast.error("Network error deleting repository.", { id: toastId });
    }
  };

  // Diagnostic Controls
  const checkDbHealth = async () => {
    setDbHealth("checking");
    addLog("Initiating DB connection and health checks...");
    try {
      // Fetch stats to test query execution
      const res = await apiFetch("/admin/stats");
      if (res.ok) {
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

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setSystemLogs(prev => [`[${time}] ${msg}`, ...prev].slice(0, 100));
  };

  // Formatting helpers
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Search filtering logic
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(userQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(userQuery.toLowerCase()) ||
    u.id.toLowerCase().includes(userQuery.toLowerCase())
  );

  const filteredRepos = repos.filter(r => 
    r.name.toLowerCase().includes(repoQuery.toLowerCase()) ||
    r.owner.toLowerCase().includes(repoQuery.toLowerCase()) ||
    (r.ownerEmail && r.ownerEmail.toLowerCase().includes(repoQuery.toLowerCase()))
  );

  if (currentUser?.role !== "admin") {
    return null;
  }

  return (
    <div className="container mx-auto p-4 space-y-6 max-w-7xl animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-5">
        <div>
          <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest font-semibold">
            <Shield className="h-3 w-3 animate-pulse" /> Security Center
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            Admin Management
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Global metrics, indexing engines, and database administration tools.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-center">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => {
              if (activeTab === "overview") fetchStats();
              if (activeTab === "users") fetchUsers();
              if (activeTab === "repositories") fetchRepos();
              toast.success("Refreshed state data.");
            }}
            className="cursor-pointer"
          >
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh Data
          </Button>
        </div>
      </div>

      {/* Tabs list with modern visual feedback */}
      <div className="flex border-b border-border/40 gap-1 overflow-x-auto p-1 bg-card/40 rounded-lg max-w-md">
        {(["overview", "users", "repositories", "system"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 text-xs font-semibold rounded-md transition-all duration-300 capitalize cursor-pointer",
              activeTab === tab
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {loadingStats ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Retrieving platform indices...</p>
            </div>
          ) : (
            <>
              {/* Metrics Grid with vibrant gradients */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Users Count Card */}
                <Card className="glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" />
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs uppercase tracking-wider font-semibold">Total Users</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-extrabold">{stats?.users}</div>
                      <p className="text-[10px] text-muted-foreground mt-1">Registered accounts</p>
                    </div>
                    <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-500">
                      <Users className="h-6 w-6" />
                    </div>
                  </CardContent>
                </Card>

                {/* Repositories Count Card */}
                <Card className="glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-pink-500/10 to-transparent rounded-bl-full pointer-events-none" />
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs uppercase tracking-wider font-semibold">Repositories</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-extrabold">{stats?.repositories}</div>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        Active indexed codebases <span className="text-rose-400 font-semibold">({stats?.deletedRepositories || 0} deleted)</span>
                      </p>
                    </div>
                    <div className="p-3 bg-pink-500/10 rounded-xl text-pink-500">
                      <GitBranch className="h-6 w-6" />
                    </div>
                  </CardContent>
                </Card>

                {/* Nodes & Edges Card */}
                <Card className="glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-violet-500/10 to-transparent rounded-bl-full pointer-events-none" />
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs uppercase tracking-wider font-semibold">Graph Entities</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div>
                      <div className="text-xl font-extrabold truncate max-w-[150px]">
                        {(stats?.nodes ?? 0).toLocaleString()} Nodes
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {(stats?.edges ?? 0).toLocaleString()} relations parsed
                      </p>
                    </div>
                    <div className="p-3 bg-violet-500/10 rounded-xl text-violet-500">
                      <Database className="h-6 w-6" />
                    </div>
                  </CardContent>
                </Card>

                {/* Database Size Card */}
                <Card className="glass relative overflow-hidden transition-all duration-300 hover:translate-y-[-2px] border border-border/60 shadow-md">
                  <div className="absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none" />
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs uppercase tracking-wider font-semibold">Database Sizing</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-extrabold">{formatBytes(stats?.dbSizeBytes || 0)}</div>
                      <p className="text-[10px] text-muted-foreground mt-1">MySQL tables storage</p>
                    </div>
                    <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
                      <HardDrive className="h-6 w-6" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Aggregated platform usage summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 border-border/60 bg-card/35 backdrop-blur-md">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Platform Activity Summary</CardTitle>
                    <CardDescription>System usage records and indices health state.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
                        <MessageSquare className="h-5 w-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Conversations</div>
                          <div className="text-lg font-bold">{stats?.conversations}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
                        <Activity className="h-5 w-5 text-fuchsia-500" />
                        <div>
                          <div className="text-xs text-muted-foreground">Total Messages</div>
                          <div className="text-lg font-bold">{stats?.messages}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
                        <FileCode className="h-5 w-5 text-amber-500" />
                        <div>
                          <div className="text-xs text-muted-foreground">Embeddings Count</div>
                          <div className="text-lg font-bold">{stats?.embeddings}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
                        <Server className="h-5 w-5 text-emerald-500" />
                        <div>
                          <div className="text-xs text-muted-foreground">Server Node Config</div>
                          <div className="text-sm font-bold text-foreground">MySQL Active</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl mt-4">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="h-5 w-5 text-indigo-500 shrink-0" />
                        <span className="text-xs text-foreground leading-relaxed">
                          Need to run database diagnostics or inspect user data? Toggle the <strong>Users</strong> or <strong>Repositories</strong> panels above.
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-indigo-400 shrink-0 hidden sm:block" />
                    </div>
                  </CardContent>
                </Card>

                {/* Administrator Status Details */}
                <Card className="border-border/60 bg-card/35 backdrop-blur-md">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Admin Privileges</CardTitle>
                    <CardDescription>Authorized console profile.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div className="space-y-1">
                      <span className="text-xs text-muted-foreground">Admin Identity</span>
                      <div className="font-semibold text-foreground">{currentUser?.name}</div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs text-muted-foreground">Authenticated Email</span>
                      <div className="font-mono text-xs">{currentUser?.email}</div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs text-muted-foreground">Security Clearance</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                        <span className="text-xs font-bold text-rose-500 uppercase tracking-widest bg-rose-500/10 px-1.5 py-0.5 rounded">
                          Root Admin
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === "users" && (
        <Card className="border-border/60 bg-card/35 backdrop-blur-md">
          <CardHeader className="pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-bold">User Directory</CardTitle>
              <CardDescription>Modify user administrative permissions or delete accounts.</CardDescription>
            </div>
            
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search name, email, or user ID..."
                value={userQuery}
                onChange={e => setUserQuery(e.target.value)}
                className="pl-8 text-xs bg-background/50"
              />
            </div>
          </CardHeader>
          <CardContent>
            {loadingUsers ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">Fetching platform users...</p>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-sm">
                No users found matching query "{userQuery}".
              </div>
            ) : (
              <div className="overflow-x-auto border border-border/60 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-muted/80 text-muted-foreground font-semibold border-b border-border/80">
                    <tr>
                      <th className="p-3">User</th>
                      <th className="p-3">Joined Date</th>
                      <th className="p-3">Role Badge</th>
                      <th className="p-3 text-center">Active Repos</th>
                      <th className="p-3 text-center">Deleted Repos</th>
                      <th className="p-3 text-center">Conversations</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 bg-card/20">
                    {filteredUsers.map(user => (
                      <tr key={user.id} className="hover:bg-muted/20 transition-colors">
                        <td className="p-3">
                          <div className="font-semibold text-foreground">{user.name}</div>
                          <div className="text-[10px] text-muted-foreground font-mono mt-0.5">{user.email}</div>
                          <div className="text-[9px] text-muted-foreground/60 font-mono mt-0.5">ID: {user.id}</div>
                        </td>
                        <td className="p-3 text-muted-foreground font-mono">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-3">
                          {user.id === currentUser?.id ? (
                            <span className="text-[10px] font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                              Admin (You)
                            </span>
                          ) : (
                            <Select
                              defaultValue={user.role}
                              onValueChange={(val) => handleUpdateRole(user.id, val)}
                            >
                              <SelectTrigger className="w-24 h-7 text-[10px] bg-background/50 border-border">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border">
                                <SelectItem value="user" className="text-xs">User</SelectItem>
                                <SelectItem value="admin" className="text-xs">Admin</SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        </td>
                        <td className="p-3 text-center font-semibold font-mono text-indigo-400">
                          {user.repoCount}
                        </td>
                        <td className="p-3 text-center font-mono">
                          <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold">
                            {user.deletedReposCount || 0}
                          </span>
                        </td>
                        <td className="p-3 text-center font-semibold font-mono text-fuchsia-400">
                          {user.convCount}
                        </td>
                        <td className="p-3 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={user.id === currentUser?.id}
                            onClick={() => handleDeleteUser(user.id, user.name)}
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* REPOSITORIES TAB */}
      {activeTab === "repositories" && (
        <Card className="border-border/60 bg-card/35 backdrop-blur-md">
          <CardHeader className="pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-bold">Platform Repositories</CardTitle>
              <CardDescription>Inspect indexed repository paths and clean up search graphs.</CardDescription>
            </div>
            
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search repository name or owner..."
                value={repoQuery}
                onChange={e => setRepoQuery(e.target.value)}
                className="pl-8 text-xs bg-background/50"
              />
            </div>
          </CardHeader>
          <CardContent>
            {loadingRepos ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">Fetching indexed repositories...</p>
              </div>
            ) : filteredRepos.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-sm">
                No repositories found matching query "{repoQuery}".
              </div>
            ) : (
              <div className="overflow-x-auto border border-border/60 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-muted/80 text-muted-foreground font-semibold border-b border-border/80">
                    <tr>
                      <th className="p-3">Repository & Owner</th>
                      <th className="p-3">Local Cwd Path</th>
                      <th className="p-3">Language</th>
                      <th className="p-3 text-center">Files</th>
                      <th className="p-3 text-center">AST Nodes</th>
                      <th className="p-3 text-center">Edges</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 bg-card/20">
                    {filteredRepos.map(repo => (
                      <tr key={repo.id} className="hover:bg-muted/20 transition-colors">
                        <td className="p-3">
                          <div className="font-semibold text-foreground">{repo.name}</div>
                          <div className="text-[10px] text-muted-foreground font-mono mt-0.5">owner: {repo.owner}</div>
                          <div className="text-[9px] text-primary/70 font-mono mt-0.5">
                            {repo.ownerName ? `${repo.ownerName} (${repo.ownerEmail})` : "No owner account"}
                          </div>
                        </td>
                        <td className="p-3 text-muted-foreground font-mono truncate max-w-[200px]" title={repo.path}>
                          {repo.path}
                        </td>
                        <td className="p-3">
                          <span className={cn(
                            "px-1.5 py-0.5 rounded text-[10px] font-semibold border",
                            repo.language.toLowerCase() === "typescript" ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" :
                            repo.language.toLowerCase() === "javascript" ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" :
                            "bg-slate-500/10 text-slate-400 border-slate-500/20"
                          )}>
                            {repo.language}
                          </span>
                        </td>
                        <td className="p-3 text-center font-mono font-semibold text-muted-foreground">
                          {repo.files}
                        </td>
                        <td className="p-3 text-center font-mono font-semibold text-muted-foreground">
                          {repo.nodes}
                        </td>
                        <td className="p-3 text-center font-mono font-semibold text-muted-foreground">
                          {repo.edges}
                        </td>
                        <td className="p-3 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteRepo(repo.id, repo.name)}
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer rounded-lg"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* SYSTEM CONTROLS TAB */}
      {activeTab === "system" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Diagnostic utilities */}
          <Card className="md:col-span-1 border-border/60 bg-card/35 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-lg font-bold">System Health</CardTitle>
              <CardDescription>Run diagnostics on platform engines.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Database health status */}
              <div className="flex items-center justify-between p-3 bg-muted/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-indigo-400" />
                  <span className="text-xs font-medium">MySQL Database</span>
                </div>
                
                <div className="flex items-center justify-between">
                  {dbHealth === "unchecked" && (
                    <span className="text-[10px] text-muted-foreground uppercase bg-muted px-1.5 py-0.5 rounded">
                      Unchecked
                    </span>
                  )}
                  {dbHealth === "checking" && (
                    <div className="flex items-center gap-1">
                      <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">Checking...</span>
                    </div>
                  )}
                  {dbHealth === "healthy" && (
                    <div className="flex items-center gap-1 text-emerald-500">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span className="text-[10px] font-bold uppercase">Online</span>
                    </div>
                  )}
                  {dbHealth === "error" && (
                    <div className="flex items-center gap-1 text-destructive">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span className="text-[10px] font-bold uppercase">Offline</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <Button 
                  onClick={checkDbHealth} 
                  disabled={dbHealth === "checking"} 
                  className="w-full text-xs cursor-pointer font-medium"
                >
                  {dbHealth === "checking" ? "Verifying..." : "Run Connections Diagnostic"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Console logger output */}
          <Card className="md:col-span-2 border-border/60 bg-card/35 backdrop-blur-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold">Admin Console Audits</CardTitle>
              <CardDescription>Live auditing log for operations run in this session.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-black/60 rounded-xl p-3 h-48 overflow-y-auto font-mono text-[10px] text-indigo-300 border border-border/40 space-y-1 scrollbar-thin">
                {systemLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed hover:bg-muted/10 px-1 py-0.5 rounded">
                    {log}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 text-right">
                Showing last {systemLogs.length} audit lines. Logs are temporary.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

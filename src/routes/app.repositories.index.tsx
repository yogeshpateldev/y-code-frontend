import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { GitBranch, Star, FileCode2, Trash2, RefreshCw, ExternalLink, Plus, Search, Lock, Github } from "lucide-react";
import { repositories } from "@/lib/mock-data";
import { RepoStatusBadge } from "@/components/repo-status";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { apiFetch, getApiUrl, getToken } from "@/lib/auth";

export const Route = createFileRoute("/app/repositories/")({
  head: () => ({ meta: [{ title: "Repositories — Codex" }, { name: "description", content: "Manage your indexed GitHub repositories." }] }),
  component: RepositoriesPage,
});

function RepositoriesPage() {
  const [open, setOpen] = useState(false);
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  const fetchRepos = async () => {
    try {
      const res = await apiFetch("/repositories");
      const data = await res.json();
      if (data.success && data.repositories) {
        setRepos(data.repositories);
      }
    } catch (err) {
      console.error("Error fetching repositories:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
    const params = new URLSearchParams(window.location.search);
    if (params.get("open_github") === "true") {
      setOpen(true);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleReindex = async (repo: any) => {
    const toastId = toast.loading(`Reindexing repository at "${repo.path}"...`);
    try {
      const response = await apiFetch("/index", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: repo.path }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        toast.success(`Repository "${repo.name}" reindexed successfully!`, { id: toastId });
        fetchRepos();
      } else {
        throw new Error(data.error || "Failed to reindex.");
      }
    } catch (err: any) {
      toast.error(`Reindexing failed: ${err.message || String(err)}`, { id: toastId });
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete indexed data for "${name}"?`)) return;
    const toastId = toast.loading(`Deleting repository "${name}"...`);
    try {
      const response = await apiFetch(`/repositories/${id}`, {
        method: "DELETE"
      });
      const data = await response.json();
      if (response.ok && data.success) {
        toast.success(`Repository "${name}" deleted successfully!`, { id: toastId });
        fetchRepos();
      } else {
        throw new Error(data.error || "Failed to delete.");
      }
    } catch (err: any) {
      toast.error(`Deletion failed: ${err.message || String(err)}`, { id: toastId });
    }
  };

  const filtered = repos.filter((r) => (r.name + r.owner).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Repositories</h1>
          <p className="mt-1 text-sm text-muted-foreground">Index a codebase directory to chat with it.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter" className="pl-9 w-64" />
          </div>
          <AddRepoDialog open={open} setOpen={setOpen} onCompleted={fetchRepos} />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse h-[180px] bg-card border-border" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 border border-dashed border-border rounded-2xl bg-card/20">
          <GitBranch className="h-10 w-10 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium">No repositories found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs text-center">
            {q ? "No repositories match your filter query." : "You haven't indexed any codebase directories yet."}
          </p>
          {!q && (
            <Button onClick={() => setOpen(true)} className="mt-4">
              <Plus className="mr-1.5 h-4 w-4" /> Index a Directory
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <Card key={r.id} className="group relative overflow-hidden transition-all hover:border-primary/40 hover:shadow-glow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-fuchsia-500/10 text-primary">
                      <GitBranch className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{r.owner}</div>
                      <div className="font-semibold">{r.name}</div>
                    </div>
                  </div>
                  <RepoStatusBadge status={r.status} />
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{r.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <Badge variant="outline" className="font-normal">
                    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-primary" /> {r.language}
                  </Badge>
                  <span className="flex items-center gap-1"><FileCode2 className="h-3 w-3" /> {r.files.toLocaleString()} files</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground">Indexed {r.lastIndexed}</span>
                  <div className="flex gap-1 opacity-70 transition-opacity group-hover:opacity-100">
                    <Button variant="ghost" size="icon" onClick={() => handleReindex(r)} title="Reindex repository"><RefreshCw className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(r.id, r.name)} title="Delete index"><Trash2 className="h-4 w-4" /></Button>
                    <Button asChild variant="ghost" size="icon" title="View details">
                      <Link to="/app/repositories/$id" params={{ id: r.id }}><ExternalLink className="h-4 w-4" /></Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground shadow-glow transition-transform hover:scale-105 lg:hidden"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}

const getRepoId = (pathOrUrl: string) => {
  const normalized = pathOrUrl.trim().replace(/\\/g, "/").replace(/\/$/, "");
  const isGitUrl = normalized.startsWith("http://") || 
                   normalized.startsWith("https://") || 
                   normalized.startsWith("git@") || 
                   normalized.includes("github.com");
  if (isGitUrl) {
    let name = normalized.replace(/\.git$/, "").split("/").pop() || "cloned-repo";
    if (name.includes(":")) name = name.split(":").pop() || "cloned-repo";
    return name;
  } else {
    return normalized.split("/").pop() || "cloned-repo";
  }
};

function AddRepoDialog({ open, setOpen, onCompleted }: { open: boolean; setOpen: (v: boolean) => void; onCompleted: () => void }) {
  const [path, setPath] = useState("src");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // GitHub integration states
  const [activeTab, setActiveTab] = useState<"github" | "manual">("github");
  const [gitHubRepos, setGitHubRepos] = useState<any[]>([]);
  const [githubLoading, setGithubLoading] = useState(false);
  const [githubError, setGithubError] = useState<string | null>(null);
  const [githubSearch, setGithubSearch] = useState("");

  const fetchGithubRepos = async () => {
    setGithubLoading(true);
    setGithubError(null);
    try {
      const res = await apiFetch("/auth/github/repos");
      const data = await res.json();
      if (res.ok && data.success) {
        setGitHubRepos(data.repositories || []);
      } else {
        setGithubError(data.error || "Failed to fetch GitHub repositories.");
      }
    } catch (err: any) {
      setGithubError(err.message || "Failed to connect to server.");
    } finally {
      setGithubLoading(false);
    }
  };

  useEffect(() => {
    if (open && activeTab === "github") {
      fetchGithubRepos();
    }
  }, [open, activeTab]);

  const startIndexing = async (targetPath: string) => {
    if (!targetPath.trim()) return;

    setStatus("loading");
    setLogs([`[${new Date().toLocaleTimeString()}] Submitting indexing request...`]);
    setError(null);

    const repoId = getRepoId(targetPath);
    let isFinished = false;

    // Start polling repository logs in DB
    const pollInterval = setInterval(async () => {
      if (isFinished) return;
      try {
        const res = await apiFetch(`/repositories/${repoId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.repository) {
            const repo = data.repository;
            if (repo.logs) {
              setLogs(repo.logs.split("\n"));
            }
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
      } catch (err) {
        // Ignore polling errors
      }
    }, 1000);

    try {
      const response = await apiFetch("/index", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ path: targetPath }),
      });

      const data = await response.json();
      isFinished = true;
      clearInterval(pollInterval);

      // Do one last fetch for logs
      try {
        const finalRes = await apiFetch(`/repositories/${repoId}`);
        if (finalRes.ok) {
          const finalData = await finalRes.json();
          if (finalData.success && finalData.repository && finalData.repository.logs) {
            setLogs(finalData.repository.logs.split("\n"));
          }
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
    } catch (err: any) {
      isFinished = true;
      clearInterval(pollInterval);
      setStatus("error");
      setError(err.message || String(err));
      toast.error(`Indexing request failed: ${err.message || String(err)}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startIndexing(path);
  };

  const handleClose = () => {
    setOpen(false);
    // Reset states after close animation completes
    setTimeout(() => {
      setStatus("idle");
      setLogs([]);
      setError(null);
      setGithubSearch("");
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (status !== "loading") setOpen(v); }}>
      <DialogTrigger asChild>
        <Button><Plus className="mr-1.5 h-4 w-4" /> Add Repository</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl bg-card border-border max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Index a new repository</DialogTitle>
          <DialogDescription>
            Codex will scan the local directory path, generate tree-sitter AST nodes, build graph relations, and compute Gemini embeddings.
          </DialogDescription>
        </DialogHeader>

        {status === "idle" ? (
          <div className="space-y-4 py-2 flex-1 flex flex-col min-h-0">
            {/* Tabs Header */}
            <div className="flex border-b border-border">
              <button
                type="button"
                className={cn(
                  "flex-1 pb-2.5 text-sm font-semibold border-b-2 text-center transition-colors",
                  activeTab === "github"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
                onClick={() => setActiveTab("github")}
              >
                GitHub Account
              </button>
              <button
                type="button"
                className={cn(
                  "flex-1 pb-2.5 text-sm font-semibold border-b-2 text-center transition-colors",
                  activeTab === "manual"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
                onClick={() => setActiveTab("manual")}
              >
                Local / Custom Git URL
              </button>
            </div>

            {/* GitHub Tab Content */}
            {activeTab === "github" && (
              <div className="flex-1 flex flex-col min-h-0 space-y-3">
                {githubLoading && (
                  <div className="flex-1 flex items-center justify-center py-12">
                    <RefreshCw className="h-6 w-6 animate-spin text-primary" />
                    <span className="ml-2 text-sm text-muted-foreground">Loading repositories...</span>
                  </div>
                )}

                {githubError && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 space-y-4">
                    <div className="rounded-full bg-destructive/10 p-3 text-destructive">
                      <Github className="h-6 w-6" />
                    </div>
                    <div className="space-y-1.5 max-w-sm">
                      <h4 className="text-sm font-semibold">GitHub Integration Needed</h4>
                      <p className="text-xs text-muted-foreground leading-normal">
                        {githubError}
                      </p>
                    </div>
                    <Button 
                      type="button" 
                      onClick={() => { window.location.href = getApiUrl(`/auth/github?action=link_repo&token=${getToken() || ""}`); }}
                      className="shadow-glow"
                    >
                      <Github className="mr-2 h-4 w-4" /> Connect GitHub Account
                    </Button>
                  </div>
                )}

                {!githubLoading && !githubError && (
                  <>
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={githubSearch}
                        onChange={(e) => setGithubSearch(e.target.value)}
                        placeholder="Search your GitHub repositories..."
                        className="pl-9"
                      />
                    </div>

                    <div className="flex-1 min-h-[220px] max-h-[350px] overflow-y-auto border border-border rounded-lg bg-background divide-y divide-border pr-1">
                      {gitHubRepos.filter(r => r.name.toLowerCase().includes(githubSearch.toLowerCase())).length === 0 ? (
                        <div className="text-center py-12 text-sm text-muted-foreground">
                          No repositories found.
                        </div>
                      ) : (
                        gitHubRepos
                          .filter(r => r.name.toLowerCase().includes(githubSearch.toLowerCase()))
                          .map((repo) => (
                            <div key={repo.id} className="flex items-center justify-between p-3.5 hover:bg-muted/40 transition-colors">
                              <div className="space-y-1 min-w-0 flex-1 mr-4">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-semibold text-sm truncate">{repo.name}</span>
                                  {repo.private && (
                                    <Badge variant="secondary" className="gap-1 text-[10px] px-1.5 py-0">
                                      <Lock className="h-3 w-3" /> Private
                                    </Badge>
                                  )}
                                  <span className="text-[11px] text-muted-foreground font-mono">{repo.language}</span>
                                </div>
                                <p className="text-xs text-muted-foreground line-clamp-1 break-words leading-normal">
                                  {repo.description || "No description provided."}
                                </p>
                                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                                  <span className="flex items-center gap-0.5"><Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {repo.stars}</span>
                                  <span className="text-muted-foreground font-mono text-[9px] break-all">{repo.fullName}</span>
                                </div>
                              </div>
                              <Button 
                                type="button" 
                                size="sm" 
                                onClick={() => { setPath(repo.htmlUrl); startIndexing(repo.htmlUrl); }}
                              >
                                Import
                              </Button>
                            </div>
                          ))
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Manual / Local Tab Content */}
            {activeTab === "manual" && (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                  <Label htmlFor="path">Local Directory Path or Git URL</Label>
                  <Input 
                    id="path" 
                    placeholder="e.g. src or https://github.com/owner/repo.git" 
                    value={path} 
                    onChange={(e) => setPath(e.target.value)} 
                    required 
                  />
                </div>
                <DialogFooter>
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
                  <Button type="submit">Start indexing</Button>
                </DialogFooter>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-4 py-2 flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between text-sm font-medium">
              <span className="flex items-center gap-2">
                {status === "loading" && <RefreshCw className="h-4 w-4 animate-spin text-primary" />}
                {status === "success" && <span className="h-2 w-2 rounded-full bg-success" />}
                {status === "error" && <span className="h-2 w-2 rounded-full bg-destructive" />}
                <span className="capitalize">{status}...</span>
              </span>
              <span className="font-mono text-xs text-muted-foreground break-all">{path}</span>
            </div>

            {error && (
              <div className="text-xs text-destructive bg-destructive/10 border border-destructive/20 p-3 rounded-lg font-mono">
                Error: {error}
              </div>
            )}

            <div className="flex-1 min-h-[220px] rounded-lg border border-border bg-background p-3 overflow-y-auto font-mono text-[11px] leading-relaxed text-muted-foreground flex flex-col-reverse">
              <div className="flex flex-col">
                {logs.map((l, i) => (
                  <div key={i} className={cn(
                    "whitespace-pre-wrap py-0.5",
                    l.includes("SUCCESS") && "text-success",
                    l.includes("ERROR") && "text-destructive"
                  )}>
                    {l}
                  </div>
                ))}
              </div>
            </div>

            <DialogFooter>
              <Button 
                onClick={handleClose} 
                disabled={status === "loading"}
                className="w-full sm:w-auto"
              >
                Close
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronRight, Folder, File as FileIcon, Star, GitBranch, FileCode2, Clock,
  Download, RefreshCw, Network, Database, FileText, ArrowUpRight, Code2,
  MessagesSquare, ShieldAlert, TestTube2, Wrench, Sparkles
} from "lucide-react";
import { RepoStatusBadge } from "@/components/repo-status";
import { cn } from "@/lib/utils";
import { apiFetch } from "@/lib/auth";

export const Route = createFileRoute("/app/repositories/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Repository — YCode` },
      { name: "description", content: `Explore repository ${params.id}` },
    ],
  }),
  loader: async ({ params }) => {
    try {
      const res = await apiFetch(`/repositories/${params.id}`);
      if (!res.ok) throw notFound();
      const data = await res.json();
      return { repo: data.repository };
    } catch (err) {
      throw notFound();
    }
  },
  component: RepoDetail,
});

function RepoDetail() {
  const { repo } = Route.useLoaderData() as { repo: any };
  const [rawFiles, setRawFiles] = useState<any[]>([]);
  const [fileTreeData, setFileTreeData] = useState<TreeNode[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(true);
  const [activeFilePath, setActiveFilePath] = useState<string | null>(null);
  const [activeFileContent, setActiveFileContent] = useState<string>("");
  const [loadingContent, setLoadingContent] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setLoadingFiles(true);
    apiFetch(`/repositories/${repo.id}/files`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.files) {
          setRawFiles(data.files);
          const tree = buildFileTree(data.files, repo.path);
          setFileTreeData(tree);
        }
      })
      .catch(err => console.error("Error fetching files:", err))
      .finally(() => setLoadingFiles(false));
  }, [repo.id, repo.path]);

  const detectedApiFiles = useMemo(() => {
    return rawFiles.filter(f => {
      const p = (f.filePath || "").replace(/\\/g, "/").toLowerCase();
      const n = (f.name || "").toLowerCase();

      // Schema and database files belong in Database tab, not API routes
      if (p.includes("/schema") || p.includes("/models/") || p.includes("/db/") || n.includes("schema")) {
        return false;
      }

      return p.includes("/routes/") || 
             p.includes("/routes.") ||
             p.includes("/route/") ||
             p.includes("/api/") || 
             p.includes("controller") || 
             p.includes("server") || 
             p.includes("router") ||
             n.includes("route") ||
             n.includes("controller");
    });
  }, [rawFiles]);

  const detectedDbFiles = useMemo(() => {
    return rawFiles.filter(f => {
      const p = (f.filePath || "").replace(/\\/g, "/").toLowerCase();
      const n = (f.name || "").toLowerCase();
      return p.includes("schema") || 
             p.includes("/db/") || 
             p.includes("/models/") || 
             p.includes("mysql") || 
             p.includes("postgres") || 
             p.includes("prisma") || 
             p.includes(".sql") ||
             n.includes("db") ||
             n.includes("schema") ||
             n.includes("model") ||
             n.endsWith(".sql");
    });
  }, [rawFiles]);

  const handleFileClick = async (filePath: string) => {
    setActiveFilePath(filePath);
    setActiveTab("files");
    setLoadingContent(true);
    setActiveFileContent("");

    try {
      const res = await apiFetch(`/file?path=${encodeURIComponent(filePath)}`);
      const data = await res.json();
      if (data.success) {
        setActiveFileContent(data.content);
      } else {
        setActiveFileContent(`Error loading file: ${data.error || "Unknown error"}`);
      }
    } catch (err: any) {
      setActiveFileContent(`Failed to connect to backend: ${err.message || String(err)}`);
    } finally {
      setLoadingContent(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GitBranch className="h-3.5 w-3.5" /> {repo.owner} <ChevronRight className="h-3 w-3" /> <span className="text-foreground">{repo.name}</span>
          </div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">{repo.owner}/{repo.name}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{repo.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <RepoStatusBadge status={repo.status} />
            <Badge variant="outline"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-primary" />{repo.language}</Badge>
            <span className="flex items-center gap-1"><FileCode2 className="h-3 w-3" /> {repo.files.toLocaleString()} files</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {repo.lastIndexed}</span>
          </div>
        </div>

        {/* Quick Action Navigation Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild size="sm" className="gap-1.5 bg-primary text-primary-foreground shadow-glow-sm cursor-pointer">
            <Link to="/app/chat" search={{ repoId: repo.id }}>
              <MessagesSquare className="h-3.5 w-3.5" />
              <span>Ask AI Chat</span>
            </Link>
          </Button>

          <Button asChild variant="outline" size="sm" className="gap-1.5 border-border hover:border-rose-500/40 text-xs cursor-pointer">
            <Link to="/app/security">
              <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />
              <span>Security</span>
            </Link>
          </Button>

          <Button asChild variant="outline" size="sm" className="gap-1.5 border-border hover:border-emerald-500/40 text-xs cursor-pointer">
            <Link to="/app/testing">
              <TestTube2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Testing</span>
            </Link>
          </Button>

          <Button asChild variant="outline" size="sm" className="gap-1.5 border-border hover:border-amber-500/40 text-xs cursor-pointer">
            <Link to="/app/architecture" search={{ repoId: repo.id }}>
              <Code2 className="h-3.5 w-3.5 text-amber-400" />
              <span>Architecture</span>
            </Link>
          </Button>



          <Button asChild variant="outline" size="sm" className="gap-1.5 border-border hover:border-primary/40 text-xs cursor-pointer">
            <Link to="/app/graph" search={{ repoId: repo.id }}>
              <Network className="h-3.5 w-3.5 text-cyan-400" />
              <span>Graph</span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="h-fit">
          <CardContent className="p-3">
            <div className="mb-2 px-2 text-[11px] uppercase tracking-wider text-muted-foreground">Explorer</div>
            {loadingFiles ? (
              <div className="space-y-1.5 p-2">
                <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
                <div className="h-4 bg-muted animate-pulse rounded w-2/3" />
              </div>
            ) : fileTreeData.length > 0 ? (
              <FileTree nodes={fileTreeData} depth={0} onFileClick={handleFileClick} />
            ) : (
              <div className="p-2 text-xs text-muted-foreground">No files indexed for this repository.</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="border-b border-border px-4">
                <TabsList className="h-auto bg-transparent">
                  {["overview", "files", "api", "database"].map((t) => (
                    <TabsTrigger 
                      key={t} 
                      value={t} 
                      className="capitalize data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
                    >
                      {t}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              <TabsContent value="overview" className="p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Files Count", val: repo.files.toLocaleString() },
                    { label: "AST Entities", val: repo.nodes.toLocaleString() },
                    { label: "Graph Relationships", val: repo.edges.toLocaleString() },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-border bg-background/40 p-4">
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                      <div className="mt-1 text-2xl font-semibold">{s.val}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <h3 className="text-sm font-semibold">Summary</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {repo.name} is a local {repo.language} project. Codex has parsed the repository files and built semantic vector embeddings for classes, functions, and key declarations.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="files" className="p-6">
                {activeFilePath ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-mono">{activeFilePath}</span>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => {
                          navigator.clipboard.writeText(activeFileContent);
                          toast.success("Code copied to clipboard!");
                        }}
                      >
                        Copy Code
                      </Button>
                    </div>
                    {loadingContent ? (
                      <div className="space-y-2 p-4">
                        <div className="h-4 bg-muted animate-pulse rounded" />
                        <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
                        <div className="h-4 bg-muted animate-pulse rounded w-4/5" />
                      </div>
                    ) : (
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed border border-border bg-background/80 rounded-xl max-h-[60vh]">
                        <code>{activeFileContent}</code>
                      </pre>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground text-center py-12">
                    Browse files using the explorer on the left. Click a file to preview its code here.
                  </div>
                )}
              </TabsContent>
              <TabsContent value="api" className="p-6">
                {detectedApiFiles.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold flex items-center gap-2">
                          <Network className="h-4 w-4 text-primary" /> Detected API & Route Entrypoints ({detectedApiFiles.length})
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5">Route controllers and API handlers mapped in this repository</p>
                      </div>
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">AST Auto-Detected</Badge>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {detectedApiFiles.map((f) => (
                        <div
                          key={f.id}
                          onClick={() => handleFileClick(f.filePath)}
                          className="flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/20 hover:border-primary/40 hover:bg-muted/40 transition-all cursor-pointer group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="h-7 w-7 rounded-lg bg-primary/10 text-primary grid place-items-center shrink-0">
                              <Code2 className="h-3.5 w-3.5" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-foreground truncate font-mono">{f.name}</div>
                              <div className="text-[10px] text-muted-foreground truncate font-mono">{f.filePath}</div>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                            View <ArrowUpRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 space-y-2 border border-dashed border-border/70 rounded-xl bg-muted/10 p-6">
                    <Network className="h-8 w-8 text-muted-foreground/60 mx-auto" />
                    <div className="text-sm font-semibold text-foreground">No REST API routes explicitly mapped for this codebase</div>
                    <p className="text-xs text-muted-foreground max-w-md mx-auto">
                      Scan through function definitions or component files in the Explorer tab to inspect custom route handlers and internal entrypoints.
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="database" className="p-6">
                {detectedDbFiles.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold flex items-center gap-2">
                          <Database className="h-4 w-4 text-fuchsia-400" /> Database & Schema Files ({detectedDbFiles.length})
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5">Database schemas, ORM configs, and migrations mapped in this repository</p>
                      </div>
                      <Badge variant="outline" className="bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20 text-xs">Schema Auto-Detected</Badge>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {detectedDbFiles.map((f) => (
                        <div
                          key={f.id}
                          onClick={() => handleFileClick(f.filePath)}
                          className="flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/20 hover:border-fuchsia-500/40 hover:bg-muted/40 transition-all cursor-pointer group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="h-7 w-7 rounded-lg bg-fuchsia-500/10 text-fuchsia-400 grid place-items-center shrink-0">
                              <Database className="h-3.5 w-3.5" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-foreground truncate font-mono">{f.name}</div>
                              <div className="text-[10px] text-muted-foreground truncate font-mono">{f.filePath}</div>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                            View <ArrowUpRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 space-y-2 border border-dashed border-border/70 rounded-xl bg-muted/10 p-6">
                    <Database className="h-8 w-8 text-muted-foreground/60 mx-auto" />
                    <div className="text-sm font-semibold text-foreground">No schema files identified</div>
                    <p className="text-xs text-muted-foreground max-w-md mx-auto">
                      Scan libraries or ORM configuration files in the Explorer tab to inspect database definitions.
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

type TreeNode = { name: string; type: "file" | "folder"; id?: string; filePath?: string; children?: TreeNode[] };

function buildFileTree(files: { id: string; name: string; filePath: string }[], repoPath: string): TreeNode[] {
  const root: TreeNode[] = [];
  const normalizedRepoPath = repoPath.replace(/\\/g, "/");
  const repoName = normalizedRepoPath.split("/").pop() || "";
  
  files.forEach(f => {
    const normalizedFilePath = f.filePath.replace(/\\/g, "/");
    let relativePath = normalizedFilePath;
    
    if (normalizedFilePath.startsWith(normalizedRepoPath)) {
      relativePath = normalizedFilePath.substring(normalizedRepoPath.length).replace(/^[/\\]/, "");
    } else {
      const boundary = "/" + repoName + "/";
      const idx = normalizedFilePath.indexOf(boundary);
      if (idx !== -1) {
        relativePath = normalizedFilePath.substring(idx + boundary.length);
      }
    }
    
    const parts = relativePath.split("/");
    let currentLevel = root;
    
    parts.forEach((part, index) => {
      const isLast = index === parts.length - 1;
      let existing = currentLevel.find(item => item.name === part);
      
      if (!existing) {
        existing = {
          name: part,
          type: isLast ? "file" : "folder",
          ...(isLast && { id: f.id, filePath: f.filePath }),
          ...(!isLast && { children: [] })
        };
        currentLevel.push(existing);
      }
      
      if (!isLast && existing.children) {
        currentLevel = existing.children;
      }
    });
  });
  
  const sortTree = (nodes: TreeNode[]) => {
    nodes.sort((a, b) => {
      if (a.type !== b.type) {
        return a.type === "folder" ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
    nodes.forEach(n => {
      if (n.children) sortTree(n.children);
    });
  };
  
  sortTree(root);
  return root;
}

function FileTree({ nodes, depth, onFileClick }: { nodes: TreeNode[]; depth: number; onFileClick: (filePath: string) => void }) {
  return (
    <ul className={cn(depth === 0 ? "space-y-0.5" : "ml-3 border-l border-border pl-2")}>
      {nodes.map((n) => <TreeItem key={n.name} node={n} depth={depth} onFileClick={onFileClick} />)}
    </ul>
  );
}

function TreeItem({ node, depth, onFileClick }: { node: TreeNode; depth: number; onFileClick: (filePath: string) => void }) {
  const [open, setOpen] = useState(depth < 1);
  if (node.type === "folder") {
    return (
      <li>
        <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-xs hover:bg-muted">
          <ChevronRight className={cn("h-3 w-3 text-muted-foreground transition-transform", open && "rotate-90")} />
          <Folder className="h-3.5 w-3.5 text-primary" />
          <span>{node.name}</span>
        </button>
        {open && node.children && <FileTree nodes={node.children as TreeNode[]} depth={depth + 1} onFileClick={onFileClick} />}
      </li>
    );
  }
  return (
    <li>
      <button 
        onClick={() => node.filePath && onFileClick(node.filePath)}
        className="flex w-full items-center gap-1.5 rounded-md px-2 py-1 pl-5 text-left text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <FileIcon className="h-3.5 w-3.5" />
        <span className="font-mono">{node.name}</span>
      </button>
    </li>
  );
}

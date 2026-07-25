import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, Folder, File as FileIcon, Star, GitBranch, FileCode2, Clock, Download, RefreshCw } from "lucide-react";
import { fileTree, repositories } from "@/lib/mock-data";
import { RepoStatusBadge } from "@/components/repo-status";
import { cn } from "@/lib/utils";
import { apiFetch } from "@/lib/auth";

export const Route = createFileRoute("/app/repositories/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Repository — Codex` },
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
          const tree = buildFileTree(data.files, repo.path);
          setFileTreeData(tree);
        }
      })
      .catch(err => console.error("Error fetching files:", err))
      .finally(() => setLoadingFiles(false));
  }, [repo.id, repo.path]);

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
                <div className="space-y-2 font-mono text-xs">
                  <div className="text-sm text-muted-foreground mb-4">No REST API routes explicitly mapped for this local codebase. Scan through functions or components to find entrypoints.</div>
                </div>
              </TabsContent>
              <TabsContent value="database" className="p-6">
                <div className="text-sm text-muted-foreground mb-4">No schema files identified. Scan libraries or ORM config files in files tab to inspect.</div>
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

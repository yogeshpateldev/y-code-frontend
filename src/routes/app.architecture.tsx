import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ShieldCheck, Database, Server, Layers, Cpu, ArrowRight,
  Search, GitBranch, FileCode, Send, RefreshCw, LayoutGrid,
  Network, ZoomIn, ZoomOut, Maximize2, Move, HelpCircle, X,
  ChevronRight, Sparkles, BookOpen, AlertCircle, Loader2
} from "lucide-react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/app/architecture")({
  head: () => ({
    meta: [
      { title: "Architecture — Codex" },
      { name: "description", content: "System architecture overview and module dependency graph." }
    ]
  }),
  component: ArchPage,
});

// Category definition and identification patterns
const flowStages = [
  {
    id: "ui",
    name: "UI / Presentation",
    desc: "React pages, components, views, styles, and layouts",
    icon: LayoutGrid,
    pattern: /(components|views|pages|screens|ui|layouts|styles|css|html|tsx|jsx)/i
  },
  {
    id: "middleware",
    name: "Middleware & Auth",
    desc: "Authentication, sessions, security guards, and request filters",
    icon: ShieldCheck,
    pattern: /(middleware|auth|guard|jwt|session|permission|rate-limit|security)/i
  },
  {
    id: "api",
    name: "Routing & Controllers",
    desc: "API endpoints, server controllers, request routers, and actions",
    icon: Server,
    pattern: /(routes|api|controllers|endpoints|handlers|server\.[jt]s)/i
  },
  {
    id: "services",
    name: "Business Logic",
    desc: "Core business rules, services, utilities, hooks, and helpers",
    icon: Cpu,
    pattern: /(services|logic|utils|helpers|hooks|lib|actions|store)/i
  },
  {
    id: "database",
    name: "Data & Storage",
    desc: "Database access models, ORM schemas, and query engines",
    icon: Database,
    pattern: /(models|db|schema|prisma|migrations|sql|database|sqlite)/i
  }
];

// Color mapping for architectural categories
const categoryColors: Record<string, { bg: string; border: string; text: string; fill: string }> = {
  ui: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-400", fill: "#10b981" },
  middleware: { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-400", fill: "#f59e0b" },
  api: { bg: "bg-fuchsia-500/10", border: "border-fuchsia-500/20", text: "text-fuchsia-400", fill: "#d946ef" },
  services: { bg: "bg-indigo-500/10", border: "border-indigo-500/20", text: "text-indigo-400", fill: "#6366f1" },
  database: { bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-400", fill: "#06b6d4" }
};

// Force-Directed Graph Layout Solver for Folder Nodes
const runFolderLayout = (nodes: any[], edges: any[], width = 800, height = 450) => {
  if (nodes.length === 0) return [];
  
  // Spread nodes out initially
  const layoutNodes = nodes.map((node, i) => {
    const angle = (i / nodes.length) * 2 * Math.PI;
    const r = 80 + Math.random() * 60;
    return {
      ...node,
      x: width / 2 + r * Math.cos(angle),
      y: height / 2 + r * Math.sin(angle),
      vx: 0,
      vy: 0,
    };
  });

  const nodeMap = new Map(layoutNodes.map(n => [n.id, n]));

  // Force parameters
  const idealDistance = 140;
  const repulsionForce = 80000;
  const attractionForce = 0.05;
  const gravity = 0.02;
  const decay = 0.85;
  const iterations = 140;

  for (let step = 0; step < iterations; step++) {
    // 1. Repulsion
    for (let i = 0; i < layoutNodes.length; i++) {
      const n1 = layoutNodes[i];
      for (let j = i + 1; j < layoutNodes.length; j++) {
        const n2 = layoutNodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy + 0.1;
        const dist = Math.sqrt(distSq);
        
        if (dist < 260) {
          const force = repulsionForce / distSq;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          n1.vx -= fx;
          n1.vy -= fy;
          n2.vx += fx;
          n2.vy += fy;
        }
      }
    }

    // 2. Attraction
    for (const edge of edges) {
      const sourceNode = nodeMap.get(edge.source);
      const targetNode = nodeMap.get(edge.target);
      if (sourceNode && targetNode) {
        const dx = targetNode.x - sourceNode.x;
        const dy = targetNode.y - sourceNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.1;
        
        if (dist > idealDistance) {
          const force = (dist - idealDistance) * attractionForce;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          sourceNode.vx += fx;
          sourceNode.vy += fy;
          targetNode.vx -= fx;
          targetNode.vy -= fy;
        }
      }
    }

    // 3. Gravity & Bounds
    for (const node of layoutNodes) {
      const gx = (width / 2 - node.x) * gravity;
      const gy = (height / 2 - node.y) * gravity;
      node.vx += gx;
      node.vy += gy;

      node.x += node.vx;
      node.y += node.vy;

      node.vx *= decay;
      node.vy *= decay;

      node.x = Math.max(40, Math.min(width - 40, node.x));
      node.y = Math.max(40, Math.min(height - 40, node.y));
    }
  }

  return layoutNodes;
};

// Find the common root directory prefix among files to show relative directory paths cleanly
function findCommonPrefix(paths: string[]): string {
  if (paths.length === 0) return "";
  const normalizedPaths = paths.map(p => p.replace(/\\/g, "/"));
  let prefix = normalizedPaths[0];
  
  for (let i = 1; i < normalizedPaths.length; i++) {
    while (!normalizedPaths[i].startsWith(prefix) && prefix.length > 0) {
      const lastSlash = prefix.lastIndexOf("/");
      if (lastSlash === -1) {
        prefix = "";
        break;
      }
      prefix = prefix.substring(0, lastSlash);
    }
  }
  
  if (prefix.length > 0 && !prefix.endsWith("/")) {
    prefix += "/";
  }
  return prefix;
}

// Convert absolute file path to a clean relative folder path
function getRelativeDirName(filePath: string, commonPrefix: string): string {
  const normalized = filePath.replace(/\\/g, "/");
  const relative = normalized.startsWith(commonPrefix)
    ? normalized.substring(commonPrefix.length)
    : normalized;
  
  const parts = relative.split("/");
  if (parts.length <= 1) return ".";
  parts.pop();
  return parts.join("/") || ".";
}

// Custom simple markdown parser
function parseMarkdown(text: string) {
  if (!text) return [<p key="empty" className="text-muted-foreground italic">Select a template or type an architecture question above.</p>];
  
  const lines = text.split("\n");
  let inCodeBlock = false;
  let codeBlockContent: string[] = [];
  let codeLang = "";
  const renderedElements: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        inCodeBlock = false;
        renderedElements.push(
          <pre key={`code-${i}`} className="my-3 overflow-x-auto rounded-xl border border-border bg-slate-900/50 p-4 font-mono text-xs text-foreground leading-relaxed">
            {codeLang && <div className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50 pb-1">{codeLang}</div>}
            <code>{codeBlockContent.join("\n")}</code>
          </pre>
        );
        codeBlockContent = [];
        codeLang = "";
      } else {
        inCodeBlock = true;
        codeLang = line.replace("```", "").trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    if (line.startsWith("# ")) {
      renderedElements.push(<h1 key={i} className="mt-6 mb-3 text-2xl font-extrabold tracking-tight text-foreground border-b border-border/30 pb-2">{line.substring(2)}</h1>);
      continue;
    }
    if (line.startsWith("## ")) {
      renderedElements.push(<h2 key={i} className="mt-5 mb-2 text-xl font-bold tracking-tight text-foreground">{line.substring(3)}</h2>);
      continue;
    }
    if (line.startsWith("### ")) {
      renderedElements.push(<h3 key={i} className="mt-4 mb-2 text-lg font-semibold tracking-tight text-foreground">{line.substring(4)}</h3>);
      continue;
    }

    if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      const content = line.trim().substring(2);
      renderedElements.push(
        <li key={i} className="ml-6 list-disc text-sm text-muted-foreground my-1 leading-relaxed">
          {parseInlineMarkdown(content)}
        </li>
      );
      continue;
    }

    if (line.trim() === "") {
      renderedElements.push(<div key={i} className="h-2" />);
      continue;
    }

    if (line.trim() === "---") {
      renderedElements.push(<hr key={i} className="my-4 border-border" />);
      continue;
    }

    renderedElements.push(<p key={i} className="text-sm text-muted-foreground leading-relaxed my-1">{parseInlineMarkdown(line)}</p>);
  }

  if (inCodeBlock && codeBlockContent.length > 0) {
    renderedElements.push(
      <pre key="code-unclosed-end" className="my-3 overflow-x-auto rounded-xl border border-border bg-slate-900/50 p-4 font-mono text-xs text-foreground leading-relaxed">
        {codeLang && <div className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50 pb-1">{codeLang}</div>}
        <code>{codeBlockContent.join("\n")}</code>
      </pre>
    );
  }

  return renderedElements;
}

function parseInlineMarkdown(text: string): React.ReactNode[] {
  const regex = /(\*\*.*?\*\*|`.*?`)/g;
  const splitParts = text.split(regex);

  return splitParts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-primary font-medium">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

function ArchPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepoId, setSelectedRepoId] = useState<string>("");
  const [reposLoading, setReposLoading] = useState<boolean>(true);
  const [graphLoading, setGraphLoading] = useState<boolean>(false);
  const [rawNodes, setRawNodes] = useState<any[]>([]);
  const [rawEdges, setRawEdges] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Selection states for file browser
  const [activeStage, setActiveStage] = useState<any | null>(null);
  const [selectedFolder, setSelectedFolder] = useState<any | null>(null);
  const [selectedFile, setSelectedFile] = useState<{ name: string; filePath: string } | null>(null);
  const [fileContent, setFileContent] = useState<string>("");
  const [codeLoading, setCodeLoading] = useState<boolean>(false);

  // SVG interactions
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);

  // Q&A states
  const [qaQuery, setQaQuery] = useState<string>("");
  const [qaAnswer, setQaAnswer] = useState<string>("");
  const [qaLoading, setQaLoading] = useState<boolean>(false);

  // Fetch repositories
  useEffect(() => {
    async function fetchRepos() {
      try {
        setReposLoading(true);
        const res = await apiFetch("/repositories");
        const data = await res.json();
        if (data.success && data.repositories) {
          const indexed = data.repositories.filter((r: any) => r.status === "indexed");
          setRepos(indexed);
          if (indexed.length > 0) {
            setSelectedRepoId(indexed[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to load repositories:", err);
        toast.error("Failed to retrieve repository list.");
      } finally {
        setReposLoading(false);
      }
    }
    fetchRepos();
  }, []);

  // Fetch dependency graph
  useEffect(() => {
    if (!selectedRepoId) return;

    async function fetchGraph() {
      try {
        setGraphLoading(true);
        setRawNodes([]);
        setRawEdges([]);
        setActiveStage(null);
        setSelectedFolder(null);
        setSelectedFile(null);
        setFileContent("");
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setQaAnswer("");
        setQaQuery("");

        const res = await apiFetch(`/repositories/${selectedRepoId}/graph`);
        const data = await res.json();
        if (data.success) {
          setRawNodes(data.nodes || []);
          setRawEdges(data.edges || []);
        } else {
          toast.error(data.error || "Failed to load codebase structure.");
        }
      } catch (err) {
        console.error(err);
        toast.error("Error loading repository dependency map.");
      } finally {
        setGraphLoading(false);
      }
    }
    fetchGraph();
  }, [selectedRepoId]);

  // Load selected file content
  useEffect(() => {
    const file = selectedFile;
    if (!file) return;

    async function fetchFile(activeFile: { name: string; filePath: string }) {
      try {
        setCodeLoading(true);
        setFileContent("");
        const res = await apiFetch(`/file?path=${encodeURIComponent(activeFile.filePath)}`);
        const data = await res.json();
        if (data.success) {
          setFileContent(data.content || "");
        } else {
          setFileContent("Failed to load content for file: " + activeFile.name);
        }
      } catch (err) {
        console.error(err);
        setFileContent("Error reading file content.");
      } finally {
        setCodeLoading(false);
      }
    }
    fetchFile(file);
  }, [selectedFile]);

  // Compile directory-level folder graph, structures & matching files
  const analysisResult = useMemo(() => {
    if (rawNodes.length === 0) {
      return {
        commonPrefix: "",
        folders: [],
        folderEdges: [],
        categorizedFiles: { ui: [], middleware: [], api: [], services: [], database: [] },
        architecturePattern: "Parsing codebase...",
        metrics: { entryPoints: 0, middleware: 0, logic: 0, dataAccess: 0, ui: 0 }
      };
    }

    const fileNodes = rawNodes.filter(n => n.type === "file");
    const filePaths = fileNodes.map(n => n.filePath);
    const commonPrefix = findCommonPrefix(filePaths);

    // Group files by relative folder
    const dirGroups: Record<string, any[]> = {};
    fileNodes.forEach(node => {
      const relDir = getRelativeDirName(node.filePath, commonPrefix);
      if (!dirGroups[relDir]) dirGroups[relDir] = [];
      dirGroups[relDir].push(node);
    });

    // Match files to architectural flow stages
    const categorizedFiles: Record<string, any[]> = {
      ui: [],
      middleware: [],
      api: [],
      services: [],
      database: []
    };

    fileNodes.forEach(node => {
      const pathStr = node.filePath.replace(/\\/g, "/");
      let matched = false;

      // Classify database files
      if (flowStages[4].pattern.test(pathStr)) {
        categorizedFiles.database.push(node);
        matched = true;
      }
      // Classify middleware & auth
      else if (flowStages[1].pattern.test(pathStr)) {
        categorizedFiles.middleware.push(node);
        matched = true;
      }
      // Classify API routes/controllers
      else if (flowStages[2].pattern.test(pathStr)) {
        categorizedFiles.api.push(node);
        matched = true;
      }
      // Classify UI layouts/views
      else if (flowStages[0].pattern.test(pathStr)) {
        categorizedFiles.ui.push(node);
        matched = true;
      }
      // Fallback services & logic
      else {
        categorizedFiles.services.push(node);
      }
    });

    // Helper to identify the dominant category inside a folder
    const getFolderCategory = (files: any[]) => {
      const counts = { ui: 0, middleware: 0, api: 0, services: 0, database: 0 };
      files.forEach(f => {
        const pathStr = f.filePath.replace(/\\/g, "/");
        if (flowStages[4].pattern.test(pathStr)) counts.database++;
        else if (flowStages[1].pattern.test(pathStr)) counts.middleware++;
        else if (flowStages[2].pattern.test(pathStr)) counts.api++;
        else if (flowStages[0].pattern.test(pathStr)) counts.ui++;
        else counts.services++;
      });

      let maxCat = "services";
      let maxVal = -1;
      Object.entries(counts).forEach(([cat, count]) => {
        if (count > maxVal) {
          maxVal = count;
          maxCat = cat;
        }
      });
      return maxCat;
    };

    // Construct folder nodes
    const folders = Object.entries(dirGroups).map(([dirPath, files]) => {
      const category = getFolderCategory(files);
      return {
        id: dirPath,
        name: dirPath === "." ? "root" : dirPath.split("/").pop() || dirPath,
        path: dirPath,
        fileCount: files.length,
        category,
        files
      };
    });

    // Mapping files to directories for resolving edge mapping
    const fileToDirMap = new Map<string, string>();
    fileNodes.forEach(node => {
      const relDir = getRelativeDirName(node.filePath, commonPrefix);
      fileToDirMap.set(node.id, relDir);
    });

    // Create folder-to-folder edges based on file imports
    const folderEdgesMap = new Map<string, { source: string; target: string; weight: number }>();
    rawEdges.forEach(edge => {
      const srcDir = fileToDirMap.get(edge.source);
      const destDir = fileToDirMap.get(edge.target);

      if (srcDir && destDir && srcDir !== destDir) {
        const key = `${srcDir}->${destDir}`;
        if (folderEdgesMap.has(key)) {
          folderEdgesMap.get(key)!.weight += 1;
        } else {
          folderEdgesMap.set(key, { source: srcDir, target: destDir, weight: 1 });
        }
      }
    });
    const folderEdges = Array.from(folderEdgesMap.values());

    // Heuristic Pattern Detection
    let pattern = "Modular Structure";
    const dirNames = folders.map(f => f.name.toLowerCase());
    
    const hasMonorepo = dirNames.includes("packages") || dirNames.includes("apps");
    const hasMVC = dirNames.includes("controllers") || dirNames.includes("models") || dirNames.includes("views");
    const hasSPA = categorizedFiles.ui.length > fileNodes.length * 0.6;
    const hasAPI = categorizedFiles.api.length > 3;

    if (hasMonorepo) {
      pattern = "Monorepo / Workspace Architecture";
    } else if (hasMVC) {
      pattern = "Model-View-Controller (MVC) Tiered";
    } else if (hasSPA && !hasAPI) {
      pattern = "Component-Based Client-Side SPA";
    } else if (hasAPI && categorizedFiles.services.length > 0) {
      pattern = "Layered API Service (Route-Service-Repository)";
    } else if (fileNodes.length > 0) {
      pattern = "Component-Based Modular Framework";
    }

    return {
      commonPrefix,
      folders,
      folderEdges,
      categorizedFiles,
      architecturePattern: pattern,
      metrics: {
        entryPoints: categorizedFiles.api.length,
        middleware: categorizedFiles.middleware.length,
        logic: categorizedFiles.services.length,
        dataAccess: categorizedFiles.database.length,
        ui: categorizedFiles.ui.length
      }
    };
  }, [rawNodes, rawEdges]);

  // Position nodes for folder layout
  const [folderNodesState, setFolderNodesState] = useState<any[]>([]);
  useEffect(() => {
    if (analysisResult.folders.length > 0) {
      const width = 850;
      const height = 440;
      const positioned = runFolderLayout(analysisResult.folders, analysisResult.folderEdges, width, height);
      setFolderNodesState(positioned);
    } else {
      setFolderNodesState([]);
    }
  }, [analysisResult.folders, analysisResult.folderEdges, activeTab]);

  // SVG Pan & Drag functions
  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === "svg" || target.id === "canvas-bg") {
      setIsDragging(true);
      dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (draggedNodeId) {
      const svgRect = svgRef.current?.getBoundingClientRect();
      if (svgRect) {
        const mouseX = (e.clientX - svgRect.left - pan.x) / zoom;
        const mouseY = (e.clientY - svgRect.top - pan.y) / zoom;
        setFolderNodesState(prev => prev.map(n =>
          n.id === draggedNodeId ? { ...n, x: mouseX, y: mouseY } : n
        ));
      }
    } else if (isDragging) {
      setPan({
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDraggedNodeId(null);
  };

  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    setDraggedNodeId(nodeId);
  };

  const handleZoom = (factor: number) => {
    setZoom(z => Math.max(0.4, Math.min(2.5, z * factor)));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedFolder(null);
    if (analysisResult.folders.length > 0) {
      const positioned = runFolderLayout(analysisResult.folders, analysisResult.folderEdges, 850, 440);
      setFolderNodesState(positioned);
    }
  };

  // Submit Architecture QA
  const handleQaSubmit = async (queryText?: string) => {
    const finalQuery = queryText || qaQuery;
    if (!finalQuery.trim() || !selectedRepoId) return;

    try {
      setQaLoading(true);
      setQaAnswer("");
      if (!queryText) setQaQuery("");
      
      const res = await apiFetch("/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: finalQuery, repoId: selectedRepoId })
      });
      const data = await res.json();
      if (data.success && data.answer) {
        setQaAnswer(data.answer);
      } else {
        toast.error(data.error || "Failed to retrieve architectural advice.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error communicating with AI engine.");
    } finally {
      setQaLoading(false);
    }
  };

  const activeRepoName = repos.find(r => r.id === selectedRepoId)?.name || "Codebase";

  if (reposLoading) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Retrieving codebase architectures...</p>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="mx-auto max-w-xl p-6 text-center space-y-4 mt-20">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-500/10 text-amber-500 mx-auto ring-1 ring-amber-500/20">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold">No indexed codebases found</h2>
        <p className="text-sm text-muted-foreground">
          You must index at least one repository to analyze its architecture system.
        </p>
        <Button asChild className="mt-4">
          <Link to="/app/repositories">Index a Repository</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      {/* Top Header & Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground/70 bg-clip-text text-transparent">
            System Architecture
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore layers, module boundaries, and folder dependency structures.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Active Repository</span>
          <Select value={selectedRepoId} onValueChange={setSelectedRepoId}>
            <SelectTrigger className="w-56 bg-card border-border hover:border-primary/30 transition-all font-medium">
              <SelectValue placeholder="Choose repo" />
            </SelectTrigger>
            <SelectContent>
              {repos.map(r => (
                <SelectItem key={r.id} value={r.id} className="cursor-pointer">
                  {r.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {graphLoading ? (
        <div className="flex h-[55vh] flex-col items-center justify-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Analyzing repository layout...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Tabs Workspace Selector */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-fit grid-cols-3 bg-muted/60 p-1 rounded-xl mb-4">
              <TabsTrigger value="overview" className="rounded-lg px-4 py-2 text-xs font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                <LayoutGrid className="mr-2 h-3.5 w-3.5" /> Overview
              </TabsTrigger>
              <TabsTrigger value="dependencies" className="rounded-lg px-4 py-2 text-xs font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                <Network className="mr-2 h-3.5 w-3.5" /> Folder Relationships
              </TabsTrigger>
              <TabsTrigger value="qa" className="rounded-lg px-4 py-2 text-xs font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm">
                <Sparkles className="mr-2 h-3.5 w-3.5" /> Architecture QA
              </TabsTrigger>
            </TabsList>

            {/* OVERVIEW TAB */}
            <TabsContent value="overview" className="space-y-6 mt-0">
              {/* Pattern & Stats Cards */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="md:col-span-2 overflow-hidden border border-border/80 bg-gradient-to-br from-card to-card/50 shadow-sm relative group hover:border-primary/20 transition-all">
                  <div className="absolute top-0 right-0 p-8 opacity-5 text-primary pointer-events-none">
                    <BookOpen className="h-28 w-28" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-amber-500" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-500">Auto-Detected Pattern</span>
                    </div>
                    <CardTitle className="text-2xl font-bold mt-1 text-foreground">
                      {analysisResult.architecturePattern}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    This codebase demonstrates a <code className="text-foreground font-semibold">{analysisResult.architecturePattern}</code> system structure. We analyzed all directory groupings and import links to structure this schematic request lifecycle and module boundary map.
                  </CardContent>
                </Card>

                <Card className="border border-border/80 bg-card shadow-sm hover:border-primary/20 transition-all">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">Architectural Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-3 mt-1">
                    <div className="rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center">
                      <div className="text-lg font-bold text-foreground">{analysisResult.metrics.entryPoints}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Entry Points</div>
                    </div>
                    <div className="rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center">
                      <div className="text-lg font-bold text-foreground">{analysisResult.metrics.middleware}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Middlewares</div>
                    </div>
                    <div className="rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center">
                      <div className="text-lg font-bold text-foreground">{analysisResult.metrics.logic}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Logic Files</div>
                    </div>
                    <div className="rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center">
                      <div className="text-lg font-bold text-foreground">{analysisResult.metrics.dataAccess}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Data Access</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Dynamic Request Flow Visualizer */}
              <Card className="border border-border/80 bg-card shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Request Processing Pipeline</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Click any layer in the request flow to inspect the matching codebase files.
                  </p>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="flex flex-col lg:flex-row items-stretch justify-between gap-4 lg:gap-2">
                    {flowStages.map((stage, i) => {
                      const fileCount = analysisResult.categorizedFiles[stage.id]?.length || 0;
                      const activeColor = categoryColors[stage.id];
                      
                      return (
                        <div key={stage.id} className="flex flex-col lg:flex-row items-center flex-1 gap-2">
                          <button
                            onClick={() => {
                              setActiveStage({
                                ...stage,
                                files: analysisResult.categorizedFiles[stage.id] || []
                              });
                            }}
                            className={`w-full text-left rounded-xl border p-4 transition-all hover:shadow-md ${
                              activeColor.bg
                            } ${activeColor.border} hover:border-primary/50 relative overflow-hidden group flex flex-col justify-between h-36`}
                          >
                            <div className="flex items-start justify-between">
                              <div className={`p-2 rounded-lg bg-background/80 ${activeColor.text}`}>
                                <stage.icon className="h-5 w-5" />
                              </div>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-background border ${activeColor.border} ${activeColor.text}`}>
                                {fileCount} {fileCount === 1 ? "file" : "files"}
                              </span>
                            </div>
                            <div>
                              <div className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">{stage.name}</div>
                              <p className="text-[11px] text-muted-foreground leading-tight mt-1 line-clamp-2">{stage.desc}</p>
                            </div>
                          </button>
                          
                          {i < flowStages.length - 1 && (
                            <div className="flex items-center justify-center py-2 lg:py-0 lg:px-1">
                              <ArrowRight className="h-5 w-5 text-muted-foreground/40 rotate-90 lg:rotate-0" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Detected Module Folder Cards */}
              <div>
                <h2 className="mb-4 text-lg font-bold text-foreground">Detected Code Modules</h2>
                {analysisResult.folders.length === 0 ? (
                  <div className="text-center p-8 border border-dashed border-border rounded-xl text-muted-foreground text-sm">
                    No folders detected in code structure index.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {analysisResult.folders.map(f => {
                      const color = categoryColors[f.category] || categoryColors.services;
                      return (
                        <Card key={f.id} className="transition-all hover:border-primary/40 hover:shadow-glow bg-card hover:-translate-y-0.5 duration-200">
                          <CardContent className="p-5 flex flex-col justify-between h-full min-h-[140px]">
                            <div>
                              <div className="flex items-center justify-between">
                                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${color.bg} ${color.text} border ${color.border}`}>
                                  {f.category}
                                </span>
                                <span className="text-xs text-muted-foreground">{f.fileCount} {f.fileCount === 1 ? "file" : "files"}</span>
                              </div>
                              <div className="font-bold text-foreground text-base mt-2.5 truncate" title={f.path}>
                                {f.name === "root" ? "root (/) " : f.name}
                              </div>
                              <p className="text-xs text-muted-foreground mt-1 truncate" title={f.path}>
                                {f.path === "." ? "./" : f.path}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-border/40 flex justify-between items-center">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-7 text-xs px-2 -ml-2 text-primary hover:text-primary/80 hover:bg-transparent"
                                onClick={() => setSelectedFolder(f)}
                              >
                                View Folder Files <ChevronRight className="ml-1 h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* DEPENDENCY TAB */}
            <TabsContent value="dependencies" className="space-y-4 mt-0">
              <Card className="border border-border/80 bg-card overflow-hidden">
                <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle className="text-lg font-bold">Folder Dependency Map</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Draggable network map of folders. Directed lines show file imports between directories.
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleZoom(1.2)} title="Zoom In"><ZoomIn className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleZoom(0.85)} title="Zoom Out"><ZoomOut className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={resetView} title="Reset View"><RefreshCw className="h-4 w-4" /></Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0 border-t border-border/40 relative bg-slate-950/20">
                  
                  {folderNodesState.length === 0 ? (
                    <div className="flex h-[450px] items-center justify-center text-muted-foreground text-sm">
                      No folders to display.
                    </div>
                  ) : (
                    <svg
                      ref={svgRef}
                      className="w-full h-[450px] cursor-grab active:cursor-grabbing select-none"
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                      onMouseLeave={handleMouseUp}
                    >
                      <defs>
                        <marker
                          id="arrowhead"
                          viewBox="0 0 10 10"
                          refX="22"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted-foreground)" opacity="0.4" />
                        </marker>
                      </defs>

                      {/* Canvas background for pan tracking */}
                      <rect id="canvas-bg" width="100%" height="100%" fill="transparent" />

                      {/* Draggable container group with zoom/pan transform */}
                      <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                        {/* Dependency Links */}
                        {analysisResult.folderEdges.map((edge, idx) => {
                          const srcNode = folderNodesState.find(n => n.id === edge.source);
                          const targetNode = folderNodesState.find(n => n.id === edge.target);

                          if (!srcNode || !targetNode) return null;

                          // Compute link line
                          const isHighlighted = selectedFolder && (selectedFolder.id === edge.source || selectedFolder.id === edge.target);

                          return (
                            <g key={`link-${idx}`}>
                              <line
                                x1={srcNode.x}
                                y1={srcNode.y}
                                x2={targetNode.x}
                                y2={targetNode.y}
                                stroke={isHighlighted ? "var(--primary)" : "var(--muted-foreground)"}
                                strokeOpacity={isHighlighted ? "0.8" : "0.15"}
                                strokeWidth={isHighlighted ? 2.5 : Math.min(4, 1 + edge.weight * 0.5)}
                                markerEnd="url(#arrowhead)"
                                className="transition-all duration-300"
                              />
                            </g>
                          );
                        })}

                        {/* Folder Nodes */}
                        {folderNodesState.map(node => {
                          const radius = Math.max(12, Math.min(30, Math.sqrt(node.fileCount) * 4.5 + 8));
                          const color = categoryColors[node.category] || categoryColors.services;
                          const isSelected = selectedFolder && selectedFolder.id === node.id;

                          return (
                            <g
                              key={node.id}
                              transform={`translate(${node.x}, ${node.y})`}
                              className="cursor-pointer group"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedFolder(node);
                              }}
                              onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                            >
                              <circle
                                r={radius}
                                fill={color.fill}
                                fillOpacity={isSelected ? "0.3" : "0.12"}
                                stroke={color.fill}
                                strokeWidth={isSelected ? 3.5 : 2}
                                className="transition-all duration-200 group-hover:fill-opacity-25"
                              />
                              <circle
                                r={4}
                                fill={color.fill}
                              />
                              <text
                                dy={radius + 15}
                                textAnchor="middle"
                                className="text-[10px] font-bold fill-foreground select-none"
                              >
                                {node.name}
                              </text>
                              <text
                                dy={radius + 25}
                                textAnchor="middle"
                                className="text-[8px] font-medium fill-muted-foreground select-none opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                {node.fileCount} files
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    </svg>
                  )}

                  {/* SVG Instruction Overlay */}
                  <div className="absolute bottom-3 left-3 bg-background/85 border border-border/50 rounded-lg px-2.5 py-1.5 text-[10px] text-muted-foreground leading-tight pointer-events-none flex items-center gap-1.5 shadow-sm">
                    <Move className="h-3 w-3" /> Drag background to Pan • Click nodes to view Details • Scroll to Zoom
                  </div>
                </CardContent>
              </Card>

              {/* Selected Node Details Pane */}
              {selectedFolder && (
                <Card className="border border-primary/20 bg-card/60 shadow-md transition-all">
                  <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={`font-semibold ${categoryColors[selectedFolder.category]?.bg} ${categoryColors[selectedFolder.category]?.text} ${categoryColors[selectedFolder.category]?.border}`}>
                          {selectedFolder.category} Layer
                        </Badge>
                        <span className="text-xs text-muted-foreground">{selectedFolder.fileCount} files</span>
                      </div>
                      <CardTitle className="text-lg font-bold mt-1 text-foreground">
                        {selectedFolder.path === "." ? "root (/)" : selectedFolder.path}
                      </CardTitle>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => setSelectedFolder(null)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Folder Imports & Calls</h4>
                        <div className="text-xs space-y-1.5 text-muted-foreground">
                          {/* List directories this folder depends on */}
                          {analysisResult.folderEdges.filter(e => e.source === selectedFolder.id).length === 0 ? (
                            <div className="italic text-[11px] text-muted-foreground/60">No external folder imports.</div>
                          ) : (
                            <div className="flex flex-wrap gap-1.5">
                              <span className="text-[10px] uppercase font-bold mr-1">Depends on:</span>
                              {analysisResult.folderEdges
                                .filter(e => e.source === selectedFolder.id)
                                .map(e => (
                                  <Badge key={e.target} variant="secondary" className="font-medium text-[10px] cursor-pointer hover:bg-secondary/80" onClick={() => {
                                    const next = folderNodesState.find(n => n.id === e.target);
                                    if (next) setSelectedFolder(next);
                                  }}>
                                    {e.target === "." ? "root" : e.target.split("/").pop()} ({e.weight})
                                  </Badge>
                                ))}
                            </div>
                          )}

                          {/* List directories that import this folder */}
                          {analysisResult.folderEdges.filter(e => e.target === selectedFolder.id).length === 0 ? (
                            <div className="italic text-[11px] text-muted-foreground/60 mt-1">Not imported by other local folders.</div>
                          ) : (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              <span className="text-[10px] uppercase font-bold mr-1">Imported by:</span>
                              {analysisResult.folderEdges
                                .filter(e => e.target === selectedFolder.id)
                                .map(e => (
                                  <Badge key={e.source} variant="secondary" className="font-medium text-[10px] cursor-pointer hover:bg-secondary/80" onClick={() => {
                                    const next = folderNodesState.find(n => n.id === e.source);
                                    if (next) setSelectedFolder(next);
                                  }}>
                                    {e.source === "." ? "root" : e.source.split("/").pop()} ({e.weight})
                                  </Badge>
                                ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Files inside {selectedFolder.name}</h4>
                        <ScrollArea className="h-32 border border-border/40 rounded-lg p-2 bg-muted/20">
                          <div className="space-y-1">
                            {selectedFolder.files.map((file: any) => (
                              <button
                                key={file.id}
                                onClick={() => setSelectedFile({ name: file.name, filePath: file.filePath })}
                                className="w-full text-left px-2 py-1.5 text-xs text-muted-foreground hover:text-primary hover:bg-muted/60 rounded flex items-center gap-2 truncate transition-colors"
                              >
                                <FileCode className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                                <span className="truncate">{file.name}</span>
                              </button>
                            ))}
                          </div>
                        </ScrollArea>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* QA TAB */}
            <TabsContent value="qa" className="space-y-4 mt-0">
              <div className="grid gap-5 md:grid-cols-3">
                {/* Templates column */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">Architectural Templates</h3>
                  <div className="grid gap-2">
                    <button
                      onClick={() => handleQaSubmit("Explain the directory layout of this repository and where the main entry points, database logic, and UI files are located.")}
                      className="text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group"
                    >
                      <div className="flex items-center gap-1.5 text-primary mb-1">
                        <LayoutGrid className="h-3.5 w-3.5" />
                        <span>Codebase Layout</span>
                      </div>
                      <span className="text-muted-foreground font-normal">Explain the high-level folder setup and structural modules.</span>
                    </button>

                    <button
                      onClick={() => handleQaSubmit("Explain the request processing lifecycle in this project. How does a request flow from a client interaction or API call down to the database and back?")}
                      className="text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group"
                    >
                      <div className="flex items-center gap-1.5 text-primary mb-1">
                        <ArrowRight className="h-3.5 w-3.5" />
                        <span>Request Flow</span>
                      </div>
                      <span className="text-muted-foreground font-normal">Understand the operational data paths from UI to database.</span>
                    </button>

                    <button
                      onClick={() => handleQaSubmit("How does authentication work in this codebase? Where are the security models, routes, or middlewares configured?")}
                      className="text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group"
                    >
                      <div className="flex items-center gap-1.5 text-primary mb-1">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>Auth & Security</span>
                      </div>
                      <span className="text-muted-foreground font-normal">Look into token middleware, logins, and API permissions.</span>
                    </button>

                    <button
                      onClick={() => handleQaSubmit("What databases, ORMs, and schemas are defined in this repository? Summarize the schema structures and relationships.")}
                      className="text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group"
                    >
                      <div className="flex items-center gap-1.5 text-primary mb-1">
                        <Database className="h-3.5 w-3.5" />
                        <span>Schema & Models</span>
                      </div>
                      <span className="text-muted-foreground font-normal">Summary of relational tables, entities, or DB integrations.</span>
                    </button>
                  </div>
                </div>

                {/* Question & Answer Box */}
                <div className="md:col-span-2 space-y-4">
                  <Card className="border border-border/80 bg-card h-full flex flex-col justify-between shadow-sm">
                    <CardHeader className="pb-3 border-b border-border/40">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <CardTitle className="text-base font-bold">Architecture QA Assistant</CardTitle>
                      </div>
                    </CardHeader>

                    {/* Scrollable conversation pane */}
                    <div className="p-5 flex-1 min-h-[300px] overflow-y-auto max-h-[420px] bg-slate-950/5">
                      {qaLoading ? (
                        <div className="flex h-full flex-col items-center justify-center gap-2 py-16">
                          <Loader2 className="h-7 w-7 animate-spin text-primary" />
                          <p className="text-xs text-muted-foreground italic">Analyzing architecture and fetching patterns...</p>
                        </div>
                      ) : qaAnswer ? (
                        <div className="space-y-4">
                          <div className="rounded-xl border border-border/60 bg-muted/30 p-4 leading-relaxed prose prose-sm prose-invert max-w-none text-left">
                            {parseMarkdown(qaAnswer)}
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center text-center p-8 border border-dashed border-border rounded-xl">
                          <HelpCircle className="h-8 w-8 text-muted-foreground mb-2" />
                          <h4 className="text-sm font-bold text-foreground">Ask anything about the system architecture</h4>
                          <p className="text-xs text-muted-foreground max-w-xs mt-1">
                            Click one of the templates on the left or type your own question below.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="p-4 border-t border-border/40 bg-muted/10">
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleQaSubmit();
                        }}
                        className="flex gap-2"
                      >
                        <Input
                          placeholder={`Ask about ${activeRepoName}'s structures...`}
                          value={qaQuery}
                          onChange={(e) => setQaQuery(e.target.value)}
                          className="bg-card border-border pr-10 text-xs"
                          disabled={qaLoading}
                        />
                        <Button type="submit" disabled={qaLoading || !qaQuery.trim()} size="icon" className="shrink-0 rounded-lg">
                          <Send className="h-4 w-4" />
                        </Button>
                      </form>
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Slide Drawer for Active Pipeline Stage */}
      <Sheet open={activeStage !== null} onOpenChange={(open) => { if (!open) setActiveStage(null); }}>
        {activeStage && (
          <SheetContent className="sm:max-w-lg border-l border-border/80 bg-background/95 backdrop-blur-md flex flex-col h-full shadow-2xl p-6">
            <SheetHeader className="pb-4 border-b border-border/40">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={`font-semibold ${categoryColors[activeStage.id]?.bg} ${categoryColors[activeStage.id]?.text} ${categoryColors[activeStage.id]?.border}`}>
                  Layer {flowStages.findIndex(s => s.id === activeStage.id) + 1}
                </Badge>
              </div>
              <SheetTitle className="text-xl font-bold mt-2 text-foreground">{activeStage.name}</SheetTitle>
              <SheetDescription className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {activeStage.desc}
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 py-4 flex flex-col space-y-4 min-h-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Matching Code Files ({activeStage.files.length})</h4>
              
              {activeStage.files.length === 0 ? (
                <div className="flex-1 flex items-center justify-center border border-dashed border-border/60 rounded-xl p-8 text-muted-foreground text-xs italic">
                  No files matched the stage classification filter.
                </div>
              ) : (
                <ScrollArea className="flex-1 border border-border/40 rounded-xl p-2 bg-muted/10">
                  <div className="space-y-1">
                    {activeStage.files.map((file: any) => (
                      <button
                        key={file.id}
                        onClick={() => setSelectedFile({ name: file.name, filePath: file.filePath })}
                        className="w-full text-left px-3 py-2 text-xs text-muted-foreground hover:text-primary hover:bg-muted/60 rounded-lg flex items-center justify-between gap-2 transition-all"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileCode className="h-4 w-4 shrink-0 text-muted-foreground" />
                          <span className="font-medium text-foreground/80 truncate">{file.name}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground shrink-0 uppercase">View Code</span>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </div>
          </SheetContent>
        )}
      </Sheet>

      {/* Code Viewer Panel (Triggered by selecting a file) */}
      <Sheet open={selectedFile !== null} onOpenChange={(open) => { if (!open) setSelectedFile(null); }}>
        {selectedFile && (
          <SheetContent className="sm:max-w-2xl border-l border-border/80 bg-background/95 backdrop-blur-md flex flex-col h-full shadow-2xl p-6">
            <SheetHeader className="pb-4 border-b border-border/40">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCode className="h-5 w-5 text-primary" />
                  <SheetTitle className="text-base font-bold text-foreground truncate max-w-xs md:max-w-md" title={selectedFile.filePath}>
                    {selectedFile.name}
                  </SheetTitle>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground truncate" title={selectedFile.filePath}>
                {selectedFile.filePath}
              </p>
            </SheetHeader>

            <div className="flex-1 py-4 flex flex-col min-h-0 relative">
              {codeLoading ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 py-20">
                  <Loader2 className="h-7 w-7 animate-spin text-primary" />
                  <p className="text-xs text-muted-foreground italic">Fetching file content...</p>
                </div>
              ) : (
                <ScrollArea className="flex-1 border border-border/50 rounded-xl bg-slate-950/90 text-slate-100 p-4 font-mono text-xs overflow-auto max-h-[70vh] shadow-inner">
                  <pre className="flex min-w-full">
                    <div className="select-none text-slate-600 text-right pr-4 border-r border-slate-800 mr-4 shrink-0">
                      {fileContent.split("\n").map((_, idx) => (
                        <div key={idx} className="h-4 leading-4">{idx + 1}</div>
                      ))}
                    </div>
                    <code className="text-left leading-4 block shrink-0 whitespace-pre">{fileContent || "/* Empty File /*"}</code>
                  </pre>
                </ScrollArea>
              )}
            </div>
          </SheetContent>
        )}
      </Sheet>
    </div>
  );
}

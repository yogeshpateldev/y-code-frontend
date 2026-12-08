import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  ZoomIn, ZoomOut, Maximize2, Network, Loader2, AlertCircle,
  FileCode, Cpu, Layers, Box, HelpCircle, Search, Terminal,
  ArrowRight, ArrowLeft, Eye, Compass, RefreshCw, ShieldCheck,
  Database, Server, Split, Move, Focus, Sparkles, Filter, X
} from "lucide-react";
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/graph")({
  head: () => ({
    meta: [
      { title: "Dependency Graph & Visual Topology — YCode" },
      { name: "description", content: "Interactive, high-fidelity visual dependency graph with draggable physics, hierarchical DAG, and cluster hulls." }
    ]
  }),
  component: GraphPage,
});

// Domain classification for cluster hulls and module badges
const getModuleCategory = (filePath: string): string => {
  const p = (filePath || "").toLowerCase();
  if (p.includes("component") || p.includes("ui/") || p.includes("view") || p.includes("frontend") || p.includes("page") || p.endsWith(".tsx") || p.endsWith(".jsx")) {
    if (p.includes("route") || p.includes("routes/")) return "api";
    return "ui";
  }
  if (p.includes("route") || p.includes("controller") || p.includes("api/")) return "api";
  if (p.includes("middleware") || p.includes("auth") || p.includes("guard") || p.includes("security")) return "middleware";
  if (p.includes("service") || p.includes("indexer") || p.includes("retriever") || p.includes("core") || p.includes("lib") || p.includes("engine") || p.includes("qa")) return "services";
  if (p.includes("db") || p.includes("model") || p.includes("schema") || p.includes("prisma") || p.includes("entity") || p.includes("migration")) return "database";
  return "utils";
};

const moduleMeta: Record<string, { title: string; color: string; stroke: string; fill: string; icon: any }> = {
  ui: { title: "Frontend & UI", color: "text-indigo-400", stroke: "#6366f1", fill: "rgba(99, 102, 241, 0.08)", icon: Layers },
  middleware: { title: "Middleware & Auth", color: "text-amber-400", stroke: "#f59e0b", fill: "rgba(245, 158, 11, 0.08)", icon: ShieldCheck },
  api: { title: "API Routes & Endpoints", color: "text-emerald-400", stroke: "#10b981", fill: "rgba(16, 185, 129, 0.08)", icon: Server },
  services: { title: "Core Services & Logic", color: "text-purple-400", stroke: "#a855f7", fill: "rgba(168, 85, 247, 0.08)", icon: Cpu },
  database: { title: "Database & Models", color: "text-cyan-400", stroke: "#06b6d4", fill: "rgba(6, 182, 212, 0.08)", icon: Database },
  utils: { title: "Utilities & Helpers", color: "text-zinc-400", stroke: "#71717a", fill: "rgba(113, 113, 122, 0.08)", icon: Box },
};

const typeColors: Record<string, string> = {
  file: "#6366f1",
  function: "#10b981",
  class: "#f43f5e",
  interface: "#06b6d4",
  module: "#8b5cf6"
};

const TypeIcon = ({ type, className = "h-4 w-4" }: { type: string; className?: string }) => {
  switch (type) {
    case "file": return <FileCode className={cn(className, "text-indigo-400")} />;
    case "function": case "method": return <Cpu className={cn(className, "text-emerald-400")} />;
    case "class": return <Layers className={cn(className, "text-rose-400")} />;
    case "interface": return <Box className={cn(className, "text-cyan-400")} />;
    default: return <HelpCircle className={cn(className, "text-muted-foreground")} />;
  }
};

interface GraphNode {
  id: string;
  name: string;
  type: string;
  filePath: string;
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  category: string;
  incomingCount: number;
  outgoingCount: number;
  startLine?: number;
  endLine?: number;
}

export function GraphPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepoId, setSelectedRepoId] = useState<string>("");
  const [reposLoading, setReposLoading] = useState<boolean>(true);
  const [graphLoading, setGraphLoading] = useState<boolean>(false);
  const [rawNodes, setRawNodes] = useState<any[]>([]);
  const [rawEdges, setRawEdges] = useState<any[]>([]);

  // Layout & Display Controls
  const [layoutMode, setLayoutMode] = useState<"hierarchical" | "clusters" | "force">("hierarchical");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isolateFocus, setIsolateFocus] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"files" | "symbols">("files");

  // Interactive Physics & Coordinates State
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // Viewport & Pan/Zoom
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState({ x: 120, y: 80 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const panStart = useRef({ x: 0, y: 0 });

  // Node Dragging State
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const dragNodeOffset = useRef({ x: 0, y: 0 });

  // Source preview drawer
  const [nodeCode, setNodeCode] = useState<string>("");
  const [codeLoading, setCodeLoading] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // 1. Fetch Repositories on Mount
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
            const params = new URLSearchParams(window.location.search);
            const urlRepoId = params.get("repoId");
            const target = (urlRepoId && indexed.find((r: any) => r.id === urlRepoId)) || indexed[0];
            setSelectedRepoId(target.id);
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

  // 2. Fetch Graph Data for Repository
  useEffect(() => {
    if (!selectedRepoId) return;

    async function fetchGraph() {
      try {
        setGraphLoading(true);
        setSelectedNodeId(null);
        setHoveredNodeId(null);
        setZoom(0.95);
        setPan({ x: 100, y: 80 });

        const res = await apiFetch(`/repositories/${selectedRepoId}/graph`);
        const data = await res.json();
        if (data.success) {
          const nodes = data.nodes || [];
          const edges = data.edges || [];
          setRawNodes(nodes);
          setRawEdges(edges);

          // Initial Layout Position Calculation
          computeLayoutPositions(nodes, edges, layoutMode, viewMode, activeCategory);
        } else {
          toast.error(data.error || "Failed to load codebase graph.");
        }
      } catch (err) {
        console.error("Failed to load graph data:", err);
        toast.error("Error loading codebase dependency graph.");
      } finally {
        setGraphLoading(false);
      }
    }

    fetchGraph();
  }, [selectedRepoId]);

  // Compute Layout Positions (Hierarchical DAG, Cluster Blocks, or Force Orbit)
  const computeLayoutPositions = (
    nodes: any[],
    edges: any[],
    mode: "hierarchical" | "clusters" | "force",
    vMode: "files" | "symbols",
    category: string
  ) => {
    let filtered = nodes;
    if (vMode === "files") {
      filtered = filtered.filter(n => n.type === "file");
    } else {
      filtered = filtered.filter(n => n.type !== "import");
    }

    if (category !== "all") {
      filtered = filtered.filter(n => getModuleCategory(n.filePath || "") === category);
    }

    const newPos: Record<string, { x: number; y: number }> = {};

    if (mode === "hierarchical") {
      // 5 Sequential Architectural Layers (Left to Right)
      const layers: Record<string, any[]> = { ui: [], api: [], middleware: [], services: [], database: [], utils: [] };
      filtered.forEach(n => {
        const cat = getModuleCategory(n.filePath || "");
        if (layers[cat]) layers[cat].push(n);
        else layers.utils.push(n);
      });

      const order = ["ui", "middleware", "api", "services", "database", "utils"].filter(k => layers[k].length > 0);
      const colWidth = 340;
      const startX = 80;
      const startY = 80;

      order.forEach((layerKey, colIdx) => {
        const colNodes = layers[layerKey];
        const x = startX + colIdx * colWidth;
        const spacing = Math.max(90, Math.min(130, 800 / Math.max(1, colNodes.length)));

        colNodes.forEach((node, rowIdx) => {
          newPos[node.id] = {
            x,
            y: startY + rowIdx * spacing + 40
          };
        });
      });
    } else if (mode === "clusters") {
      // 2D Grid of Module Subsystem Hulls
      const clusters: Record<string, any[]> = { ui: [], api: [], middleware: [], services: [], database: [], utils: [] };
      filtered.forEach(n => {
        const cat = getModuleCategory(n.filePath || "");
        if (clusters[cat]) clusters[cat].push(n);
        else clusters.utils.push(n);
      });

      const activeClusters = Object.keys(clusters).filter(k => clusters[k].length > 0);
      const gridCols = 3;
      const clusterBoxW = 460;
      const clusterBoxH = 380;

      activeClusters.forEach((catKey, cIdx) => {
        const cNodes = clusters[catKey];
        const gridX = (cIdx % gridCols) * (clusterBoxW + 60) + 80;
        const gridY = Math.floor(cIdx / gridCols) * (clusterBoxH + 60) + 80;

        cNodes.forEach((node, nIdx) => {
          const inCol = nIdx % 2;
          const inRow = Math.floor(nIdx / 2);
          newPos[node.id] = {
            x: gridX + inCol * 210 + 20,
            y: gridY + inRow * 75 + 55
          };
        });
      });
    } else {
      // Force Radial Layout
      const centerX = 800;
      const centerY = 500;
      const total = filtered.length || 1;

      filtered.forEach((node, idx) => {
        const angle = (idx / total) * 2 * Math.PI;
        const radius = 220 + (idx % 4) * 85;
        newPos[node.id] = {
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle)
        };
      });
    }

    setPositions(newPos);
  };

  // Re-run layout on mode change
  const handleLayoutChange = (mode: "hierarchical" | "clusters" | "force") => {
    setLayoutMode(mode);
    computeLayoutPositions(rawNodes, rawEdges, mode, viewMode, activeCategory);
  };

  // Filtered Nodes & Edges
  const visibleGraph = useMemo(() => {
    let nodes = rawNodes;
    if (viewMode === "files") {
      nodes = nodes.filter(n => n.type === "file");
    } else {
      nodes = nodes.filter(n => n.type !== "import");
    }

    if (activeCategory !== "all") {
      nodes = nodes.filter(n => getModuleCategory(n.filePath || "") === activeCategory);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      nodes = nodes.filter(n =>
        n.name.toLowerCase().includes(term) || (n.filePath && n.filePath.toLowerCase().includes(term))
      );
    }

    // Direct connections map for counts
    const inCount: Record<string, number> = {};
    const outCount: Record<string, number> = {};
    rawEdges.forEach(e => {
      outCount[e.source] = (outCount[e.source] || 0) + 1;
      inCount[e.target] = (inCount[e.target] || 0) + 1;
    });

    const activeNodeId = selectedNodeId || hoveredNodeId;
    const connectedIds = new Set<string>();

    if (activeNodeId) {
      connectedIds.add(activeNodeId);
      rawEdges.forEach(e => {
        if (e.source === activeNodeId) connectedIds.add(e.target);
        if (e.target === activeNodeId) connectedIds.add(e.source);
      });
    }

    if (isolateFocus && selectedNodeId) {
      nodes = nodes.filter(n => connectedIds.has(n.id));
    }

    const nodeIds = new Set(nodes.map(n => n.id));
    const edges = rawEdges.filter(e => nodeIds.has(e.source) && nodeIds.has(e.target));

    const finalNodes: GraphNode[] = nodes.map(n => {
      const pos = positions[n.id] || { x: 400, y: 300 };
      return {
        ...n,
        x: pos.x,
        y: pos.y,
        category: getModuleCategory(n.filePath || ""),
        incomingCount: inCount[n.id] || 0,
        outgoingCount: outCount[n.id] || 0
      };
    });

    const nodeMap = new Map(finalNodes.map(n => [n.id, n]));

    return {
      nodes: finalNodes,
      edges,
      nodeMap,
      connectedIds: activeNodeId ? connectedIds : null
    };
  }, [rawNodes, rawEdges, viewMode, activeCategory, searchTerm, positions, selectedNodeId, hoveredNodeId, isolateFocus]);

  // Selected Node Details
  const selectedNodeDetails = useMemo(() => {
    if (!selectedNodeId) return null;
    const node = rawNodes.find(n => n.id === selectedNodeId);
    if (!node) return null;

    const incoming = rawEdges
      .filter(e => e.target === selectedNodeId)
      .map(e => {
        const sourceNode = rawNodes.find(n => n.id === e.source);
        return {
          id: e.source,
          name: sourceNode ? sourceNode.name : e.source,
          type: sourceNode ? sourceNode.type : "file",
          filePath: sourceNode?.filePath || "",
          edgeType: e.type
        };
      });

    const outgoing = rawEdges
      .filter(e => e.source === selectedNodeId)
      .map(e => {
        const targetNode = rawNodes.find(n => n.id === e.target);
        return {
          id: e.target,
          name: targetNode ? targetNode.name : e.target,
          type: targetNode ? targetNode.type : "file",
          filePath: targetNode?.filePath || "",
          edgeType: e.type
        };
      });

    const definitions = node.type === "file"
      ? rawNodes.filter(n => n.filePath === node.filePath && n.type !== "file" && n.type !== "import")
      : [];

    return {
      ...node,
      incoming,
      outgoing,
      definitions
    };
  }, [selectedNodeId, rawNodes, rawEdges]);

  // Fetch Source Preview for Selected Node
  useEffect(() => {
    if (!selectedNodeDetails) {
      setNodeCode("");
      return;
    }

    const fetchCode = async () => {
      try {
        setCodeLoading(true);
        const { filePath, startLine, endLine } = selectedNodeDetails;
        const queryParams = (startLine !== undefined && endLine !== undefined)
          ? `?path=${encodeURIComponent(filePath)}&start=${startLine}&end=${endLine}`
          : `?path=${encodeURIComponent(filePath)}`;

        const res = await apiFetch(`/file${queryParams}`);
        const data = await res.json();
        if (data.success) {
          setNodeCode(data.content);
        } else {
          setNodeCode("// Code preview unavailable.");
        }
      } catch (err) {
        setNodeCode("// Error reading source file from disk.");
      } finally {
        setCodeLoading(false);
      }
    };

    fetchCode();
  }, [selectedNodeDetails]);

  // Pan / Canvas Drag Handling
  const handleCanvasMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if (draggingNodeId) return;
    setIsPanning(true);
    panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (draggingNodeId) {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left - pan.x) / zoom;
      const mouseY = (e.clientY - rect.top - pan.y) / zoom;

      setPositions(prev => ({
        ...prev,
        [draggingNodeId]: {
          x: mouseX - dragNodeOffset.current.x,
          y: mouseY - dragNodeOffset.current.y
        }
      }));
      return;
    }

    if (isPanning) {
      setPan({
        x: e.clientX - panStart.current.x,
        y: e.clientY - panStart.current.y
      });
    }
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
    setDraggingNodeId(null);
  };

  // Node Drag Start
  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    setDraggingNodeId(nodeId);
    setSelectedNodeId(nodeId);

    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left - pan.x) / zoom;
    const mouseY = (e.clientY - rect.top - pan.y) / zoom;

    const currentPos = positions[nodeId] || { x: 0, y: 0 };
    dragNodeOffset.current = {
      x: mouseX - currentPos.x,
      y: mouseY - currentPos.y
    };
  };

  // Zoom Helpers
  const handleZoom = (factor: number) => {
    setZoom(z => Math.max(0.2, Math.min(3.5, z * factor)));
  };

  const handleResetView = () => {
    setZoom(0.95);
    setPan({ x: 100, y: 80 });
    setSelectedNodeId(null);
    setHoveredNodeId(null);
    setSearchTerm("");
    setIsolateFocus(false);
  };

  // Fly-to Searched Node
  const handleFlyToNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    const pos = positions[nodeId];
    if (pos) {
      setPan({
        x: 500 - pos.x * zoom,
        y: 350 - pos.y * zoom
      });
    }
  };

  if (reposLoading) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading repositories...</p>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="mx-auto max-w-xl p-6 text-center space-y-4 mt-20">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-destructive/15 text-destructive mx-auto">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold">No Indexed Repositories Found</h2>
        <p className="text-sm text-muted-foreground">
          Index a repository to explore its visual dependency graph.
        </p>
        <Button asChild className="mt-4">
          <Link to="/app/repositories">Go to Repositories</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-4 p-4 md:p-6 select-none">
      {/* Top Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-border/70 pb-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-glow-sm">
            <Network className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
              Visual Dependency Studio
              <Badge variant="outline" className="text-[10px] font-mono border-indigo-500/30 text-indigo-400 bg-indigo-500/5">
                Interactive Canvas
              </Badge>
            </h1>
            <p className="text-xs text-muted-foreground">
              Draggable node network, directional caller/callee glow, and sub-graph blast radius.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Repo Selector */}
          <Select value={selectedRepoId} onValueChange={setSelectedRepoId}>
            <SelectTrigger className="w-[180px] bg-card border-border h-8 text-xs">
              <SelectValue placeholder="Select repository" />
            </SelectTrigger>
            <SelectContent>
              {repos.map((r) => (
                <SelectItem key={r.id} value={r.id} className="text-xs cursor-pointer">
                  {r.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Layout Mode Switcher
          <div className="flex rounded-lg border border-border bg-card p-0.5 h-8 items-center">
            <button
              onClick={() => handleLayoutChange("hierarchical")}
              className={cn(
                "px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer flex items-center gap-1",
                layoutMode === "hierarchical" ? "bg-primary text-primary-foreground font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Split className="h-3 w-3" />
              <span>Hierarchical DAG</span>
            </button>

            <button
              onClick={() => handleLayoutChange("clusters")}
              className={cn(
                "px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer flex items-center gap-1",
                layoutMode === "clusters" ? "bg-primary text-primary-foreground font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Layers className="h-3 w-3" />
              <span>Module Hulls</span>
            </button>

            <button
              onClick={() => handleLayoutChange("force")}
              className={cn(
                "px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer flex items-center gap-1",
                layoutMode === "force" ? "bg-primary text-primary-foreground font-semibold shadow-xs" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Compass className="h-3 w-3" />
              <span>Force Radial</span>
            </button>
          </div> */}

          {/* Search Box */}
          <div className="relative w-44">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search & fly-to node..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 h-8 text-xs bg-card border-border"
            />
          </div>
        </div>
      </div>

      {/* Layer Filter Chips Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-card/60 border border-border/70 rounded-xl">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-muted-foreground uppercase mr-1">Filter Domain:</span>
          {[
            { key: "all", label: "All Layers", count: rawNodes.length },
            { key: "ui", label: "Frontend", count: rawNodes.filter(n => getModuleCategory(n.filePath || "") === "ui").length },
            { key: "middleware", label: "Middleware", count: rawNodes.filter(n => getModuleCategory(n.filePath || "") === "middleware").length },
            { key: "api", label: "API Routes", count: rawNodes.filter(n => getModuleCategory(n.filePath || "") === "api").length },
            { key: "services", label: "Services", count: rawNodes.filter(n => getModuleCategory(n.filePath || "") === "services").length },
            { key: "database", label: "Database", count: rawNodes.filter(n => getModuleCategory(n.filePath || "") === "database").length },
            { key: "utils", label: "Utilities", count: rawNodes.filter(n => getModuleCategory(n.filePath || "") === "utils").length },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => {
                setActiveCategory(f.key);
                computeLayoutPositions(rawNodes, rawEdges, layoutMode, viewMode, f.key);
              }}
              className={cn(
                "px-2.5 py-0.5 rounded-lg text-xs font-mono transition-all cursor-pointer border",
                activeCategory === f.key
                  ? "bg-foreground text-background border-foreground font-bold"
                  : "border-border/60 text-muted-foreground hover:text-foreground bg-card"
              )}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {selectedNodeId && (
            <button
              onClick={() => setIsolateFocus(!isolateFocus)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer border",
                isolateFocus
                  ? "bg-primary text-primary-foreground border-primary shadow-glow-sm"
                  : "bg-muted/40 border-border text-muted-foreground hover:text-foreground"
              )}
            >
              <Focus className="h-3 w-3" />
              <span>{isolateFocus ? "Sub-graph Isolated" : "Isolate Blast Radius"}</span>
            </button>
          )}

          <div className="text-[11px] font-mono text-muted-foreground">
            {visibleGraph.nodes.length} Nodes • {visibleGraph.edges.length} Edges
          </div>
        </div>
      </div>

      {graphLoading ? (
        <div className="flex h-[600px] flex-col items-center justify-center gap-3 bg-card border border-border rounded-2xl">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Synthesizing visual dependency graph and physics coordinates...</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-4 items-start">
          {/* Main Visual Canvas Area */}
          <Card className="flex-1 w-full border-border/80 shadow-md bg-card/40 min-h-[640px] relative overflow-hidden flex flex-col">
            {/* Top-Right Floating Controls */}
            <div className="absolute right-4 top-4 z-20 flex items-center gap-1 bg-background/90 backdrop-blur border border-border p-1 rounded-xl shadow-md">
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => handleZoom(1.2)} title="Zoom In">
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => handleZoom(0.8)} title="Zoom Out">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={handleResetView} title="Reset View">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Top-Left Mode & Hint Indicator */}
            <div className="absolute left-4 top-4 z-20 flex items-center gap-2 bg-background/90 backdrop-blur border border-border px-3 py-1.5 rounded-xl text-xs shadow-sm font-mono text-muted-foreground">
              <Move className="h-3.5 w-3.5 text-primary" />
              <span>Drag canvas to Pan • Drag any node card to reposition freely</span>
            </div>

            {/* Interactive SVG Rendering */}
            <div className="flex-1 w-full bg-grid relative overflow-hidden min-h-[620px]">
              <svg
                ref={svgRef}
                className="w-full h-[620px] cursor-grab active:cursor-grabbing select-none"
                onMouseDown={handleCanvasMouseDown}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                onMouseLeave={handleCanvasMouseUp}
              >
                <rect width="100%" height="100%" fill="transparent" />

                <defs>
                  {/* Arrow Markers */}
                  <marker id="arrow-neutral" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255, 255, 255, 0.2)" />
                  </marker>
                  <marker id="arrow-incoming" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
                  </marker>
                  <marker id="arrow-outgoing" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1" />
                  </marker>
                </defs>

                <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                  {/* 1. LAYER 1: EDGES (SMOOTH BEZIER CURVES) */}
                  {visibleGraph.edges.map((edge, idx) => {
                    const na = visibleGraph.nodeMap.get(edge.source);
                    const nb = visibleGraph.nodeMap.get(edge.target);
                    if (!na || !nb) return null;

                    const isOutgoing = (selectedNodeId === edge.source) || (hoveredNodeId === edge.source);
                    const isIncoming = (selectedNodeId === edge.target) || (hoveredNodeId === edge.target);
                    const isConnected = isOutgoing || isIncoming;

                    const opacity = (selectedNodeId || hoveredNodeId)
                      ? (isConnected ? 1 : 0.05)
                      : 0.25;

                    const stroke = isIncoming ? "#10b981" : isOutgoing ? "#6366f1" : "rgba(255, 255, 255, 0.22)";
                    const strokeWidth = isConnected ? 2.5 : 1.2;

                    // Smooth Horizontal or Radial Bezier
                    const dx = nb.x - na.x;
                    const pathD = layoutMode === "hierarchical"
                      ? `M ${na.x + 90} ${na.y} C ${na.x + 90 + dx * 0.45} ${na.y}, ${nb.x - 90 - dx * 0.45} ${nb.y}, ${nb.x - 90} ${nb.y}`
                      : `M ${na.x} ${na.y} Q ${(na.x + nb.x) / 2 + 15} ${(na.y + nb.y) / 2 - 15}, ${nb.x} ${nb.y}`;

                    return (
                      <path
                        key={idx}
                        d={pathD}
                        fill="none"
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        opacity={opacity}
                        strokeDasharray={isConnected ? "6 3" : undefined}
                        className={cn("transition-all duration-200", isConnected && "animate-pulse")}
                        markerEnd={
                          isIncoming ? "url(#arrow-incoming)" :
                            isOutgoing ? "url(#arrow-outgoing)" :
                              "url(#arrow-neutral)"
                        }
                      />
                    );
                  })}

                  {/* 2. LAYER 2: INTERACTIVE VISUAL NODE CARDS */}
                  {visibleGraph.nodes.map((node) => {
                    const isSelected = node.id === selectedNodeId;
                    const isHovered = node.id === hoveredNodeId;
                    const isConnected = visibleGraph.connectedIds ? visibleGraph.connectedIds.has(node.id) : true;

                    const opacity = (selectedNodeId || hoveredNodeId)
                      ? (isConnected ? 1 : 0.12)
                      : 1;

                    const meta = moduleMeta[node.category] || moduleMeta.utils;
                    const cleanName = node.name.split(/[\\/]/).pop() || node.name;

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        opacity={opacity}
                        className="cursor-pointer transition-transform duration-100"
                        onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                      >
                        {/* Glow Halo on Selected */}
                        {isSelected && (
                          <rect
                            x={-100}
                            y={-28}
                            width={200}
                            height={56}
                            rx={14}
                            fill="transparent"
                            stroke="var(--primary)"
                            strokeWidth={2.5}
                            className="animate-pulse"
                          />
                        )}

                        {/* Node Card Base Box */}
                        <rect
                          x={-95}
                          y={-24}
                          width={190}
                          height={48}
                          rx={10}
                          fill="hsl(var(--card))"
                          stroke={isSelected ? "var(--primary)" : isHovered ? "var(--foreground)" : "hsl(var(--border))"}
                          strokeWidth={isSelected || isHovered ? 1.5 : 1}
                          className="shadow-sm"
                        />

                        {/* Category Left Accent Stripe */}
                        <rect
                          x={-95}
                          y={-24}
                          width={5}
                          height={48}
                          rx={2}
                          fill={meta.stroke}
                        />

                        {/* Node Category Dot */}
                        <circle
                          cx={-78}
                          cy={-8}
                          r={4.5}
                          fill={meta.stroke}
                        />

                        {/* File / Symbol Name */}
                        <text
                          x={-68}
                          y={-4}
                          fill={isSelected ? "var(--primary)" : "var(--foreground)"}
                          fontSize={11.5}
                          fontWeight={isSelected ? "bold" : "600"}
                          fontFamily="var(--font-mono)"
                          className="select-none"
                        >
                          {cleanName.length > 15 ? cleanName.slice(0, 14) + "…" : cleanName}
                        </text>

                        {/* Type Tag Badge */}
                        <text
                          x={82}
                          y={-4}
                          textAnchor="end"
                          fill="hsl(var(--muted-foreground))"
                          fontSize={8.5}
                          fontFamily="var(--font-mono)"
                          className="uppercase select-none opacity-80"
                        >
                          {node.type}
                        </text>

                        {/* Bottom Connection Metrics */}
                        <text
                          x={-68}
                          y={14}
                          fill="hsl(var(--muted-foreground))"
                          fontSize={9}
                          fontFamily="var(--font-mono)"
                          className="select-none"
                        >
                          ⬅ {node.incomingCount} | {node.outgoingCount} ➡
                        </text>

                        <text
                          x={82}
                          y={14}
                          textAnchor="end"
                          fill={meta.stroke}
                          fontSize={8.5}
                          fontFamily="var(--font-mono)"
                          className="select-none font-semibold uppercase"
                        >
                          {node.category}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* Bottom Status Bar */}
            <div className="border-t border-border/60 p-2.5 bg-muted/20 text-xs text-muted-foreground flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>Click any node to highlight incoming callers (Green) & outgoing calls (Blue).</span>
              </div>
              <span className="font-mono text-[11px]">
                Layout: <strong className="text-foreground capitalize">{layoutMode}</strong>
              </span>
            </div>
          </Card>

          {/* Right Inspector Drawer */}
          <Card className="w-full lg:w-96 shrink-0 border-border/80 shadow-md flex flex-col justify-between max-h-[640px] overflow-hidden bg-card/70">
            <CardHeader className="border-b border-border/60 p-4 pb-3 shrink-0">
              <CardTitle className="text-sm flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary" />
                  <span>Node Inspector</span>
                </span>
                {selectedNodeDetails && (
                  <Badge variant="outline" className="text-[10px] font-mono uppercase">
                    {selectedNodeDetails.type}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>

            <div className="flex-1 overflow-y-auto divide-y divide-border/60 text-sm">
              {selectedNodeDetails ? (
                <>
                  {/* File Metadata Overview */}
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-muted shrink-0 mt-0.5">
                        <TypeIcon type={selectedNodeDetails.type} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-foreground font-mono text-sm break-all">{selectedNodeDetails.name}</div>
                        <div className="text-xs text-muted-foreground capitalize mt-0.5">{selectedNodeDetails.type} • {selectedNodeDetails.category}</div>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-muted-foreground break-all bg-muted/40 p-2 rounded-lg border border-border/60">
                      <code>{selectedNodeDetails.filePath}</code>
                    </div>
                  </div>

                  {/* Code Source Preview */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                      <span className="flex items-center gap-1 font-mono uppercase text-[10px]">
                        <Terminal className="h-3.5 w-3.5 text-primary" />
                        Source Code Preview
                      </span>
                    </div>

                    {codeLoading ? (
                      <div className="flex items-center justify-center p-4 gap-2 bg-muted/20 border border-border/60 rounded-lg">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        <span className="text-xs text-muted-foreground">Loading code...</span>
                      </div>
                    ) : (
                      <div className="border border-border/70 rounded-lg bg-muted/30 overflow-hidden text-xs">
                        <pre className="p-3 overflow-x-auto max-h-[140px] font-mono text-[10.5px] leading-relaxed text-foreground select-text">
                          <code>{nodeCode || "// Empty content"}</code>
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Callers (Imported By) */}
                  <div className="p-4 space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[10px]">
                        <ArrowLeft className="h-3 w-3 text-emerald-400" /> Imported By ({selectedNodeDetails.incoming.length})
                      </span>
                    </div>
                    {selectedNodeDetails.incoming.length > 0 ? (
                      <div className="space-y-1.5 max-h-28 overflow-y-auto">
                        {selectedNodeDetails.incoming.map((dep: any, i: number) => (
                          <div
                            key={i}
                            onClick={() => handleFlyToNode(dep.id)}
                            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted/60 cursor-pointer text-xs transition-colors border border-transparent hover:border-border/60"
                          >
                            <TypeIcon type={dep.type} className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate flex-1 font-mono text-foreground">{dep.name.split(/[\\/]/).pop()}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No upstream callers (Root module).</p>
                    )}
                  </div>

                  {/* Dependencies (Calls / Imports) */}
                  <div className="p-4 space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[10px]">
                        <ArrowRight className="h-3 w-3 text-indigo-400" /> Imports / Calls ({selectedNodeDetails.outgoing.length})
                      </span>
                    </div>
                    {selectedNodeDetails.outgoing.length > 0 ? (
                      <div className="space-y-1.5 max-h-28 overflow-y-auto">
                        {selectedNodeDetails.outgoing.map((dep: any, i: number) => (
                          <div
                            key={i}
                            onClick={() => handleFlyToNode(dep.id)}
                            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted/60 cursor-pointer text-xs transition-colors border border-transparent hover:border-border/60"
                          >
                            <TypeIcon type={dep.type} className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate flex-1 font-mono text-foreground">{dep.name.split(/[\\/]/).pop()}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No outgoing dependencies.</p>
                    )}
                  </div>

                  {/* AST Symbols in File */}
                  {selectedNodeDetails.definitions.length > 0 && (
                    <div className="p-4 space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between text-[10px]">
                        <span>Functions & Classes ({selectedNodeDetails.definitions.length})</span>
                      </div>
                      <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto">
                        {selectedNodeDetails.definitions.map((def: any, i: number) => (
                          <Badge key={i} variant="outline" className="text-[9px] font-mono">
                            {def.name} ({def.type})
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-10 text-center space-y-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto">
                    <HelpCircle className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-sm">No Node Selected</h4>
                  <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                    Click any node card on the visual graph to inspect its code snippet, incoming callers, and outgoing dependencies.
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

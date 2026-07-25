import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  ZoomIn, ZoomOut, Maximize2, Network, Loader2, AlertCircle, 
  FileCode, Cpu, Layers, Box, HelpCircle 
} from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/app/graph")({
  head: () => ({ 
    meta: [
      { title: "Dependency Graph — Codex" }, 
      { name: "description", content: "Interactive dependency graph of your codebase." }
    ] 
  }),
  component: GraphPage,
});

// Node types colors
const typeColors: Record<string, string> = {
  file: "var(--chart-1)",
  function: "var(--chart-2)",
  class: "var(--chart-3)",
  interface: "var(--chart-4)",
  import: "var(--chart-5)",
  module: "var(--chart-1)"
};

// Node types icons
const TypeIcon = ({ type, className = "h-4 w-4" }: { type: string; className?: string }) => {
  switch (type) {
    case "file":
      return <FileCode className={`${className} text-indigo-400`} />;
    case "function":
    case "method":
      return <Cpu className={`${className} text-emerald-400`} />;
    case "class":
      return <Layers className={`${className} text-fuchsia-400`} />;
    case "interface":
      return <Box className={`${className} text-cyan-400`} />;
    default:
      return <HelpCircle className={`${className} text-muted-foreground`} />;
  }
};

// Force-Directed Graph Layout Algorithm with strict node separation
const runLayout = (nodes: any[], edges: any[], width = 800, height = 520) => {
  if (nodes.length === 0) return [];
  
  // Distribute initially in a circle to avoid overlaps
  const layoutNodes = nodes.map((node, i) => {
    const angle = (i / nodes.length) * 2 * Math.PI;
    const r = 100 + Math.random() * 80;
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
  const idealDistance = 160; // Increased spacing (ideal distance between nodes)
  const repulsionForce = 150000; // Stronger repulsion constant
  const attractionForce = 0.04; // Weak attraction spring to keep connected items closer but not overlapping
  const gravity = 0.015; // Pull towards center
  const decay = 0.85; // Damping
  const iterations = 180; // Iterations for a stable layout

  for (let step = 0; step < iterations; step++) {
    // 1. Repulsion between all nodes
    for (let i = 0; i < layoutNodes.length; i++) {
      const n1 = layoutNodes[i];
      for (let j = i + 1; j < layoutNodes.length; j++) {
        const n2 = layoutNodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy + 0.1;
        const dist = Math.sqrt(distSq);
        
        // Pushing nodes apart if they are within 320px
        if (dist < 320) {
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

    // 2. Attraction along edges (pull closer but stop if they are close enough)
    for (const edge of edges) {
      const sourceNode = nodeMap.get(edge.source);
      const targetNode = nodeMap.get(edge.target);
      if (sourceNode && targetNode) {
        const dx = targetNode.x - sourceNode.x;
        const dy = targetNode.y - sourceNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.1;
        
        // Pull nodes closer only if they are further than our ideal distance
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

    // 3. Center gravity and update positions
    for (const node of layoutNodes) {
      const gx = (width / 2 - node.x) * gravity;
      const gy = (height / 2 - node.y) * gravity;
      node.vx += gx;
      node.vy += gy;

      node.x += node.vx;
      node.y += node.vy;

      node.vx *= decay;
      node.vy *= decay;

      // Keep inside bounds with generous margins to avoid clipping
      node.x = Math.max(50, Math.min(width - 50, node.x));
      node.y = Math.max(50, Math.min(height - 50, node.y));
    }
  }

  return layoutNodes;
};

function GraphPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepoId, setSelectedRepoId] = useState<string>("");
  const [reposLoading, setReposLoading] = useState<boolean>(true);
  const [graphLoading, setGraphLoading] = useState<boolean>(false);
  const [rawNodes, setRawNodes] = useState<any[]>([]);
  const [rawEdges, setRawEdges] = useState<any[]>([]);
  const [viewMode, setViewMode] = useState<"files" | "full">("full");
  
  // Interactive view states
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Fetch repositories on mount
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

  // Fetch graph data for the selected repository
  useEffect(() => {
    if (!selectedRepoId) return;

    async function fetchGraph() {
      try {
        setGraphLoading(true);
        setSelectedNodeId(null);
        setZoom(1);
        setPan({ x: 0, y: 0 });
        
        const res = await apiFetch(`/repositories/${selectedRepoId}/graph`);
        const data = await res.json();
        if (data.success) {
          setRawNodes(data.nodes || []);
          setRawEdges(data.edges || []);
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

  // Compute layout and filter nodes based on mode
  const graph = useMemo(() => {
    let filteredNodes = rawNodes;
    let filteredEdges = rawEdges;

    if (viewMode === "files") {
      // Show only files
      filteredNodes = rawNodes.filter(n => n.type === "file");
      const fileIds = new Set(filteredNodes.map(n => n.id));
      filteredEdges = rawEdges.filter(e => fileIds.has(e.source) && fileIds.has(e.target));
    } else {
      // In full mode, keep files and key modules, limit size to avoid crash
      filteredNodes = rawNodes.filter(n => n.type !== "import"); // Skip import declarations as separate nodes
      const nodeIds = new Set(filteredNodes.map(n => n.id));
      filteredEdges = rawEdges.filter(e => nodeIds.has(e.source) && nodeIds.has(e.target));
    }

    // Run layout solver
    const width = 960;
    const height = 580;
    const positionedNodes = runLayout(filteredNodes, filteredEdges, width, height);
    
    return {
      nodes: positionedNodes,
      edges: filteredEdges,
      nodeMap: new Map(positionedNodes.map(n => [n.id, n]))
    };
  }, [rawNodes, rawEdges, viewMode]);

  // Get selected node details and connections
  const selectedNodeDetails = useMemo(() => {
    if (!selectedNodeId) return null;
    const node = rawNodes.find(n => n.id === selectedNodeId);
    if (!node) return null;

    // Incoming edges
    const incoming = rawEdges
      .filter(e => e.target === selectedNodeId)
      .map(e => {
        const sourceNode = rawNodes.find(n => n.id === e.source);
        return {
          id: e.source,
          name: sourceNode ? sourceNode.name : e.source,
          type: sourceNode ? sourceNode.type : "unknown",
          edgeType: e.type
        };
      });

    // Outgoing edges
    const outgoing = rawEdges
      .filter(e => e.source === selectedNodeId)
      .map(e => {
        const targetNode = rawNodes.find(n => n.id === e.target);
        return {
          id: e.target,
          name: targetNode ? targetNode.name : e.target,
          type: targetNode ? targetNode.type : "unknown",
          edgeType: e.type
        };
      });

    // Inner definitions (if selected node is a file)
    let definitions: any[] = [];
    if (node.type === "file") {
      definitions = rawNodes.filter(
        n => n.filePath === node.filePath && n.type !== "file" && n.type !== "import"
      );
    }

    return {
      ...node,
      incoming,
      outgoing,
      definitions
    };
  }, [selectedNodeId, rawNodes, rawEdges]);

  // Set of node IDs connected to the selected node (for visual highlighting)
  const connectedNodeIds = useMemo(() => {
    if (!selectedNodeId) return null;
    const connected = new Set<string>([selectedNodeId]);
    
    // Add direct neighbors
    graph.edges.forEach(e => {
      if (e.source === selectedNodeId) connected.add(e.target);
      if (e.target === selectedNodeId) connected.add(e.source);
    });

    return connected;
  }, [selectedNodeId, graph.edges]);

  // Canvas Drag/Pan Handlers
  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === "svg" || target.id === "canvas-bg") {
      setIsDragging(true);
      dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoom = (factor: number) => {
    setZoom(z => Math.max(0.3, Math.min(3, z * factor)));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedNodeId(null);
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
          You need to successfully index at least one repository before viewing dependency graphs. Any repositories that are currently indexing or have failed will not appear here.
        </p>
        <Button asChild className="mt-4">
          <Link to="/app/repositories">Go to Repositories</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      {/* Title & selection bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
              Dependency Graph
            </h1>
            <Badge className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border-emerald-500/20 text-xs font-semibold">
              Live
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Visualize module imports, code references, and structure entities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="w-64">
            <Select value={selectedRepoId} onValueChange={setSelectedRepoId}>
              <SelectTrigger className="w-full bg-background border-border">
                <SelectValue placeholder="Select repository" />
              </SelectTrigger>
              <SelectContent>
                {repos.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex rounded-lg border border-border bg-background p-1">
            <Button 
              variant={viewMode === "files" ? "secondary" : "ghost"} 
              size="sm" 
              onClick={() => { setViewMode("files"); setSelectedNodeId(null); }}
              className="text-xs"
            >
              Files Only
            </Button>
            <Button 
              variant={viewMode === "full" ? "secondary" : "ghost"} 
              size="sm" 
              onClick={() => { setViewMode("full"); setSelectedNodeId(null); }}
              className="text-xs"
            >
              All Entities
            </Button>
          </div>
        </div>
      </div>

      {graphLoading ? (
        <div className="flex h-[550px] flex-col items-center justify-center gap-3 bg-card border border-border rounded-xl">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Analyzing code imports and constructing graph structure...</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* SVG Graph View */}
          <Card className="flex-1 overflow-hidden relative border-border/60 shadow-md">
            <div className="absolute left-4 top-4 z-10 flex flex-col gap-1 text-[11px] bg-background/80 backdrop-blur border border-border p-2.5 rounded-lg space-y-1.5 shadow-sm">
              <span className="font-semibold text-foreground uppercase tracking-wider text-[10px] text-muted-foreground">Legend</span>
              {viewMode === "files" ? (
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                  <span className="text-muted-foreground">Files</span>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                    <span className="text-muted-foreground">Files</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span className="text-muted-foreground">Functions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500" />
                    <span className="text-muted-foreground">Classes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
                    <span className="text-muted-foreground">Interfaces</span>
                  </div>
                </>
              )}
            </div>

            <div className="absolute right-4 top-4 z-10 flex gap-1 bg-background/80 backdrop-blur border border-border p-1 rounded-lg shadow-sm">
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => handleZoom(1.2)}><ZoomIn className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => handleZoom(0.8)}><ZoomOut className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={resetView}><Maximize2 className="h-4 w-4" /></Button>
            </div>

            <div className="bg-grid">
              <svg 
                viewBox="0 0 960 580" 
                className="h-[580px] w-full cursor-grab active:cursor-grabbing select-none"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                <rect id="canvas-bg" width="100%" height="100%" fill="transparent" />
                
                {/* Arrow Marker Definitions */}
                <defs>
                  <marker 
                    id="arrow-default" 
                    viewBox="0 0 10 10" 
                    refX="23" 
                    refY="5" 
                    markerWidth="6" 
                    markerHeight="6" 
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="oklch(1 0 0 / 0.12)" />
                  </marker>
                  <marker 
                    id="arrow-highlight" 
                    viewBox="0 0 10 10" 
                    refX="23" 
                    refY="5" 
                    markerWidth="6" 
                    markerHeight="6" 
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="oklch(0.72 0.19 265)" />
                  </marker>
                </defs>

                {/* Graph Content Group with Zoom/Pan Transformation */}
                <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                  {/* 1. Edges / Lines */}
                  {graph.edges.map((edge, i) => {
                    const na = graph.nodeMap.get(edge.source);
                    const nb = graph.nodeMap.get(edge.target);
                    if (!na || !nb) return null;
                    
                    const isHighlighted = selectedNodeId 
                      ? (edge.source === selectedNodeId || edge.target === selectedNodeId)
                      : false;

                    const opacity = selectedNodeId
                      ? (isHighlighted ? 0.8 : 0.08)
                      : 0.35;

                    return (
                      <line 
                        key={i} 
                        x1={na.x} 
                        y1={na.y} 
                        x2={nb.x} 
                        y2={nb.y} 
                        stroke={isHighlighted ? "var(--primary)" : "oklch(1 0 0 / 0.25)"} 
                        strokeWidth={isHighlighted ? 2 : 1.2} 
                        strokeDasharray={edge.type === "defines" ? "3 3" : undefined}
                        opacity={opacity}
                        markerEnd={edge.type === "imports" ? `url(#${isHighlighted ? 'arrow-highlight' : 'arrow-default'})` : undefined}
                        className="transition-all duration-300"
                      />
                    );
                  })}

                  {/* 2. Nodes */}
                  {graph.nodes.map((n) => {
                    const isSelected = n.id === selectedNodeId;
                    const isConnected = connectedNodeIds ? connectedNodeIds.has(n.id) : true;
                    
                    const opacity = connectedNodeIds
                      ? (isConnected ? 1 : 0.2)
                      : 1;

                    const color = typeColors[n.type] || "var(--muted-foreground)";

                    return (
                      <g 
                        key={n.id} 
                        className="cursor-pointer transition-all duration-300"
                        onClick={() => setSelectedNodeId(n.id)}
                        opacity={opacity}
                      >
                        {/* Glow indicator on selected node */}
                        {isSelected && (
                          <circle cx={n.x} cy={n.y} r={22} fill="transparent" stroke="var(--primary)" strokeWidth={2.5} className="animate-pulse" />
                        )}
                        {/* Outer hover bubble */}
                        <circle cx={n.x} cy={n.y} r={16} fill={color} opacity={isSelected ? 0.3 : 0.12} className="hover:opacity-25 transition-opacity" />
                        {/* Main central dot */}
                        <circle cx={n.x} cy={n.y} r={7.5} fill={color} />
                        
                        {/* Label */}
                        <text 
                          x={n.x} 
                          y={n.y + 24} 
                          textAnchor="middle" 
                          fill={isSelected ? "var(--primary)" : "var(--foreground)"} 
                          fontSize={isSelected ? 11.5 : 10} 
                          fontWeight={isSelected ? "bold" : "normal"}
                          fontFamily="var(--font-mono)"
                          className="bg-background px-1"
                        >
                          {n.name.split(/[\\/]/).pop()}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
            
            <div className="border-t border-border/40 p-4 bg-muted/20 text-xs text-muted-foreground flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Network className="h-3.5 w-3.5 text-primary" />
                <span>{graph.nodes.length} nodes, {graph.edges.length} connections rendered.</span>
              </div>
              <span>Click a node to isolate dependencies. Drag background to pan.</span>
            </div>
          </Card>

          {/* Right Detail Panel */}
          <Card className="w-full lg:w-96 shrink-0 border-border/60 shadow-md">
            <CardHeader className="border-b border-border/40 pb-4">
              <CardTitle className="text-base flex items-center gap-2">
                Entity Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {selectedNodeDetails ? (
                <div className="divide-y divide-border/40 text-sm">
                  {/* Overview info */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-muted shrink-0 mt-0.5">
                        <TypeIcon type={selectedNodeDetails.type} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-foreground break-all">{selectedNodeDetails.name}</div>
                        <div className="text-xs text-muted-foreground capitalize mt-0.5">{selectedNodeDetails.type}</div>
                      </div>
                    </div>
                    
                    <div className="text-xs font-mono text-muted-foreground break-all bg-muted/30 p-2 rounded border border-border/50">
                      Path: {selectedNodeDetails.filePath}
                    </div>
                  </div>

                  {/* Outgoing Imports */}
                  <div className="p-5 space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                      <span>Imports / Calls ({selectedNodeDetails.outgoing.length})</span>
                    </div>
                    {selectedNodeDetails.outgoing.length > 0 ? (
                      <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {selectedNodeDetails.outgoing.map((dep, i) => (
                          <div 
                            key={i} 
                            onClick={() => setSelectedNodeId(dep.id)}
                            className="flex items-center gap-2 p-1.5 rounded hover:bg-muted/60 cursor-pointer text-xs"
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

                  {/* Incoming Imports */}
                  <div className="p-5 space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                      <span>Imported / Used By ({selectedNodeDetails.incoming.length})</span>
                    </div>
                    {selectedNodeDetails.incoming.length > 0 ? (
                      <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {selectedNodeDetails.incoming.map((dep, i) => (
                          <div 
                            key={i} 
                            onClick={() => setSelectedNodeId(dep.id)}
                            className="flex items-center gap-2 p-1.5 rounded hover:bg-muted/60 cursor-pointer text-xs"
                          >
                            <TypeIcon type={dep.type} className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate flex-1 font-mono text-foreground">{dep.name.split(/[\\/]/).pop()}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No incoming connections.</p>
                    )}
                  </div>

                  {/* File definitions list (if node type is file) */}
                  {selectedNodeDetails.type === "file" && (
                    <div className="p-5 space-y-2.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                        <span>Extracted AST Entities ({selectedNodeDetails.definitions.length})</span>
                      </div>
                      {selectedNodeDetails.definitions.length > 0 ? (
                        <div className="space-y-1.5 max-h-48 overflow-y-auto">
                          {selectedNodeDetails.definitions.map((def, i) => (
                            <div 
                              key={i} 
                              onClick={() => setSelectedNodeId(def.id)}
                              className="flex items-center gap-2 p-1.5 rounded hover:bg-muted/60 cursor-pointer text-xs"
                            >
                              <TypeIcon type={def.type} className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate flex-1 font-mono text-foreground">{def.name}</span>
                              <Badge variant="outline" className="text-[9px] uppercase py-0 px-1 border-border/80 text-muted-foreground scale-90 shrink-0">{def.type}</Badge>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground italic">No classes or functions indexed inside this file.</p>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-10 text-center space-y-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto">
                    <HelpCircle className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-sm">No Node Selected</h4>
                  <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                    Select any file node or entity node in the graph view to inspect its connections, imports, and definitions in detail.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

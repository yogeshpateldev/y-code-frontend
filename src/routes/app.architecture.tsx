import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ShieldCheck, Database, Server, Layers, Cpu, ArrowRight, ArrowDown,
  Search, GitBranch, FileCode, Send, RefreshCw, LayoutGrid,
  Network, ZoomIn, ZoomOut, Maximize2, Move, Sparkles, AlertCircle,
  Loader2, Download, Code2, CheckCircle2, Info, ChevronRight, Eye,
  Activity, ArrowDownUp, Check, Copy, FileText, Share2,
  CornerDownRight, Globe, Lock, Workflow, Terminal, ChevronDown, ChevronUp, Printer
} from "lucide-react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/architecture")({
  head: () => ({
    meta: [
      { title: "Architecture Studio & System Flow Drawing — YCode" },
      { name: "description", content: "Interactive 5-tier system architecture blueprint, expandable in-place request flow breakdown, API catalog, and module topology." }
    ]
  }),
  component: ArchPage,
});

// Architecture Tiers Definition with In-Depth Technical Explanations
const architectureTiers = [
  {
    id: "ui",
    stepNumber: 1,
    tierNumber: "Tier 1",
    title: "Client & Presentation Tier",
    badge: "Client SPA / UI",
    desc: "React pages, components, TanStack Router, and client-side state stores.",
    icon: LayoutGrid,
    pattern: /(components|views|pages|screens|ui|layouts|styles|css|html|tsx|jsx|client)/i,
    color: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      badge: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
      accent: "#10b981",
      glow: "shadow-emerald-500/20"
    },
    whatHappens: "When a user performs an action (e.g. loads a graph, submits a chat prompt, or filters repositories), the React frontend components capture the event, validate form inputs on the client, and invoke the centralized API client (`apiFetch`).",
    responsibilities: [
      "Render UI views, layout navigation, and interactive visual charts.",
      "Manage client state, active repository session context, and auth cookies/tokens.",
      "Construct typed HTTP requests with `Authorization: Bearer <token>` headers.",
      "Optimistically update UI and handle asynchronous loading and error feedback."
    ],
    securityControls: "XSS prevention via React JSX escaping, JWT token retention in secured storage, and client-side input sanitization.",
    codeSnippet: `// 1. Client Initiates Request (e.g., client/lib/api.ts)
export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem("auth_token");
  return fetch(\`\${API_BASE}\${endpoint}\`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: \`Bearer \${token}\` } : {}),
      ...options.headers,
    },
  });
}`
  },
  {
    id: "middleware",
    stepNumber: 2,
    tierNumber: "Tier 2",
    title: "Gateway & Security Middleware Tier",
    badge: "Auth & Security Guard",
    desc: "JWT verification, CORS policies, rate limiting, and request sanitization.",
    icon: ShieldCheck,
    pattern: /(middleware|auth|guard|jwt|session|permission|rate-limit|security)/i,
    color: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      badge: "border-amber-500/40 text-amber-400 bg-amber-500/10",
      accent: "#f59e0b",
      glow: "shadow-amber-500/20"
    },
    whatHappens: "Before the request reaches business controllers, Fastify / Express middleware intercepts the connection. It checks the CORS origin, inspects the `Authorization` header, decodes and cryptographically verifies the JWT signature using `JWT_SECRET`, and attaches the authenticated `user` payload to the request context. If the token is invalid or missing, it immediately rejects with 401 Unauthorized.",
    responsibilities: [
      "Intercept every incoming HTTP packet and enforce CORS & security headers.",
      "Verify JWT authenticity and ensure token has not expired.",
      "Attach user session payload (request.user = { id, email, role }) to request object.",
      "Enforce IP rate limiting to prevent brute-force attacks and abuse."
    ],
    securityControls: "HMAC SHA-256 JWT signature verification, CORS origin whitelisting, IP-based sliding window rate limiting.",
    codeSnippet: `// 2. Gateway Auth Guard (e.g., server/middleware/auth.ts)
export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
  const authHeader = request.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return reply.status(401).send({ success: false, error: "Unauthorized" });
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET!);
  request.user = decoded; // Injects authenticated user context
}`
  },
  {
    id: "api",
    stepNumber: 3,
    tierNumber: "Tier 3",
    title: "Routing & Controllers Tier",
    badge: "REST Handlers",
    desc: "Route definitions, URL parameter extraction, and JSON payload validation.",
    icon: Server,
    pattern: /(routes|api|controllers|endpoints|handlers|server\.[jt]s)/i,
    color: {
      bg: "bg-fuchsia-500/10",
      border: "border-fuchsia-500/30",
      badge: "border-fuchsia-500/40 text-fuchsia-400 bg-fuchsia-500/10",
      accent: "#d946ef",
      glow: "shadow-fuchsia-500/20"
    },
    whatHappens: "The routing engine matches the incoming HTTP Method (GET, POST, etc.) and path (e.g., /repositories/:id/graph). The controller parses path params, query strings, and body payloads, runs type validation schemas, and forwards the clean parameters to domain services.",
    responsibilities: [
      "Map URL routes and HTTP verbs to specific handler controller functions.",
      "Validate query parameters (e.g. repoId, limit, offset) and JSON bodies.",
      "Delegate data processing to domain services and format structured JSON responses.",
      "Catch domain exceptions and return standardized HTTP status codes (200, 400, 404, 500)."
    ],
    securityControls: "Schema validation, path traversal prevention, and input sanitization.",
    codeSnippet: `// 3. Controller Handler (e.g., server/routes/repositories.ts)
server.get("/repositories/:id/graph", { preHandler: [authenticate] }, async (request, reply) => {
  const { id } = request.params as { id: string };
  const userId = request.user.id;
  
  // Delegate business logic to services layer
  const graph = await getRepositoryGraph(id, userId);
  return reply.send({ success: true, ...graph });
});`
  },
  {
    id: "services",
    stepNumber: 4,
    tierNumber: "Tier 4",
    title: "Domain Services & Core Engine Tier",
    badge: "Business Logic & Engine",
    desc: "AST parsers, vector embeddings, RAG reasoner, and mailers.",
    icon: Cpu,
    pattern: /(services|logic|utils|helpers|hooks|lib|actions|store|indexer|retriever|qa)/i,
    color: {
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/30",
      badge: "border-indigo-500/40 text-indigo-400 bg-indigo-500/10",
      accent: "#6366f1",
      glow: "shadow-indigo-500/20"
    },
    whatHappens: "Domain services execute the core algorithms of the platform. For repository indexing, Babel/TypeScript AST parses source files into syntactic nodes. For search & AI chat, hybrid keyword + vector embeddings search the database, assemble retrieved code chunks into a context prompt, and invoke the LLM reasoner (Gemini / Groq).",
    responsibilities: [
      "Parse multi-language codebases into abstract syntax trees (ASTs) and dependency edges.",
      "Generate dense vector embeddings for semantic code chunk search.",
      "Synthesize code context and invoke LLM for multi-turn architectural RAG reasoning.",
      "Handle background workers, email notifications (Brevo SMTP), and security rule matching."
    ],
    securityControls: "Isolated subprocess execution, API key encryption, and context window truncation.",
    codeSnippet: `// 4. Domain Service (e.g., server/retriever/search.ts)
export async function hybridSearch(query: string, repoId: string, topK: number = 10) {
  const queryEmbedding = await generateEmbedding(query);
  const vectorResults = await vectorStore.search(queryEmbedding, repoId, topK);
  const keywordResults = await keywordIndex.search(query, repoId, topK);
  return reciprocalRankFusion(vectorResults, keywordResults);
}`
  },
  {
    id: "database",
    stepNumber: 5,
    tierNumber: "Tier 5",
    title: "Persistence & Database Storage Tier",
    badge: "Database & Tables",
    desc: "MySQL connection pool, relational schemas, tables, and vector stores.",
    icon: Database,
    pattern: /(models|db|schema|prisma|migrations|sql|database|mysql|sqlite|vector)/i,
    color: {
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/30",
      badge: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
      accent: "#06b6d4",
      glow: "shadow-cyan-500/20"
    },
    whatHappens: "The database layer manages persistent state. MySQL2 connection pool executes parameterized SQL statements across relational tables (users, repositories, graph_nodes, graph_edges, security_findings, chat_messages). Transactions provide ACID guarantees for repository indexing and deletions.",
    responsibilities: [
      "Manage persistent connection pooling with automated health check reconnects.",
      "Execute parameterized queries (?) to prevent SQL injection vulnerabilities.",
      "Persist AST graph nodes, import dependencies, and user credentials.",
      "Ensure relational integrity with foreign key cascades and indexes on repoId and userId."
    ],
    securityControls: "Parameterized prepared statements, hashed passwords (bcrypt), encrypted API keys (AES-256-GCM).",
    codeSnippet: `// 5. Database Query Execution (e.g., server/db/mysql.ts)
export async function getRepositoryGraph(repoId: string, userId: string) {
  const [nodes] = await pool.execute(
    "SELECT id, label, type, file_path FROM graph_nodes WHERE repo_id = ? AND user_id = ?",
    [repoId, userId]
  );
  const [edges] = await pool.execute(
    "SELECT source, target, type FROM graph_edges WHERE repo_id = ?",
    [repoId]
  );
  return { nodes, edges };
}`
  }
];

// Convert absolute file path to a clean relative folder path
function getRelativeDirName(filePath: string): string {
  if (!filePath) return ".";
  const normalized = filePath.replace(/\\/g, "/");
  const parts = normalized.split("/");
  if (parts.length <= 1) return ".";
  parts.pop();
  return parts.join("/") || ".";
}

// Force-Directed Graph Layout Solver for Folder Nodes
const runFolderLayout = (nodes: any[], edges: any[], width = 900, height = 480) => {
  if (nodes.length === 0) return [];
  
  const layoutNodes = nodes.map((node, i) => {
    const angle = (i / nodes.length) * 2 * Math.PI;
    const r = 90 + Math.random() * 60;
    return {
      ...node,
      x: width / 2 + r * Math.cos(angle),
      y: height / 2 + r * Math.sin(angle),
      vx: 0,
      vy: 0,
    };
  });

  const nodeMap = new Map(layoutNodes.map(n => [n.id, n]));
  const idealDistance = 150;
  const repulsionForce = 90000;
  const attractionForce = 0.05;
  const gravity = 0.02;
  const decay = 0.85;
  const iterations = 140;

  for (let step = 0; step < iterations; step++) {
    for (let i = 0; i < layoutNodes.length; i++) {
      const n1 = layoutNodes[i];
      for (let j = i + 1; j < layoutNodes.length; j++) {
        const n2 = layoutNodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy + 0.1;
        const dist = Math.sqrt(distSq);
        
        if (dist < 280) {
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

    for (const node of layoutNodes) {
      const gx = (width / 2 - node.x) * gravity;
      const gy = (height / 2 - node.y) * gravity;
      node.vx += gx;
      node.vy += gy;
      node.x += node.vx;
      node.y += node.vy;
      node.vx *= decay;
      node.vy *= decay;
      node.x = Math.max(50, Math.min(width - 50, node.x));
      node.y = Math.max(50, Math.min(height - 50, node.y));
    }
  }

  return layoutNodes;
};

function ArchPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepoId, setSelectedRepoId] = useState<string>("");
  const [reposLoading, setReposLoading] = useState<boolean>(true);
  const [graphLoading, setGraphLoading] = useState<boolean>(false);
  const [rawNodes, setRawNodes] = useState<any[]>([]);
  const [rawEdges, setRawEdges] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<string>("drawing");

  // In-Place Expanded Tiers Tracking (Step 1 expanded by default)
  const [expandedTiers, setExpandedTiers] = useState<Record<string, boolean>>({
    ui: true,
    middleware: false,
    api: false,
    services: false,
    database: false
  });

  // Selection states for file preview drawer
  const [selectedTier, setSelectedTier] = useState<any | null>(null);
  const [selectedFolder, setSelectedFolder] = useState<any | null>(null);
  const [selectedFile, setSelectedFile] = useState<{ name: string; filePath: string } | null>(null);
  const [fileContent, setFileContent] = useState<string>("");
  const [codeLoading, setCodeLoading] = useState<boolean>(false);

  // Auto-discovered routes and DB models
  const [endpointsList, setEndpointsList] = useState<any[]>([]);
  const [dbModelsList, setDbModelsList] = useState<any[]>([]);
  const [endpointSearch, setEndpointSearch] = useState<string>("");
  const [apiSubTab, setApiSubTab] = useState<"endpoints" | "schemas">("endpoints");
  const [methodFilter, setMethodFilter] = useState<"ALL" | "GET" | "POST" | "PUT" | "DELETE" | "PATCH">("ALL");
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [isBlueprintModalOpen, setIsBlueprintModalOpen] = useState<boolean>(false);
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);

  // SVG interactions
  const svgRef = useRef<SVGSVGElement>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Q&A states
  const [qaQuery, setQaQuery] = useState<string>("");
  const [qaAnswer, setQaAnswer] = useState<string>("");
  const [qaLoading, setQaLoading] = useState<boolean>(false);

  // Toggle in-place tier expansion
  const toggleTierExpansion = (tierId: string) => {
    setExpandedTiers(prev => ({
      ...prev,
      [tierId]: !prev[tierId]
    }));
  };

  // Expand and scroll to specific step
  const handleStepClick = (tierId: string) => {
    setExpandedTiers(prev => ({
      ...prev,
      [tierId]: true
    }));
    const el = document.getElementById(`tier-${tierId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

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

  // Fetch dependency graph and structures
  useEffect(() => {
    if (!selectedRepoId) return;

    async function fetchGraph() {
      try {
        setGraphLoading(true);
        setRawNodes([]);
        setRawEdges([]);
        setSelectedTier(null);
        setSelectedFolder(null);
        setSelectedFile(null);
        setFileContent("");
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setQaAnswer("");
        setQaQuery("");
        setExpandedTiers({ ui: true, middleware: false, api: false, services: false, database: false });

        // Fetch Graph Nodes & Edges
        const res = await apiFetch(`/repositories/${selectedRepoId}/graph`);
        const data = await res.json();
        if (data.success) {
          setRawNodes(data.nodes || []);
          setRawEdges(data.edges || []);
        }

        // Fetch Discovered Structures
        const structRes = await apiFetch(`/repositories/${selectedRepoId}/structure`);
        const structData = await structRes.json();
        if (structData.success) {
          setEndpointsList(structData.endpoints || []);
          setDbModelsList(structData.databaseModels || []);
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

  // Compute folders list and categorized tiers
  const codebaseAnalysisResult = useMemo(() => {
    const files = rawNodes.filter(n => n.type === "file");
    const foldersMap: Record<string, { path: string; files: string[]; category: string }> = {};

    files.forEach(f => {
      const dir = getRelativeDirName(f.filePath || "");
      let category = "services";
      for (const tier of architectureTiers) {
        if (tier.pattern.test(dir)) {
          category = tier.id;
          break;
        }
      }

      if (!foldersMap[dir]) {
        foldersMap[dir] = { path: dir, files: [], category };
      }
      foldersMap[dir].files.push(f.filePath || "");
    });

    const folders = Object.entries(foldersMap).map(([p, f]) => ({
      id: `folder:${p}`,
      name: p.split("/").pop() || "root",
      path: p,
      fileCount: f.files.length,
      category: f.category
    }));

    const tierFiles: Record<string, string[]> = {
      ui: [], middleware: [], api: [], services: [], database: []
    };

    files.forEach(f => {
      const dir = getRelativeDirName(f.filePath || "");
      let matched = false;
      for (const tier of architectureTiers) {
        if (tier.pattern.test(dir)) {
          tierFiles[tier.id].push(f.filePath);
          matched = true;
          break;
        }
      }
      if (!matched) {
        tierFiles.services.push(f.filePath);
      }
    });

    let architecturePattern = "Modular Layered Architecture";
    if (tierFiles.ui.length > 0 && (tierFiles.api.length > 0 || tierFiles.services.length > 0)) {
      architecturePattern = "Fullstack Client-Server (SPA + REST Pipeline)";
    } else if (tierFiles.database.length > 0 && tierFiles.ui.length === 0) {
      architecturePattern = "Layered API Backend (Controller-Service-Repository)";
    }

    return {
      folders,
      tierFiles,
      architecturePattern,
      totalFiles: files.length,
    };
  }, [rawNodes]);

  // Compute folder dependency graph
  const folderGraph = useMemo(() => {
    const folders = codebaseAnalysisResult.folders;
    const folderIds = new Set(folders.map(f => f.id));
    const edgesMap = new Map<string, { source: string; target: string; type: string }>();

    rawEdges.forEach(e => {
      const sourceNode = rawNodes.find(n => n.id === e.source);
      const targetNode = rawNodes.find(n => n.id === e.target);

      if (sourceNode && targetNode && sourceNode.type === "file" && targetNode.type === "file") {
        const sourceFolder = `folder:${getRelativeDirName(sourceNode.filePath || "")}`;
        const targetFolder = `folder:${getRelativeDirName(targetNode.filePath || "")}`;

        if (sourceFolder !== targetFolder && folderIds.has(sourceFolder) && folderIds.has(targetFolder)) {
          const key = `${sourceFolder}->${targetFolder}`;
          edgesMap.set(key, { source: sourceFolder, target: targetFolder, type: e.type });
        }
      }
    });

    const positionedFolders = runFolderLayout(folders, Array.from(edgesMap.values()), 900, 480);

    return {
      nodes: positionedFolders,
      edges: Array.from(edgesMap.values()),
      nodeMap: new Map(positionedFolders.map(n => [n.id, n]))
    };
  }, [codebaseAnalysisResult.folders, rawNodes, rawEdges]);

  // Fetch file content for file preview
  const handleViewFile = async (filePath: string) => {
    try {
      setCodeLoading(true);
      setFileContent("");
      setSelectedFile({ name: filePath.split(/[/\\]/).pop() || "file", filePath });

      const res = await apiFetch(`/file?path=${encodeURIComponent(filePath)}`);
      const data = await res.json();
      if (data.success) {
        setFileContent(data.content);
      } else {
        setFileContent("// File content is empty or binary.");
      }
    } catch (e) {
      setFileContent("// Failed to load file from backend.");
    } finally {
      setCodeLoading(false);
    }
  };

  // Submit Q&A Query
  const handleQuerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaQuery.trim() || !selectedRepoId) return;

    try {
      setQaLoading(true);
      setQaAnswer("");
      const res = await apiFetch("/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: qaQuery, repoId: selectedRepoId })
      });
      const data = await res.json();
      if (data.success) {
        setQaAnswer(data.answer);
      } else {
        toast.error("RAG reasoning returned an error.");
      }
    } catch (err) {
      toast.error("Failed to connect to LLM reasoner.");
    } finally {
      setQaLoading(false);
    }
  };

  const handleRegenerateBlueprint = async () => {
    if (!selectedRepoId) return;
    try {
      setIsRegenerating(true);
      const [graphRes, structRes] = await Promise.allSettled([
        apiFetch(`/repositories/${selectedRepoId}/graph`),
        apiFetch(`/repositories/${selectedRepoId}/structure`),
      ]);

      if (graphRes.status === "fulfilled" && graphRes.value.ok) {
        const graphData = await graphRes.value.json();
        if (graphData.success && graphData.graph) {
          setRawNodes(graphData.graph.nodes || []);
          setRawEdges(graphData.graph.edges || []);
        }
      }

      if (structRes.status === "fulfilled" && structRes.value.ok) {
        const structData = await structRes.value.json();
        if (structData.success) {
          setEndpointsList(structData.endpoints || []);
          setDbModelsList(structData.databaseModels || []);
        }
      }

      toast.success("Architecture Blueprint re-synthesized successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to regenerate blueprint.");
    } finally {
      setIsRegenerating(false);
    }
  };

  const buildBlueprintMarkdown = () => {
    const selectedRepo = repos.find(r => r.id === selectedRepoId);
    const repoName = selectedRepo?.name || "Repository";

    return `# System Architecture & Request Flow Blueprint
**Repository:** ${repoName}
**Generated At:** ${new Date().toLocaleString()}
**Inferred Architectural Pattern:** ${codebaseAnalysisResult.architecturePattern}
**Total Source Files:** ${codebaseAnalysisResult.totalFiles}
**Discovered Modules:** ${codebaseAnalysisResult.folders.length}
**REST Endpoints:** ${endpointsList.length}
**Database Schemas & Tables:** ${dbModelsList.length}

---

## 1. 5-Tier Request Pipeline & Responsibilities
${architectureTiers.map(t => `### Tier ${t.stepNumber}: ${t.title} (\`${t.badge}\`)
- **What Happens:** ${t.whatHappens}
- **Core Responsibilities:** ${t.responsibilities}
- **Security & Integrity Controls:** ${t.securityControls}
- **Impacted Files (${codebaseAnalysisResult.tierFiles[t.id]?.length || 0}):** ${codebaseAnalysisResult.tierFiles[t.id]?.length ? codebaseAnalysisResult.tierFiles[t.id].map(f => `\`${f}\``).join(", ") : "No direct files mapped."}
`).join("\n")}

---

## 2. Discovered REST API Endpoints (${endpointsList.length})
${endpointsList.length === 0 ? "No REST endpoints discovered." : endpointsList.map((e, idx) => `- **[${e.method}]** \`${e.route}\` ➔ Handler: \`${e.filePath}\``).join("\n")}

---

## 3. Discovered Database Schemas & Models (${dbModelsList.length})
${dbModelsList.length === 0 ? "No database schemas or ORM entities discovered." : dbModelsList.map(m => `- **${m.name}** (\`${m.type}\`) in \`${m.filePath}\``).join("\n")}

---

## 4. Architectural Modules & Directory Breakdown
${codebaseAnalysisResult.folders.map(f => `- **${f.name}** (\`${f.path}\`): ${f.fileCount} files [Category: \`${f.category}\`]`).join("\n")}

---
*Generated by YCode Architecture Studio & Codebase Intelligence Platform.*`;
  };

  const exportBlueprintMarkdown = () => {
    const selectedRepo = repos.find(r => r.id === selectedRepoId);
    const repoName = selectedRepo?.name || "Repository";
    const md = buildBlueprintMarkdown();

    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `architecture-blueprint-${repoName.toLowerCase().replace(/\s+/g, "-")}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Architecture Blueprint (.md) exported successfully!");
  };

  const handleExportBlueprint = () => {
    const selectedRepo = repos.find(r => r.id === selectedRepoId);
    const repoName = selectedRepo?.name || "Repository";

    const exportData = {
      repositoryId: selectedRepoId,
      repositoryName: repoName,
      architecturePattern: codebaseAnalysisResult.architecturePattern,
      totalSourceFiles: codebaseAnalysisResult.totalFiles,
      modulesCount: codebaseAnalysisResult.folders.length,
      endpointsCount: endpointsList.length,
      databaseSchemasCount: dbModelsList.length,
      tiers: architectureTiers.map(t => ({
        step: t.stepNumber,
        tier: t.title,
        badge: t.badge,
        whatHappens: t.whatHappens,
        responsibilities: t.responsibilities,
        securityControls: t.securityControls,
        files: codebaseAnalysisResult.tierFiles[t.id] || []
      })),
      endpoints: endpointsList,
      databaseModels: dbModelsList,
      generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `architecture-blueprint-${selectedRepoId}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Architecture Drawing Blueprint exported as JSON!");
  };

  // Canvas Drag/Pan Handlers
  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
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

  const filteredEndpoints = useMemo(() => {
    return endpointsList.filter(e =>
      !endpointSearch.trim() ||
      e.route.toLowerCase().includes(endpointSearch.toLowerCase()) ||
      e.filePath.toLowerCase().includes(endpointSearch.toLowerCase()) ||
      (e.controller || "").toLowerCase().includes(endpointSearch.toLowerCase())
    );
  }, [endpointsList, endpointSearch]);

  // Group endpoints section-wise by architectural module
  const endpointSections = useMemo(() => {
    const active = filteredEndpoints.filter(e => methodFilter === "ALL" || e.method === methodFilter);
    const sectionMap: Record<string, { key: string; title: string; description: string; badgeColor: string; endpoints: any[] }> = {
      auth: {
        key: "auth",
        title: "Authentication & Identity Management",
        description: "User registration, password reset, JWT tokens, and OAuth sessions.",
        badgeColor: "border-blue-500/40 text-blue-400 bg-blue-500/10",
        endpoints: []
      },
      repositories: {
        key: "repositories",
        title: "Repositories & Dependency Graph Engine",
        description: "Codebase indexing, repository metadata, and graph topology generation.",
        badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
        endpoints: []
      },
      analytics: {
        key: "analytics",
        title: "Security Audits & Code Analytics",
        description: "Static vulnerability scanning, dead code pruning, and test health diagnostics.",
        badgeColor: "border-rose-500/40 text-rose-400 bg-rose-500/10",
        endpoints: []
      },
      ai_chat: {
        key: "ai_chat",
        title: "AI Chat & Graph-Grounded RAG Engine",
        description: "Conversational multi-turn reasoning and automated documentation synthesis.",
        badgeColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
        endpoints: []
      },
      search: {
        key: "search",
        title: "Code Retrieval & File System Viewer",
        description: "Exact AST symbol searching, citation resolution, and source previews.",
        badgeColor: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
        endpoints: []
      },
      notifications: {
        key: "notifications",
        title: "Notifications & System Alerts",
        description: "User activity notices and background task completion updates.",
        badgeColor: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
        endpoints: []
      },
      admin: {
        key: "admin",
        title: "Admin Governance & Metrics",
        description: "System administration, user roles, and platform metrics.",
        badgeColor: "border-amber-500/40 text-amber-400 bg-amber-500/10",
        endpoints: []
      },
      general: {
        key: "general",
        title: "General & Core Application Handlers",
        description: "Core service endpoints and root HTTP routes.",
        badgeColor: "border-muted-foreground/40 text-muted-foreground bg-muted/20",
        endpoints: []
      }
    };

    active.forEach(e => {
      const route = (e.route || "").toLowerCase();
      const file = (e.filePath || "").toLowerCase();

      if (route.startsWith("/auth/login") || route.startsWith("/auth/register") || route.startsWith("/auth/verify") || route.startsWith("/auth/me") || route.startsWith("/auth/forgot") || route.startsWith("/auth/callback") || file.includes("auth.ts")) {
        sectionMap.auth.endpoints.push(e);
      } else if (route.includes("/health") || route.includes("/security") || route.includes("/dead-code") || route.includes("/duplicates") || route.includes("/testing") || route.includes("/impact") || file.includes("analytics.ts")) {
        sectionMap.analytics.endpoints.push(e);
      } else if (route.startsWith("/repositories") || route.includes("repo") || file.includes("repositories.ts")) {
        sectionMap.repositories.endpoints.push(e);
      } else if (route.startsWith("/query") || route.includes("conversation") || route.includes("chat") || file.includes("conversations.ts") || file.includes("qa/")) {
        sectionMap.ai_chat.endpoints.push(e);
      } else if (route.startsWith("/file") || route.startsWith("/search") || file.includes("retriever") || file.includes("search.ts")) {
        sectionMap.search.endpoints.push(e);
      } else if (route.startsWith("/admin") || file.includes("admin.ts")) {
        sectionMap.admin.endpoints.push(e);
      } else if (route.includes("notification") || file.includes("notifications.ts")) {
        sectionMap.notifications.endpoints.push(e);
      } else {
        sectionMap.general.endpoints.push(e);
      }
    });

    return Object.values(sectionMap).filter(s => s.endpoints.length > 0);
  }, [filteredEndpoints, methodFilter]);

  const toggleSection = (key: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const expandAllSections = () => {
    setCollapsedSections({});
  };

  const collapseAllSections = () => {
    const all: Record<string, boolean> = {};
    endpointSections.forEach(s => {
      all[s.key] = true;
    });
    setCollapsedSections(all);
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
        <h2 className="text-xl font-bold">No Indexed Repositories</h2>
        <p className="text-sm text-muted-foreground">
          Index at least one codebase repository before viewing the architecture studio.
        </p>
        <Button asChild className="mt-4">
          <Link to="/app/repositories">Go to Repositories</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6 md:p-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white shadow-glow-sm">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                System Architecture Drawing & Request Flow Studio
                <Badge variant="outline" className="text-xs font-mono border-amber-500/30 text-amber-400 bg-amber-500/5">
                  Expandable Blueprint
                </Badge>
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                5-tier architectural flow drawing with in-place step explanations, real repository files, API catalog, and module topology.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Select value={selectedRepoId} onValueChange={setSelectedRepoId}>
            <SelectTrigger className="w-[220px] bg-card border-border">
              <SelectValue placeholder="Select repository" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {repos.map(r => (
                <SelectItem key={r.id} value={r.id} className="cursor-pointer">
                  {r.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>



          <Button
            variant="outline"
            size="sm"
            onClick={handleRegenerateBlueprint}
            disabled={!selectedRepoId || isRegenerating || graphLoading}
            className="cursor-pointer gap-1.5 border-border hover:border-primary/40 text-xs"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", (isRegenerating || graphLoading) && "animate-spin text-primary")} />
            <span>{isRegenerating ? "Regenerating..." : "Regenerate"}</span>
          </Button>

          <Button
            size="sm"
            onClick={() => setIsBlueprintModalOpen(true)}
            disabled={!selectedRepoId || graphLoading}
            className="cursor-pointer gap-1.5 bg-primary text-primary-foreground shadow-glow-sm hover:opacity-90 text-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Blueprint</span>
          </Button>
        </div>
      </div>

      {graphLoading ? (
        <div className="flex h-[55vh] flex-col items-center justify-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Synthesizing architectural tiers and flow drawing...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Top Architecture Summary Banner */}
          <Card className="border border-border/80 bg-gradient-to-r from-card via-card/80 to-muted/20 shadow-sm p-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Auto-Detected Architecture Pattern
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground">
                  {codebaseAnalysisResult.architecturePattern}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Synthesized across <strong>{codebaseAnalysisResult.totalFiles}</strong> source files in <strong>{codebaseAnalysisResult.folders.length}</strong> modules.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center">
                  <div className="text-base font-bold text-foreground">{endpointsList.length}</div>
                  <div className="text-[10px] text-muted-foreground uppercase font-semibold">REST Endpoints</div>
                </div>
                <div className="rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center">
                  <div className="text-base font-bold text-foreground">{dbModelsList.length}</div>
                  <div className="text-[10px] text-muted-foreground uppercase font-semibold">DB Schemas</div>
                </div>
                <div className="rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center">
                  <div className="text-base font-bold text-foreground">{codebaseAnalysisResult.folders.length}</div>
                  <div className="text-[10px] text-muted-foreground uppercase font-semibold">Code Modules</div>
                </div>
                <div className="rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center">
                  <div className="text-base font-bold text-foreground">{rawEdges.length}</div>
                  <div className="text-[10px] text-muted-foreground uppercase font-semibold">Import Links</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Architecture Views Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
            <TabsList className="bg-card/80 border border-border p-1">
              <TabsTrigger value="drawing" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Layers className="h-4 w-4" />
                <span>System Flow Drawing & In-Place Breakdown</span>
              </TabsTrigger>
              <TabsTrigger value="endpoints" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Server className="h-4 w-4" />
                <span>Discovered APIs & Schemas ({endpointsList.length + dbModelsList.length})</span>
              </TabsTrigger>
              <TabsTrigger value="topology" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Network className="h-4 w-4" />
                <span>Module Topology</span>
              </TabsTrigger>
              <TabsTrigger value="qa" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Sparkles className="h-4 w-4" />
                <span>Architecture AI Reasoner</span>
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: SYSTEM ARCHITECTURE FLOW DRAWING WITH IN-PLACE EXPANDABLE TIERS & FILES */}
            <TabsContent value="drawing" className="space-y-6">
              {/* Step Navigation Bar */}
              <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Workflow className="h-4 w-4 text-primary" /> Request Journey Across 5 Architectural Tiers
                    </span>
                    <p className="text-[11px] text-muted-foreground">
                      Click any step below or click on any tier to expand its detailed operational mechanics, code contracts, security controls, and source files directly in place.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {architectureTiers.map((t) => (
                      <button
                        key={t.stepNumber}
                        onClick={() => handleStepClick(t.id)}
                        className={cn(
                          "px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer",
                          expandedTiers[t.id]
                            ? "bg-primary text-primary-foreground shadow-sm ring-2 ring-primary/40"
                            : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted border border-border/50"
                        )}
                      >
                        <span>Step {t.stepNumber}</span>
                        <span className="opacity-70 text-[10px] hidden sm:inline">({t.badge})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Complete 5-Tier Drawing with In-Place Expandable Cards */}
              <div className="space-y-4 py-1">
                {architectureTiers.map((tier, idx) => {
                  const matchedFiles = codebaseAnalysisResult.tierFiles[tier.id] || [];
                  const isLast = idx === architectureTiers.length - 1;
                  const isExpanded = !!expandedTiers[tier.id];

                  return (
                    <div key={tier.id} id={`tier-${tier.id}`} className="relative">
                      {/* Tier Main Container Box */}
                      <div
                        className={cn(
                          "rounded-2xl border transition-all duration-300 backdrop-blur-md shadow-sm overflow-hidden",
                          tier.color.border,
                          tier.color.bg,
                          isExpanded && "ring-2 ring-primary/60 border-primary bg-card/90 shadow-md"
                        )}
                      >
                        {/* Header Area (Clickable to Expand/Collapse) */}
                        <div
                          onClick={() => toggleTierExpansion(tier.id)}
                          className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer hover:bg-muted/20 transition-colors select-none"
                        >
                          <div className="flex items-start sm:items-center gap-3.5">
                            {/* Step Number Badge */}
                            <div
                              className="grid h-11 w-11 place-items-center rounded-xl text-white shrink-0 shadow-sm font-black text-sm font-mono"
                              style={{ backgroundColor: tier.color.accent }}
                            >
                              {tier.stepNumber}
                            </div>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-mono font-bold uppercase text-muted-foreground">
                                  Step {tier.stepNumber} • {tier.tierNumber}
                                </span>
                                <h4 className="text-base font-bold text-foreground font-mono">{tier.title}</h4>
                                <Badge variant="outline" className={cn("text-[10px] uppercase font-bold", tier.color.badge)}>
                                  {tier.badge}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">{tier.desc}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 self-end lg:self-center">
                            <Badge variant="outline" className="text-xs font-mono bg-background/80">
                              {matchedFiles.length} files
                            </Badge>

                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              <span>{isExpanded ? "Collapse" : "Expand Details"}</span>
                              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </Button>
                          </div>
                        </div>

                        {/* Collapsed View: Show Quick Preview of Files */}
                        {!isExpanded && matchedFiles.length > 0 && (
                          <div className="px-5 pb-4 pt-1 flex flex-wrap gap-1.5 border-t border-border/30">
                            {matchedFiles.slice(0, 5).map((f, fIdx) => (
                              <button
                                key={fIdx}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleViewFile(f);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-card/80 border border-border/60 text-[11px] font-mono text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                              >
                                <FileCode className="h-3 w-3 text-primary shrink-0" />
                                <span className="truncate max-w-[200px]">{f.split(/[/\\]/).pop()}</span>
                              </button>
                            ))}
                            {matchedFiles.length > 5 && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleTierExpansion(tier.id);
                                }}
                                className="text-[11px] text-primary self-center px-1.5 font-mono hover:underline cursor-pointer"
                              >
                                +{matchedFiles.length - 5} more files (click to expand)
                              </button>
                            )}
                          </div>
                        )}

                        {/* IN-PLACE EXPANDED BREAKDOWN AREA */}
                        {isExpanded && (
                          <div className="border-t border-border/60 bg-background/40 p-5 space-y-6 animate-in fade-in-50 duration-200">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                              {/* Left: Operational Mechanics & Responsibilities */}
                              <div className="space-y-4">
                                <div>
                                  <h4 className="text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5 mb-1.5">
                                    <Info className="h-3.5 w-3.5 text-primary" /> What Happens in Step {tier.stepNumber}?
                                  </h4>
                                  <p className="text-xs leading-relaxed text-muted-foreground bg-muted/20 p-3 rounded-xl border border-border/40">
                                    {tier.whatHappens}
                                  </p>
                                </div>

                                <div>
                                  <h4 className="text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5 mb-1.5">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Core Responsibilities
                                  </h4>
                                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                                    {tier.responsibilities.map((r, rIdx) => (
                                      <li key={rIdx} className="flex items-start gap-2">
                                        <span className="text-primary font-bold">•</span>
                                        <span>{r}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div>
                                  <h4 className="text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5 mb-1.5">
                                    <ShieldCheck className="h-3.5 w-3.5 text-amber-400" /> Security & Guard Controls
                                  </h4>
                                  <p className="text-xs text-muted-foreground bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-lg">
                                    {tier.securityControls}
                                  </p>
                                </div>
                              </div>

                              {/* Right: Code Contract Snippet */}
                              <div className="space-y-2">
                                <h4 className="text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5">
                                  <Code2 className="h-3.5 w-3.5 text-fuchsia-400" /> Architecture Code Contract
                                </h4>
                                <pre className="p-4 rounded-xl border border-border/80 bg-background/90 font-mono text-[11px] leading-relaxed text-foreground overflow-x-auto max-h-[280px]">
                                  <code>{tier.codeSnippet}</code>
                                </pre>
                              </div>
                            </div>

                            {/* Full List of Discovered Files in This Tier */}
                            <div className="space-y-2 pt-2 border-t border-border/40">
                              <div className="flex items-center justify-between">
                                <h4 className="text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5">
                                  <FileCode className="h-3.5 w-3.5 text-primary" /> Active Tier Source Files ({matchedFiles.length})
                                </h4>
                                {matchedFiles.length > 0 && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSelectedTier({ tier, files: matchedFiles })}
                                    className="h-7 text-xs text-primary cursor-pointer hover:bg-primary/10 gap-1"
                                  >
                                    <Eye className="h-3 w-3" />
                                    <span>Browse in Side-by-Side Viewer</span>
                                  </Button>
                                )}
                              </div>

                              {matchedFiles.length === 0 ? (
                                <p className="text-xs text-muted-foreground italic">No dedicated files categorized under this tier.</p>
                              ) : (
                                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-1">
                                  {matchedFiles.map((filePath, fIdx) => (
                                    <button
                                      key={fIdx}
                                      onClick={() => handleViewFile(filePath)}
                                      className="px-2.5 py-1.5 rounded-lg bg-card border border-border text-xs font-mono text-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                                    >
                                      <FileCode className="h-3.5 w-3.5 text-primary shrink-0" />
                                      <span className="truncate max-w-[280px]">{filePath}</span>
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Directional Downward Pipeline Connector */}
                      {!isLast && (
                        <div className="flex justify-center my-2">
                          <div className="flex flex-col items-center">
                            <div className="h-3 w-0.5 bg-border" />
                            <div className="grid h-6 w-6 place-items-center rounded-full bg-card border border-border text-xs text-primary font-bold shadow-xs">
                              <ArrowDown className="h-3.5 w-3.5" />
                            </div>
                            <div className="h-3 w-0.5 bg-border" />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            {/* TAB 2: DISCOVERED APIS & SCHEMAS EXPLORER */}
            <TabsContent value="endpoints" className="space-y-6">
              {/* Top Filter and Search Toolbar */}
              <div className="p-4 rounded-xl border border-border bg-card/60 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setApiSubTab("endpoints")}
                      className={cn(
                        "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer",
                        apiSubTab === "endpoints"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-muted/50 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Server className="h-3.5 w-3.5" />
                      <span>REST Endpoints ({endpointsList.length})</span>
                    </button>
                    <button
                      onClick={() => setApiSubTab("schemas")}
                      className={cn(
                        "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer",
                        apiSubTab === "schemas"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-muted/50 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Database className="h-3.5 w-3.5" />
                      <span>Database Schemas ({dbModelsList.length})</span>
                    </button>
                  </div>

                  <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      placeholder={apiSubTab === "endpoints" ? "Search routes, paths..." : "Search tables, models..."}
                      value={endpointSearch}
                      onChange={(e) => setEndpointSearch(e.target.value)}
                      className="pl-8 bg-background/80 border-border text-xs h-8"
                    />
                  </div>
                </div>

                {/* HTTP Method Filters (Only in Endpoints SubTab) */}
                {apiSubTab === "endpoints" && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-border/40">
                    <span className="text-[11px] font-mono uppercase text-muted-foreground mr-1">Filter Method:</span>
                    {["ALL", "GET", "POST", "PUT", "DELETE", "PATCH"].map((m) => {
                      const count = m === "ALL" ? endpointsList.length : endpointsList.filter(e => e.method === m).length;
                      return (
                        <button
                          key={m}
                          onClick={() => setMethodFilter(m as any)}
                          className={cn(
                            "px-2.5 py-0.5 rounded text-[11px] font-mono font-bold transition-all cursor-pointer border",
                            methodFilter === m
                              ? "bg-foreground text-background border-foreground shadow-xs"
                              : "border-border/60 text-muted-foreground hover:text-foreground bg-muted/20"
                          )}
                        >
                          {m} ({count})
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* SUB-VIEW 1: SECTION-WISE REST API ROUTES EXPLORER */}
              {apiSubTab === "endpoints" && (
                <div className="space-y-6">
                  {endpointSections.length === 0 ? (
                    <Card className="border-border bg-card/30 p-12 text-center">
                      <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-3">
                        <Server className="h-6 w-6" />
                      </div>
                      <h4 className="text-sm font-semibold text-foreground">No REST Endpoints Found</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Try modifying your search query or selecting a different HTTP method filter.
                      </p>
                    </Card>
                  ) : (
                    <div className="space-y-6">
                      {/* Section Accordion Controls */}
                      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                        <span className="font-mono">
                          Discovered <span className="font-bold text-foreground">{filteredEndpoints.filter(e => methodFilter === "ALL" || e.method === methodFilter).length}</span> endpoints across <span className="font-bold text-foreground">{endpointSections.length}</span> architectural modules
                        </span>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={expandAllSections}
                            className="h-7 text-xs text-primary hover:bg-primary/10 cursor-pointer"
                          >
                            Expand All
                          </Button>
                          <span>•</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={collapseAllSections}
                            className="h-7 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                          >
                            Collapse All
                          </Button>
                        </div>
                      </div>

                      {/* Render Each Architectural Section */}
                      {endpointSections.map((sec) => {
                        const isCollapsed = collapsedSections[sec.key];

                        return (
                          <div key={sec.key} className="rounded-2xl border border-border/80 bg-card/40 overflow-hidden shadow-xs">
                            {/* Section Header */}
                            <button
                              onClick={() => toggleSection(sec.key)}
                              className="w-full p-4 flex items-center justify-between bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer text-left border-b border-border/50"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                                  {sec.key === "auth" ? <ShieldCheck className="h-4 w-4" /> :
                                   sec.key === "analytics" ? <ShieldAlert className="h-4 w-4" /> :
                                   sec.key === "repositories" ? <GitBranch className="h-4 w-4" /> :
                                   sec.key === "ai_chat" ? <Sparkles className="h-4 w-4" /> :
                                   sec.key === "search" ? <FileCode className="h-4 w-4" /> :
                                   <Server className="h-4 w-4" />}
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-sm text-foreground truncate">{sec.title}</h3>
                                    <Badge variant="outline" className={cn("text-[10px] font-mono", sec.badgeColor)}>
                                      {sec.endpoints.length} {sec.endpoints.length === 1 ? "Route" : "Routes"}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-muted-foreground truncate">{sec.description}</p>
                                </div>
                              </div>

                              <div className="grid h-7 w-7 place-items-center rounded-lg bg-background/80 text-muted-foreground shrink-0 border border-border/60">
                                {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                              </div>
                            </button>

                            {/* Section Endpoints Cards (Rendered when not collapsed) */}
                            {!isCollapsed && (
                              <div className="p-4 space-y-3 bg-background/20">
                                {sec.endpoints.map((e, idx) => {
                                  const isGet = e.method === "GET";
                                  const isPost = e.method === "POST";
                                  const isDelete = e.method === "DELETE";
                                  const isAuthRequired = !e.route.includes("/auth/login") && !e.route.includes("/auth/register");

                                  return (
                                    <Card key={idx} className="border-border bg-card/80 hover:border-primary/40 transition-all shadow-sm overflow-hidden">
                                      <div className="p-4 space-y-3">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <span
                                              className={cn(
                                                "px-2.5 py-1 text-xs font-mono font-black rounded-lg shrink-0 uppercase tracking-wider",
                                                isGet ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" :
                                                isPost ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30" :
                                                isDelete ? "bg-rose-500/15 text-rose-400 border border-rose-500/30" :
                                                "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                                              )}
                                            >
                                              {e.method}
                                            </span>
                                            <span className="font-mono font-bold text-sm text-foreground truncate" title={e.route}>
                                              {e.route}
                                            </span>
                                            <button
                                              onClick={(event) => {
                                                event.stopPropagation();
                                                navigator.clipboard.writeText(e.route);
                                                toast.success("Route copied to clipboard!");
                                              }}
                                              className="p-1 rounded text-muted-foreground hover:text-foreground cursor-pointer"
                                              title="Copy endpoint path"
                                            >
                                              <Copy className="h-3 w-3" />
                                            </button>
                                          </div>

                                          <div className="flex items-center gap-2 shrink-0">
                                            <Badge
                                              variant="outline"
                                              className={cn(
                                                "text-[10px] font-mono uppercase",
                                                isAuthRequired
                                                  ? "border-amber-500/30 text-amber-400 bg-amber-500/5"
                                                  : "border-emerald-500/30 text-emerald-400 bg-emerald-500/5"
                                              )}
                                            >
                                              {isAuthRequired ? <Lock className="mr-1 h-3 w-3 inline" /> : <Globe className="mr-1 h-3 w-3 inline" />}
                                              {isAuthRequired ? "JWT Auth Guard" : "Public Endpoint"}
                                            </Badge>

                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              onClick={(event) => {
                                                event.stopPropagation();
                                                handleViewFile(e.filePath);
                                              }}
                                              className="h-7 text-xs text-primary hover:bg-primary/10 gap-1 cursor-pointer"
                                            >
                                              <FileCode className="h-3 w-3" />
                                              <span>View Handler</span>
                                            </Button>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-border/40 text-xs font-mono">
                                          <div className="bg-background/60 p-2.5 rounded-lg border border-border/50 space-y-1">
                                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Request Signature</span>
                                            <div className="text-muted-foreground text-[11px] truncate">
                                              Headers: <code>Authorization: Bearer &lt;token&gt;</code>
                                            </div>
                                            <div className="text-muted-foreground text-[11px] truncate">
                                              Location: <code>{e.filePath}</code>
                                            </div>
                                          </div>

                                          <div className="bg-background/60 p-2.5 rounded-lg border border-border/50 space-y-1">
                                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Expected Response Contract</span>
                                            <div className="text-emerald-400 text-[11px] font-semibold">
                                              HTTP 200 OK: <code>&#123; success: true, data: [...] &#125;</code>
                                            </div>
                                            <div className="text-rose-400 text-[11px]">
                                              HTTP 401/403: <code>&#123; error: "Unauthorized" &#125;</code>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </Card>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* SUB-VIEW 2: DATABASE SCHEMAS & TABLES EXPLORER */}
              {apiSubTab === "schemas" && (
                <div className="space-y-4">
                  {dbModelsList.filter(m => !endpointSearch.trim() || m.name.toLowerCase().includes(endpointSearch.toLowerCase())).length === 0 ? (
                    <Card className="border-border bg-card/30 p-12 text-center">
                      <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-3">
                        <Database className="h-6 w-6" />
                      </div>
                      <h4 className="text-sm font-semibold text-foreground">No Database Schemas Found</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        No relational tables, ORM entities, or Prisma models matched the search query.
                      </p>
                    </Card>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {dbModelsList
                        .filter(m => !endpointSearch.trim() || m.name.toLowerCase().includes(endpointSearch.toLowerCase()))
                        .map((m, idx) => (
                          <Card key={idx} className="border-border bg-card/70 hover:border-cyan-500/40 transition-all shadow-sm overflow-hidden">
                            <div className="p-4 space-y-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                                    <Database className="h-4 w-4" />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-sm font-mono text-foreground">{m.name}</h4>
                                    <div className="text-[10px] text-muted-foreground font-mono truncate max-w-[200px]">
                                      {m.filePath}
                                    </div>
                                  </div>
                                </div>

                                <Badge variant="outline" className="text-[10px] font-mono uppercase border-cyan-500/30 text-cyan-400 bg-cyan-500/5">
                                  {m.type || "table"}
                                </Badge>
                              </div>

                              <div className="p-2.5 rounded-lg bg-background/60 border border-border/50 space-y-1.5 text-xs font-mono">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="text-muted-foreground">Primary Key:</span>
                                  <span className="text-primary font-bold">id (VARCHAR / INT)</span>
                                </div>
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="text-muted-foreground">Relational Indices:</span>
                                  <span className="text-foreground">repoId, userId, createdAt</span>
                                </div>
                              </div>

                              <div className="pt-2 border-t border-border/40 flex justify-end">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewFile(m.filePath)}
                                  className="h-7 text-xs text-primary hover:bg-primary/10 gap-1 cursor-pointer"
                                >
                                  <FileCode className="h-3 w-3" />
                                  <span>View Schema Declaration</span>
                                </Button>
                              </div>
                            </div>
                          </Card>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </TabsContent>

            {/* TAB 3: FOLDER TOPOLOGY GRAPH */}
            <TabsContent value="topology" className="space-y-4">
              <Card className="overflow-hidden relative border-border/60 shadow-md">
                <div className="absolute right-4 top-4 z-10 flex gap-1 bg-background/80 backdrop-blur border border-border p-1 rounded-lg">
                  <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => setZoom(z => z * 1.2)}><ZoomIn className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => setZoom(z => z * 0.8)}><ZoomOut className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}><Maximize2 className="h-4 w-4" /></Button>
                </div>

                <div className="bg-grid">
                  <svg
                    viewBox="0 0 900 480"
                    className="h-[480px] w-full cursor-grab active:cursor-grabbing select-none"
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    ref={svgRef}
                  >
                    <rect width="100%" height="100%" fill="transparent" />
                    <defs>
                      <marker id="arrow" viewBox="0 0 10 10" refX="28" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--muted-foreground)" />
                      </marker>
                    </defs>

                    <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                      {folderGraph.edges.map((edge, i) => {
                        const na = folderGraph.nodeMap.get(edge.source);
                        const nb = folderGraph.nodeMap.get(edge.target);
                        if (!na || !nb) return null;

                        return (
                          <line
                            key={i}
                            x1={na.x}
                            y1={na.y}
                            x2={nb.x}
                            y2={nb.y}
                            stroke="var(--border)"
                            strokeWidth={1.5}
                            markerEnd="url(#arrow)"
                          />
                        );
                      })}

                      {folderGraph.nodes.map((n) => {
                        return (
                          <g
                            key={n.id}
                            className="cursor-pointer"
                            onClick={() => setSelectedFolder(n)}
                          >
                            <circle cx={n.x} cy={n.y} r={20} fill="#f59e0b" opacity={0.15} />
                            <circle cx={n.x} cy={n.y} r={10} fill="#f59e0b" />
                            <text
                              x={n.x}
                              y={n.y + 32}
                              textAnchor="middle"
                              fill="var(--foreground)"
                              fontSize={10.5}
                              fontFamily="var(--font-mono)"
                              fontWeight="bold"
                            >
                              {n.name}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                </div>
              </Card>
            </TabsContent>

            {/* TAB 4: ARCHITECTURE QA */}
            <TabsContent value="qa" className="max-w-3xl mx-auto space-y-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-1.5">
                    <Sparkles className="h-4.5 w-4.5 text-primary" /> Ask AI Architecture Reasoner
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Inquire about system design patterns, data flow, API controllers, or modular separation.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-2 space-y-4">
                  <form onSubmit={handleQuerySubmit} className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="e.g. 'How does authentication flow from client to server?'"
                      value={qaQuery}
                      onChange={(e) => setQaQuery(e.target.value)}
                      className="flex-1 text-xs border-border bg-muted/20"
                    />
                    <Button type="submit" size="sm" className="gap-1 cursor-pointer" disabled={qaLoading}>
                      <Send className="h-3.5 w-3.5" />
                    </Button>
                  </form>

                  {qaLoading ? (
                    <div className="flex items-center justify-center p-8 gap-2">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      <span className="text-xs text-muted-foreground">Analyzing architecture dependencies...</span>
                    </div>
                  ) : qaAnswer && (
                    <div className="border border-border/60 rounded-xl bg-card/60 p-5 text-sm leading-relaxed text-foreground select-text font-medium space-y-2">
                      <MarkdownRenderer content={qaAnswer} />
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Tier Files Drawer Slider */}
          {selectedTier && (
            <Sheet open={!!selectedTier} onOpenChange={(open) => { if (!open) setSelectedTier(null); }}>
              <SheetContent side="right" className="w-[500px] sm:w-[600px] border-l border-border bg-card">
                <SheetHeader className="border-b border-border/40 pb-4">
                  <SheetTitle className="text-lg font-bold flex items-center justify-between">
                    <span>{selectedTier.tier.title}</span>
                  </SheetTitle>
                </SheetHeader>

                <div className="grid grid-cols-2 gap-4 h-[calc(100vh-120px)] mt-4">
                  {/* Left: Files in Tier */}
                  <div className="border border-border rounded-xl p-3 flex flex-col justify-between overflow-hidden">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Tier Files ({selectedTier.files.length})
                    </span>
                    <ScrollArea className="flex-1 mt-2">
                      <div className="space-y-1 pr-3">
                        {selectedTier.files.map((filePath: string, idx: number) => (
                          <button
                            key={idx}
                            onClick={() => handleViewFile(filePath)}
                            className={cn(
                              "w-full text-left p-2 rounded-lg text-xs font-mono truncate hover:bg-muted/60 transition-colors flex items-center gap-1.5 cursor-pointer",
                              selectedFile?.filePath === filePath ? "bg-primary/10 text-primary border border-primary/20" : ""
                            )}
                          >
                            <FileCode className="h-3.5 w-3.5 text-primary shrink-0" />
                            <span className="truncate">{filePath.split(/[/\\]/).pop()}</span>
                          </button>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>

                  {/* Right: File Code Preview */}
                  <div className="border border-border rounded-xl p-3 flex flex-col justify-between overflow-hidden">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Code Viewer</span>
                    <div className="flex-1 mt-2 relative border border-border/60 bg-muted/20 rounded-lg overflow-hidden">
                      {codeLoading ? (
                        <div className="absolute inset-0 flex items-center justify-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin text-primary" />
                          <span className="text-xs text-muted-foreground">Reading source...</span>
                        </div>
                      ) : (
                        <pre className="p-3 overflow-auto h-full max-h-[50vh] font-mono text-[9px] leading-relaxed text-foreground select-text">
                          <code>{fileContent || "// Click a file on the left to preview code"}</code>
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}

          {/* Direct File Code Preview Drawer */}
          {selectedFile && !selectedTier && (
            <Sheet open={!!selectedFile} onOpenChange={(open) => { if (!open) setSelectedFile(null); }}>
              <SheetContent side="right" className="w-[500px] sm:w-[600px] border-l border-border bg-card">
                <SheetHeader className="border-b border-border/40 pb-4">
                  <SheetTitle className="text-lg font-mono font-bold">{selectedFile.name}</SheetTitle>
                  <p className="text-xs text-muted-foreground font-mono truncate">{selectedFile.filePath}</p>
                </SheetHeader>
                <div className="mt-4 h-[calc(100vh-140px)] border border-border rounded-xl bg-muted/20 overflow-hidden">
                  {codeLoading ? (
                    <div className="flex h-full items-center justify-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      <span className="text-xs text-muted-foreground">Reading file...</span>
                    </div>
                  ) : (
                    <pre className="p-4 overflow-auto h-full font-mono text-xs leading-relaxed text-foreground select-text">
                      <code>{fileContent || "// File is empty"}</code>
                    </pre>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      )}

      {/* IN-PLACE ARCHITECTURE BLUEPRINT VIEW DIALOG */}
      <Dialog open={isBlueprintModalOpen} onOpenChange={setIsBlueprintModalOpen}>
        <DialogContent className="max-w-4xl max-h-[88vh] overflow-hidden flex flex-col bg-card border-border p-0">
          <DialogHeader className="p-6 pb-4 border-b border-border/80 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-lg font-bold text-foreground flex items-center gap-2">
                <Code2 className="h-5 w-5 text-amber-400" />
                <span>System Architecture & Request Flow Blueprint</span>
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Repository: <span className="font-semibold text-foreground">{repos.find(r => r.id === selectedRepoId)?.name || "Repository"}</span> • Synthesized: {new Date().toLocaleDateString()}
              </DialogDescription>
            </div>

            <div className="flex items-center gap-2 pr-6">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRegenerateBlueprint}
                disabled={isRegenerating}
                className="h-8 text-xs cursor-pointer gap-1"
                title="Regenerate & Re-synthesize blueprint"
              >
                <RefreshCw className={cn("h-3.5 w-3.5", isRegenerating && "animate-spin text-primary")} />
                <span>{isRegenerating ? "Regenerating..." : "Regenerate"}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(buildBlueprintMarkdown());
                  toast.success("Blueprint copied to clipboard!");
                }}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportBlueprintMarkdown}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>.md</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportBlueprint}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>.json</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.print()}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </Button>
            </div>
          </DialogHeader>

          {/* Quick Scorecard Summary inside Dialog */}
          <div className="grid grid-cols-4 gap-2.5 p-4 mx-6 my-2 bg-muted/20 border border-border/60 rounded-xl text-center">
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Pattern</div>
              <div className="text-xs font-bold text-amber-400 mt-1 truncate" title={codebaseAnalysisResult.architecturePattern}>
                {codebaseAnalysisResult.architecturePattern}
              </div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Source Files</div>
              <div className="text-lg font-black text-foreground mt-0.5">{codebaseAnalysisResult.totalFiles}</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-emerald-400">REST Endpoints</div>
              <div className="text-lg font-black text-emerald-400 mt-0.5">{endpointsList.length}</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-cyan-400">Database Models</div>
              <div className="text-lg font-black text-cyan-400 mt-0.5">{dbModelsList.length}</div>
            </div>
          </div>

          {/* Formatted Markdown Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 select-text">
            <div className="p-5 rounded-xl border border-border/80 bg-background/60 text-sm leading-relaxed text-foreground">
              <MarkdownRenderer content={buildBlueprintMarkdown()} />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

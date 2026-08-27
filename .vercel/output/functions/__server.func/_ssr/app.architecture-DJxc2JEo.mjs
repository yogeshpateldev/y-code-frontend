import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { t as Link } from "./link-DtBMhYOm.mjs";
import { n as apiFetch, u as toast } from "./auth-DwXkBOsj.mjs";
import { t as createLucideIcon } from "./createLucideIcon-ujavOd5c.mjs";
import { t as CodeXml } from "./code-xml-BW-Qabnq.mjs";
import { t as FileCode } from "./file-code-BGVQOvG5.mjs";
import { t as GitBranch } from "./git-branch-CNrHji1C.mjs";
import { t as LoaderCircle } from "./loader-circle-DFt3Uw1l.mjs";
import { t as Network } from "./network-BwBW60MW.mjs";
import { t as Search } from "./search-CTEEqtmJ.mjs";
import { r as cn, t as Button } from "./button-Be6XNfWQ.mjs";
import { f as DialogTitle, i as DialogContent, l as DialogHeader, o as DialogDescription, t as Dialog } from "./dialog-D-Ndi1-6.mjs";
import { t as Input } from "./input-Dl1JBjEP.mjs";
import { a as SelectItem, i as SelectContent, n as ChevronUp, o as SelectTrigger, r as Select, s as SelectValue, t as ChevronDown } from "./select-BnMVJ1Xz.mjs";
import { n as Server, t as CircleAlert } from "./server-ByAISWDz.mjs";
import { t as CircleCheck } from "./circle-check-D15-L7Uu.mjs";
import { t as Database } from "./database-ButeV76L.mjs";
import { t as RefreshCw } from "./refresh-cw-DtQs77qW.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-iezxgvzl.mjs";
import { t as Sparkles } from "./terminal-xT5bqDpS.mjs";
import { a as Printer, i as MarkdownRenderer, l as SheetHeader, n as Download, o as Sheet, r as Eye, s as SheetContent, t as Copy, u as SheetTitle } from "./sheet-D3kE8oX5.mjs";
import { n as Layers, t as Cpu } from "./layers-br2jIRa4.mjs";
import { t as Globe } from "./globe-D_GqyANQ.mjs";
import { i as ZoomOut, n as Maximize2, r as ZoomIn, t as Info } from "./zoom-out-C9QSWIEG.mjs";
import { t as Lock } from "./lock-BSaW66-w.mjs";
import { t as ShieldCheck } from "./shield-check-BMXJ1kbX.mjs";
import { t as Badge } from "./badge-wDWfF8DF.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-C9eONpze.mjs";
import { t as ScrollArea } from "./scroll-area-BAlq83yg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.architecture-DJxc2JEo.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowDown = createLucideIcon("arrow-down", [["path", {
	d: "M12 5v14",
	key: "s699le"
}], ["path", {
	d: "m19 12-7 7-7-7",
	key: "1idqje"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutGrid = createLucideIcon("layout-grid", [
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "3",
		rx: "1",
		key: "1g98yp"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "3",
		rx: "1",
		key: "6d4xhi"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "14",
		rx: "1",
		key: "nxv5o0"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "14",
		rx: "1",
		key: "1bb6yr"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Workflow = createLucideIcon("workflow", [
	["rect", {
		width: "8",
		height: "8",
		x: "3",
		y: "3",
		rx: "2",
		key: "by2w9f"
	}],
	["path", {
		d: "M7 11v4a2 2 0 0 0 2 2h4",
		key: "xkn7yn"
	}],
	["rect", {
		width: "8",
		height: "8",
		x: "13",
		y: "13",
		rx: "2",
		key: "1cgmvn"
	}]
]);
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var architectureTiers = [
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
function getRelativeDirName(filePath) {
	if (!filePath) return ".";
	const parts = filePath.replace(/\\/g, "/").split("/");
	if (parts.length <= 1) return ".";
	parts.pop();
	return parts.join("/") || ".";
}
var runFolderLayout = (nodes, edges, width = 900, height = 480) => {
	if (nodes.length === 0) return [];
	const layoutNodes = nodes.map((node, i) => {
		const angle = i / nodes.length * 2 * Math.PI;
		const r = 90 + Math.random() * 60;
		return {
			...node,
			x: width / 2 + r * Math.cos(angle),
			y: height / 2 + r * Math.sin(angle),
			vx: 0,
			vy: 0
		};
	});
	const nodeMap = new Map(layoutNodes.map((n) => [n.id, n]));
	const idealDistance = 150;
	const repulsionForce = 9e4;
	const attractionForce = .05;
	const gravity = .02;
	const decay = .85;
	const iterations = 140;
	for (let step = 0; step < iterations; step++) {
		for (let i = 0; i < layoutNodes.length; i++) {
			const n1 = layoutNodes[i];
			for (let j = i + 1; j < layoutNodes.length; j++) {
				const n2 = layoutNodes[j];
				const dx = n2.x - n1.x;
				const dy = n2.y - n1.y;
				const distSq = dx * dx + dy * dy + .1;
				const dist = Math.sqrt(distSq);
				if (dist < 280) {
					const force = repulsionForce / distSq;
					const fx = dx / dist * force;
					const fy = dy / dist * force;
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
				const dist = Math.sqrt(dx * dx + dy * dy) || .1;
				if (dist > idealDistance) {
					const force = (dist - idealDistance) * attractionForce;
					const fx = dx / dist * force;
					const fy = dy / dist * force;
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
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [selectedRepoId, setSelectedRepoId] = (0, import_react.useState)("");
	const [reposLoading, setReposLoading] = (0, import_react.useState)(true);
	const [graphLoading, setGraphLoading] = (0, import_react.useState)(false);
	const [rawNodes, setRawNodes] = (0, import_react.useState)([]);
	const [rawEdges, setRawEdges] = (0, import_react.useState)([]);
	const [activeTab, setActiveTab] = (0, import_react.useState)("drawing");
	const [expandedTiers, setExpandedTiers] = (0, import_react.useState)({
		ui: true,
		middleware: false,
		api: false,
		services: false,
		database: false
	});
	const [selectedTier, setSelectedTier] = (0, import_react.useState)(null);
	const [selectedFolder, setSelectedFolder] = (0, import_react.useState)(null);
	const [selectedFile, setSelectedFile] = (0, import_react.useState)(null);
	const [fileContent, setFileContent] = (0, import_react.useState)("");
	const [codeLoading, setCodeLoading] = (0, import_react.useState)(false);
	const [endpointsList, setEndpointsList] = (0, import_react.useState)([]);
	const [dbModelsList, setDbModelsList] = (0, import_react.useState)([]);
	const [endpointSearch, setEndpointSearch] = (0, import_react.useState)("");
	const [apiSubTab, setApiSubTab] = (0, import_react.useState)("endpoints");
	const [methodFilter, setMethodFilter] = (0, import_react.useState)("ALL");
	const [collapsedSections, setCollapsedSections] = (0, import_react.useState)({});
	const [isBlueprintModalOpen, setIsBlueprintModalOpen] = (0, import_react.useState)(false);
	const [isRegenerating, setIsRegenerating] = (0, import_react.useState)(false);
	const svgRef = (0, import_react.useRef)(null);
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [pan, setPan] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const dragStart = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const [qaQuery, setQaQuery] = (0, import_react.useState)("");
	const [qaAnswer, setQaAnswer] = (0, import_react.useState)("");
	const [qaLoading, setQaLoading] = (0, import_react.useState)(false);
	const toggleTierExpansion = (tierId) => {
		setExpandedTiers((prev) => ({
			...prev,
			[tierId]: !prev[tierId]
		}));
	};
	const handleStepClick = (tierId) => {
		setExpandedTiers((prev) => ({
			...prev,
			[tierId]: true
		}));
		const el = document.getElementById(`tier-${tierId}`);
		if (el) el.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	};
	(0, import_react.useEffect)(() => {
		async function fetchRepos() {
			try {
				setReposLoading(true);
				const data = await (await apiFetch("/repositories")).json();
				if (data.success && data.repositories) {
					const indexed = data.repositories.filter((r) => r.status === "indexed");
					setRepos(indexed);
					if (indexed.length > 0) {
						const urlRepoId = new URLSearchParams(window.location.search).get("repoId");
						const target = urlRepoId && indexed.find((r) => r.id === urlRepoId) || indexed[0];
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
	(0, import_react.useEffect)(() => {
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
				setPan({
					x: 0,
					y: 0
				});
				setQaAnswer("");
				setQaQuery("");
				setExpandedTiers({
					ui: true,
					middleware: false,
					api: false,
					services: false,
					database: false
				});
				const data = await (await apiFetch(`/repositories/${selectedRepoId}/graph`)).json();
				if (data.success) {
					setRawNodes(data.nodes || []);
					setRawEdges(data.edges || []);
				}
				const structData = await (await apiFetch(`/repositories/${selectedRepoId}/structure`)).json();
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
	const codebaseAnalysisResult = (0, import_react.useMemo)(() => {
		const files = rawNodes.filter((n) => n.type === "file");
		const foldersMap = {};
		files.forEach((f) => {
			const dir = getRelativeDirName(f.filePath || "");
			let category = "services";
			for (const tier of architectureTiers) if (tier.pattern.test(dir)) {
				category = tier.id;
				break;
			}
			if (!foldersMap[dir]) foldersMap[dir] = {
				path: dir,
				files: [],
				category
			};
			foldersMap[dir].files.push(f.filePath || "");
		});
		const folders = Object.entries(foldersMap).map(([p, f]) => ({
			id: `folder:${p}`,
			name: p.split("/").pop() || "root",
			path: p,
			fileCount: f.files.length,
			category: f.category
		}));
		const tierFiles = {
			ui: [],
			middleware: [],
			api: [],
			services: [],
			database: []
		};
		files.forEach((f) => {
			const dir = getRelativeDirName(f.filePath || "");
			let matched = false;
			for (const tier of architectureTiers) if (tier.pattern.test(dir)) {
				tierFiles[tier.id].push(f.filePath);
				matched = true;
				break;
			}
			if (!matched) tierFiles.services.push(f.filePath);
		});
		let architecturePattern = "Modular Layered Architecture";
		if (tierFiles.ui.length > 0 && (tierFiles.api.length > 0 || tierFiles.services.length > 0)) architecturePattern = "Fullstack Client-Server (SPA + REST Pipeline)";
		else if (tierFiles.database.length > 0 && tierFiles.ui.length === 0) architecturePattern = "Layered API Backend (Controller-Service-Repository)";
		return {
			folders,
			tierFiles,
			architecturePattern,
			totalFiles: files.length
		};
	}, [rawNodes]);
	const folderGraph = (0, import_react.useMemo)(() => {
		const folders = codebaseAnalysisResult.folders;
		const folderIds = new Set(folders.map((f) => f.id));
		const edgesMap = /* @__PURE__ */ new Map();
		rawEdges.forEach((e) => {
			const sourceNode = rawNodes.find((n) => n.id === e.source);
			const targetNode = rawNodes.find((n) => n.id === e.target);
			if (sourceNode && targetNode && sourceNode.type === "file" && targetNode.type === "file") {
				const sourceFolder = `folder:${getRelativeDirName(sourceNode.filePath || "")}`;
				const targetFolder = `folder:${getRelativeDirName(targetNode.filePath || "")}`;
				if (sourceFolder !== targetFolder && folderIds.has(sourceFolder) && folderIds.has(targetFolder)) {
					const key = `${sourceFolder}->${targetFolder}`;
					edgesMap.set(key, {
						source: sourceFolder,
						target: targetFolder,
						type: e.type
					});
				}
			}
		});
		const positionedFolders = runFolderLayout(folders, Array.from(edgesMap.values()), 900, 480);
		return {
			nodes: positionedFolders,
			edges: Array.from(edgesMap.values()),
			nodeMap: new Map(positionedFolders.map((n) => [n.id, n]))
		};
	}, [
		codebaseAnalysisResult.folders,
		rawNodes,
		rawEdges
	]);
	const handleViewFile = async (filePath) => {
		try {
			setCodeLoading(true);
			setFileContent("");
			setSelectedFile({
				name: filePath.split(/[/\\]/).pop() || "file",
				filePath
			});
			const data = await (await apiFetch(`/file?path=${encodeURIComponent(filePath)}`)).json();
			if (data.success) setFileContent(data.content);
			else setFileContent("// File content is empty or binary.");
		} catch (e) {
			setFileContent("// Failed to load file from backend.");
		} finally {
			setCodeLoading(false);
		}
	};
	const handleQuerySubmit = async (e) => {
		e.preventDefault();
		if (!qaQuery.trim() || !selectedRepoId) return;
		try {
			setQaLoading(true);
			setQaAnswer("");
			const data = await (await apiFetch("/query", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: qaQuery,
					repoId: selectedRepoId
				})
			})).json();
			if (data.success) setQaAnswer(data.answer);
			else toast.error("RAG reasoning returned an error.");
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
			const [graphRes, structRes] = await Promise.allSettled([apiFetch(`/repositories/${selectedRepoId}/graph`), apiFetch(`/repositories/${selectedRepoId}/structure`)]);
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
		return `# System Architecture & Request Flow Blueprint
**Repository:** ${repos.find((r) => r.id === selectedRepoId)?.name || "Repository"}
**Generated At:** ${(/* @__PURE__ */ new Date()).toLocaleString()}
**Inferred Architectural Pattern:** ${codebaseAnalysisResult.architecturePattern}
**Total Source Files:** ${codebaseAnalysisResult.totalFiles}
**Discovered Modules:** ${codebaseAnalysisResult.folders.length}
**REST Endpoints:** ${endpointsList.length}
**Database Schemas & Tables:** ${dbModelsList.length}

---

## 1. 5-Tier Request Pipeline & Responsibilities
${architectureTiers.map((t) => `### Tier ${t.stepNumber}: ${t.title} (\`${t.badge}\`)
- **What Happens:** ${t.whatHappens}
- **Core Responsibilities:** ${t.responsibilities}
- **Security & Integrity Controls:** ${t.securityControls}
- **Impacted Files (${codebaseAnalysisResult.tierFiles[t.id]?.length || 0}):** ${codebaseAnalysisResult.tierFiles[t.id]?.length ? codebaseAnalysisResult.tierFiles[t.id].map((f) => `\`${f}\``).join(", ") : "No direct files mapped."}
`).join("\n")}

---

## 2. Discovered REST API Endpoints (${endpointsList.length})
${endpointsList.length === 0 ? "No REST endpoints discovered." : endpointsList.map((e, idx) => `- **[${e.method}]** \`${e.route}\` ➔ Handler: \`${e.filePath}\``).join("\n")}

---

## 3. Discovered Database Schemas & Models (${dbModelsList.length})
${dbModelsList.length === 0 ? "No database schemas or ORM entities discovered." : dbModelsList.map((m) => `- **${m.name}** (\`${m.type}\`) in \`${m.filePath}\``).join("\n")}

---

## 4. Architectural Modules & Directory Breakdown
${codebaseAnalysisResult.folders.map((f) => `- **${f.name}** (\`${f.path}\`): ${f.fileCount} files [Category: \`${f.category}\`]`).join("\n")}

---
*Generated by YCode Architecture Studio & Codebase Intelligence Platform.*`;
	};
	const exportBlueprintMarkdown = () => {
		const repoName = repos.find((r) => r.id === selectedRepoId)?.name || "Repository";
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
		const repoName = repos.find((r) => r.id === selectedRepoId)?.name || "Repository";
		const exportData = {
			repositoryId: selectedRepoId,
			repositoryName: repoName,
			architecturePattern: codebaseAnalysisResult.architecturePattern,
			totalSourceFiles: codebaseAnalysisResult.totalFiles,
			modulesCount: codebaseAnalysisResult.folders.length,
			endpointsCount: endpointsList.length,
			databaseSchemasCount: dbModelsList.length,
			tiers: architectureTiers.map((t) => ({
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
			generatedAt: (/* @__PURE__ */ new Date()).toISOString()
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
	const handleMouseDown = (e) => {
		setIsDragging(true);
		dragStart.current = {
			x: e.clientX - pan.x,
			y: e.clientY - pan.y
		};
	};
	const handleMouseMove = (e) => {
		if (!isDragging) return;
		setPan({
			x: e.clientX - dragStart.current.x,
			y: e.clientY - dragStart.current.y
		});
	};
	const handleMouseUp = () => {
		setIsDragging(false);
	};
	const filteredEndpoints = (0, import_react.useMemo)(() => {
		return endpointsList.filter((e) => !endpointSearch.trim() || e.route.toLowerCase().includes(endpointSearch.toLowerCase()) || e.filePath.toLowerCase().includes(endpointSearch.toLowerCase()) || (e.controller || "").toLowerCase().includes(endpointSearch.toLowerCase()));
	}, [endpointsList, endpointSearch]);
	const endpointSections = (0, import_react.useMemo)(() => {
		const active = filteredEndpoints.filter((e) => methodFilter === "ALL" || e.method === methodFilter);
		const sectionMap = {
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
		active.forEach((e) => {
			const route = (e.route || "").toLowerCase();
			const file = (e.filePath || "").toLowerCase();
			if (route.startsWith("/auth/login") || route.startsWith("/auth/register") || route.startsWith("/auth/verify") || route.startsWith("/auth/me") || route.startsWith("/auth/forgot") || route.startsWith("/auth/callback") || file.includes("auth.ts")) sectionMap.auth.endpoints.push(e);
			else if (route.includes("/health") || route.includes("/security") || route.includes("/dead-code") || route.includes("/duplicates") || route.includes("/testing") || route.includes("/impact") || file.includes("analytics.ts")) sectionMap.analytics.endpoints.push(e);
			else if (route.startsWith("/repositories") || route.includes("repo") || file.includes("repositories.ts")) sectionMap.repositories.endpoints.push(e);
			else if (route.startsWith("/query") || route.includes("conversation") || route.includes("chat") || file.includes("conversations.ts") || file.includes("qa/")) sectionMap.ai_chat.endpoints.push(e);
			else if (route.startsWith("/file") || route.startsWith("/search") || file.includes("retriever") || file.includes("search.ts")) sectionMap.search.endpoints.push(e);
			else if (route.startsWith("/admin") || file.includes("admin.ts")) sectionMap.admin.endpoints.push(e);
			else if (route.includes("notification") || file.includes("notifications.ts")) sectionMap.notifications.endpoints.push(e);
			else sectionMap.general.endpoints.push(e);
		});
		return Object.values(sectionMap).filter((s) => s.endpoints.length > 0);
	}, [filteredEndpoints, methodFilter]);
	const toggleSection = (key) => {
		setCollapsedSections((prev) => ({
			...prev,
			[key]: !prev[key]
		}));
	};
	const expandAllSections = () => {
		setCollapsedSections({});
	};
	const collapseAllSections = () => {
		const all = {};
		endpointSections.forEach((s) => {
			all[s.key] = true;
		});
		setCollapsedSections(all);
	};
	if (reposLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[80vh] flex-col items-center justify-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading repositories..."
		})]
	});
	if (repos.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl p-6 text-center space-y-4 mt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-12 w-12 place-items-center rounded-xl bg-destructive/15 text-destructive mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold",
				children: "No Indexed Repositories"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Index at least one codebase repository before viewing the architecture studio."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/app/repositories",
					children: "Go to Repositories"
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-6 p-6 md:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 text-white shadow-glow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-2xl font-bold tracking-tight text-foreground flex items-center gap-2",
						children: ["System Architecture Drawing & Request Flow Studio", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "text-xs font-mono border-amber-500/30 text-amber-400 bg-amber-500/5",
							children: "Expandable Blueprint"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mt-0.5",
						children: "5-tier architectural flow drawing with in-place step explanations, real repository files, API catalog, and module topology."
					})] })]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: selectedRepoId,
							onValueChange: setSelectedRepoId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-[220px] bg-card border-border",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select repository" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
								className: "bg-card border-border",
								children: repos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: r.id,
									className: "cursor-pointer",
									children: r.name
								}, r.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: handleRegenerateBlueprint,
							disabled: !selectedRepoId || isRegenerating || graphLoading,
							className: "cursor-pointer gap-1.5 border-border hover:border-primary/40 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("h-3.5 w-3.5", (isRegenerating || graphLoading) && "animate-spin text-primary") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isRegenerating ? "Regenerating..." : "Regenerate" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => setIsBlueprintModalOpen(true),
							disabled: !selectedRepoId || graphLoading,
							className: "cursor-pointer gap-1.5 bg-primary text-primary-foreground shadow-glow-sm hover:opacity-90 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Blueprint" })]
						})
					]
				})]
			}),
			graphLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-[55vh] flex-col items-center justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Synthesizing architectural tiers and flow drawing..."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "border border-border/80 bg-gradient-to-r from-card via-card/80 to-muted/20 shadow-sm p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold uppercase tracking-wider text-amber-400",
											children: "Auto-Detected Architecture Pattern"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-extrabold text-foreground",
										children: codebaseAnalysisResult.architecturePattern
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											"Synthesized across ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: codebaseAnalysisResult.totalFiles }),
											" source files in ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: codebaseAnalysisResult.folders.length }),
											" modules."
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-bold text-foreground",
											children: endpointsList.length
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-muted-foreground uppercase font-semibold",
											children: "REST Endpoints"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-bold text-foreground",
											children: dbModelsList.length
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-muted-foreground uppercase font-semibold",
											children: "DB Schemas"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-bold text-foreground",
											children: codebaseAnalysisResult.folders.length
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-muted-foreground uppercase font-semibold",
											children: "Code Modules"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card/60 px-3.5 py-2 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-base font-bold text-foreground",
											children: rawEdges.length
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-muted-foreground uppercase font-semibold",
											children: "Import Links"
										})]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						value: activeTab,
						onValueChange: setActiveTab,
						className: "w-full space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "bg-card/80 border border-border p-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
										value: "drawing",
										className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "System Flow Drawing & In-Place Breakdown" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
										value: "endpoints",
										className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Discovered APIs & Schemas (",
											endpointsList.length + dbModelsList.length,
											")"
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
										value: "topology",
										className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Module Topology" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
										value: "qa",
										className: "gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Architecture AI Reasoner" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
								value: "drawing",
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 rounded-xl border border-border bg-card/60 space-y-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-bold text-foreground flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, { className: "h-4 w-4 text-primary" }), " Request Journey Across 5 Architectural Tiers"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-muted-foreground",
												children: "Click any step below or click on any tier to expand its detailed operational mechanics, code contracts, security controls, and source files directly in place."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: architectureTiers.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => handleStepClick(t.id),
												className: cn("px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer", expandedTiers[t.id] ? "bg-primary text-primary-foreground shadow-sm ring-2 ring-primary/40" : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted border border-border/50"),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Step ", t.stepNumber] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "opacity-70 text-[10px] hidden sm:inline",
													children: [
														"(",
														t.badge,
														")"
													]
												})]
											}, t.stepNumber))
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4 py-1",
									children: architectureTiers.map((tier, idx) => {
										const matchedFiles = codebaseAnalysisResult.tierFiles[tier.id] || [];
										const isLast = idx === architectureTiers.length - 1;
										const isExpanded = !!expandedTiers[tier.id];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											id: `tier-${tier.id}`,
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: cn("rounded-2xl border transition-all duration-300 backdrop-blur-md shadow-sm overflow-hidden", tier.color.border, tier.color.bg, isExpanded && "ring-2 ring-primary/60 border-primary bg-card/90 shadow-md"),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														onClick: () => toggleTierExpansion(tier.id),
														className: "p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer hover:bg-muted/20 transition-colors select-none",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-start sm:items-center gap-3.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "grid h-11 w-11 place-items-center rounded-xl text-white shrink-0 shadow-sm font-black text-sm font-mono",
																style: { backgroundColor: tier.color.accent },
																children: tier.stepNumber
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center gap-2",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-xs font-mono font-bold uppercase text-muted-foreground",
																			children: [
																				"Step ",
																				tier.stepNumber,
																				" • ",
																				tier.tierNumber
																			]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
																			className: "text-base font-bold text-foreground font-mono",
																			children: tier.title
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																			variant: "outline",
																			className: cn("text-[10px] uppercase font-bold", tier.color.badge),
																			children: tier.badge
																		})
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-xs text-muted-foreground",
																	children: tier.desc
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-3 shrink-0 self-end lg:self-center",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
																variant: "outline",
																className: "text-xs font-mono bg-background/80",
																children: [matchedFiles.length, " files"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																variant: "ghost",
																size: "sm",
																className: "h-8 gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isExpanded ? "Collapse" : "Expand Details" }), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })]
															})]
														})]
													}),
													!isExpanded && matchedFiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "px-5 pb-4 pt-1 flex flex-wrap gap-1.5 border-t border-border/30",
														children: [matchedFiles.slice(0, 5).map((f, fIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															onClick: (e) => {
																e.stopPropagation();
																handleViewFile(f);
															},
															className: "px-2.5 py-1 rounded-lg bg-card/80 border border-border/60 text-[11px] font-mono text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3 w-3 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "truncate max-w-[200px]",
																children: f.split(/[/\\]/).pop()
															})]
														}, fIdx)), matchedFiles.length > 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															onClick: (e) => {
																e.stopPropagation();
																toggleTierExpansion(tier.id);
															},
															className: "text-[11px] text-primary self-center px-1.5 font-mono hover:underline cursor-pointer",
															children: [
																"+",
																matchedFiles.length - 5,
																" more files (click to expand)"
															]
														})]
													}),
													isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "border-t border-border/60 bg-background/40 p-5 space-y-6 animate-in fade-in-50 duration-200",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-4",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
																		className: "text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5 mb-1.5",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-3.5 w-3.5 text-primary" }),
																			" What Happens in Step ",
																			tier.stepNumber,
																			"?"
																		]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs leading-relaxed text-muted-foreground bg-muted/20 p-3 rounded-xl border border-border/40",
																		children: tier.whatHappens
																	})] }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
																		className: "text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5 mb-1.5",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-400" }), " Core Responsibilities"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
																		className: "space-y-1.5 text-xs text-muted-foreground",
																		children: tier.responsibilities.map((r, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
																			className: "flex items-start gap-2",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																				className: "text-primary font-bold",
																				children: "•"
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r })]
																		}, rIdx))
																	})] }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
																		className: "text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5 mb-1.5",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5 text-amber-400" }), " Security & Guard Controls"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs text-muted-foreground bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-lg",
																		children: tier.securityControls
																	})] })
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
																	className: "text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-3.5 w-3.5 text-fuchsia-400" }), " Architecture Code Contract"]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
																	className: "p-4 rounded-xl border border-border/80 bg-background/90 font-mono text-[11px] leading-relaxed text-foreground overflow-x-auto max-h-[280px]",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: tier.codeSnippet })
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-2 pt-2 border-t border-border/40",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
																	className: "text-xs uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3.5 w-3.5 text-primary" }),
																		" Active Tier Source Files (",
																		matchedFiles.length,
																		")"
																	]
																}), matchedFiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																	variant: "ghost",
																	size: "sm",
																	onClick: () => setSelectedTier({
																		tier,
																		files: matchedFiles
																	}),
																	className: "h-7 text-xs text-primary cursor-pointer hover:bg-primary/10 gap-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Browse in Side-by-Side Viewer" })]
																})]
															}), matchedFiles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-muted-foreground italic",
																children: "No dedicated files categorized under this tier."
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-1",
																children: matchedFiles.map((filePath, fIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	onClick: () => handleViewFile(filePath),
																	className: "px-2.5 py-1.5 rounded-lg bg-card border border-border text-xs font-mono text-foreground hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3.5 w-3.5 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "truncate max-w-[280px]",
																		children: filePath
																	})]
																}, fIdx))
															})]
														})]
													})
												]
											}), !isLast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-center my-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-col items-center",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-0.5 bg-border" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "grid h-6 w-6 place-items-center rounded-full bg-card border border-border text-xs text-primary font-bold shadow-xs",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-3.5 w-3.5" })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-0.5 bg-border" })
													]
												})
											})]
										}, tier.id);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
								value: "endpoints",
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-xl border border-border bg-card/60 space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => setApiSubTab("endpoints"),
													className: cn("px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer", apiSubTab === "endpoints" ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted/50 text-muted-foreground hover:text-foreground"),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"REST Endpoints (",
														endpointsList.length,
														")"
													] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => setApiSubTab("schemas"),
													className: cn("px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer", apiSubTab === "schemas" ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted/50 text-muted-foreground hover:text-foreground"),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Database Schemas (",
														dbModelsList.length,
														")"
													] })]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative w-full sm:w-72",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													placeholder: apiSubTab === "endpoints" ? "Search routes, paths..." : "Search tables, models...",
													value: endpointSearch,
													onChange: (e) => setEndpointSearch(e.target.value),
													className: "pl-8 bg-background/80 border-border text-xs h-8"
												})]
											})]
										}), apiSubTab === "endpoints" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5 pt-1 border-t border-border/40",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-mono uppercase text-muted-foreground mr-1",
												children: "Filter Method:"
											}), [
												"ALL",
												"GET",
												"POST",
												"PUT",
												"DELETE",
												"PATCH"
											].map((m) => {
												const count = m === "ALL" ? endpointsList.length : endpointsList.filter((e) => e.method === m).length;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => setMethodFilter(m),
													className: cn("px-2.5 py-0.5 rounded text-[11px] font-mono font-bold transition-all cursor-pointer border", methodFilter === m ? "bg-foreground text-background border-foreground shadow-xs" : "border-border/60 text-muted-foreground hover:text-foreground bg-muted/20"),
													children: [
														m,
														" (",
														count,
														")"
													]
												}, m);
											})]
										})]
									}),
									apiSubTab === "endpoints" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-6",
										children: endpointSections.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "border-border bg-card/30 p-12 text-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-3",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "h-6 w-6" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-sm font-semibold text-foreground",
													children: "No REST Endpoints Found"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1",
													children: "Try modifying your search query or selecting a different HTTP method filter."
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-xs text-muted-foreground px-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono",
													children: [
														"Discovered ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-bold text-foreground",
															children: filteredEndpoints.filter((e) => methodFilter === "ALL" || e.method === methodFilter).length
														}),
														" endpoints across ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-bold text-foreground",
															children: endpointSections.length
														}),
														" architectural modules"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "ghost",
															size: "sm",
															onClick: expandAllSections,
															className: "h-7 text-xs text-primary hover:bg-primary/10 cursor-pointer",
															children: "Expand All"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															variant: "ghost",
															size: "sm",
															onClick: collapseAllSections,
															className: "h-7 text-xs text-muted-foreground hover:text-foreground cursor-pointer",
															children: "Collapse All"
														})
													]
												})]
											}), endpointSections.map((sec) => {
												const isCollapsed = collapsedSections[sec.key];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-2xl border border-border/80 bg-card/40 overflow-hidden shadow-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														onClick: () => toggleSection(sec.key),
														className: "w-full p-4 flex items-center justify-between bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer text-left border-b border-border/50",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-3 min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0",
																children: sec.key === "auth" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }) : sec.key === "analytics" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4" }) : sec.key === "repositories" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "h-4 w-4" }) : sec.key === "ai_chat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }) : sec.key === "search" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "h-4 w-4" })
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
																		className: "font-bold text-sm text-foreground truncate",
																		children: sec.title
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
																		variant: "outline",
																		className: cn("text-[10px] font-mono", sec.badgeColor),
																		children: [
																			sec.endpoints.length,
																			" ",
																			sec.endpoints.length === 1 ? "Route" : "Routes"
																		]
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-xs text-muted-foreground truncate",
																	children: sec.description
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "grid h-7 w-7 place-items-center rounded-lg bg-background/80 text-muted-foreground shrink-0 border border-border/60",
															children: isCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
														})]
													}), !isCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "p-4 space-y-3 bg-background/20",
														children: sec.endpoints.map((e, idx) => {
															const isGet = e.method === "GET";
															const isPost = e.method === "POST";
															const isDelete = e.method === "DELETE";
															const isAuthRequired = !e.route.includes("/auth/login") && !e.route.includes("/auth/register");
															return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
																className: "border-border bg-card/80 hover:border-primary/40 transition-all shadow-sm overflow-hidden",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "p-4 space-y-3",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "flex items-center gap-2.5 min-w-0",
																			children: [
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																					className: cn("px-2.5 py-1 text-xs font-mono font-black rounded-lg shrink-0 uppercase tracking-wider", isGet ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" : isPost ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30" : isDelete ? "bg-rose-500/15 text-rose-400 border border-rose-500/30" : "bg-amber-500/15 text-amber-400 border border-amber-500/30"),
																					children: e.method
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																					className: "font-mono font-bold text-sm text-foreground truncate",
																					title: e.route,
																					children: e.route
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																					onClick: (event) => {
																						event.stopPropagation();
																						navigator.clipboard.writeText(e.route);
																						toast.success("Route copied to clipboard!");
																					},
																					className: "p-1 rounded text-muted-foreground hover:text-foreground cursor-pointer",
																					title: "Copy endpoint path",
																					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" })
																				})
																			]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "flex items-center gap-2 shrink-0",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
																				variant: "outline",
																				className: cn("text-[10px] font-mono uppercase", isAuthRequired ? "border-amber-500/30 text-amber-400 bg-amber-500/5" : "border-emerald-500/30 text-emerald-400 bg-emerald-500/5"),
																				children: [isAuthRequired ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mr-1 h-3 w-3 inline" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "mr-1 h-3 w-3 inline" }), isAuthRequired ? "JWT Auth Guard" : "Public Endpoint"]
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																				variant: "ghost",
																				size: "sm",
																				onClick: (event) => {
																					event.stopPropagation();
																					handleViewFile(e.filePath);
																				},
																				className: "h-7 text-xs text-primary hover:bg-primary/10 gap-1 cursor-pointer",
																				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Handler" })]
																			})]
																		})]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-border/40 text-xs font-mono",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "bg-background/60 p-2.5 rounded-lg border border-border/50 space-y-1",
																			children: [
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																					className: "text-[10px] uppercase font-bold text-muted-foreground",
																					children: "Request Signature"
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																					className: "text-muted-foreground text-[11px] truncate",
																					children: ["Headers: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Authorization: Bearer <token>" })]
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																					className: "text-muted-foreground text-[11px] truncate",
																					children: ["Location: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: e.filePath })]
																				})
																			]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "bg-background/60 p-2.5 rounded-lg border border-border/50 space-y-1",
																			children: [
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																					className: "text-[10px] uppercase font-bold text-muted-foreground",
																					children: "Expected Response Contract"
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																					className: "text-emerald-400 text-[11px] font-semibold",
																					children: ["HTTP 200 OK: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "{ success: true, data: [...] }" })]
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																					className: "text-rose-400 text-[11px]",
																					children: ["HTTP 401/403: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "{ error: \"Unauthorized\" }" })]
																				})
																			]
																		})]
																	})]
																})
															}, idx);
														})
													})]
												}, sec.key);
											})]
										})
									}),
									apiSubTab === "schemas" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-4",
										children: dbModelsList.filter((m) => !endpointSearch.trim() || m.name.toLowerCase().includes(endpointSearch.toLowerCase())).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
											className: "border-border bg-card/30 p-12 text-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-3",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-6 w-6" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-sm font-semibold text-foreground",
													children: "No Database Schemas Found"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1",
													children: "No relational tables, ORM entities, or Prisma models matched the search query."
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-1 md:grid-cols-2 gap-4",
											children: dbModelsList.filter((m) => !endpointSearch.trim() || m.name.toLowerCase().includes(endpointSearch.toLowerCase())).map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
												className: "border-border bg-card/70 hover:border-cyan-500/40 transition-all shadow-sm overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-4 space-y-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-2.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "grid h-8 w-8 place-items-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-4 w-4" })
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
																	className: "font-bold text-sm font-mono text-foreground",
																	children: m.name
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "text-[10px] text-muted-foreground font-mono truncate max-w-[200px]",
																	children: m.filePath
																})] })]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
																variant: "outline",
																className: "text-[10px] font-mono uppercase border-cyan-500/30 text-cyan-400 bg-cyan-500/5",
																children: m.type || "table"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "p-2.5 rounded-lg bg-background/60 border border-border/50 space-y-1.5 text-xs font-mono",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between text-[11px]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-muted-foreground",
																	children: "Primary Key:"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-primary font-bold",
																	children: "id (VARCHAR / INT)"
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between text-[11px]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-muted-foreground",
																	children: "Relational Indices:"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-foreground",
																	children: "repoId, userId, createdAt"
																})]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "pt-2 border-t border-border/40 flex justify-end",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
																variant: "ghost",
																size: "sm",
																onClick: () => handleViewFile(m.filePath),
																className: "h-7 text-xs text-primary hover:bg-primary/10 gap-1 cursor-pointer",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Schema Declaration" })]
															})
														})
													]
												})
											}, idx))
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "topology",
								className: "space-y-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "overflow-hidden relative border-border/60 shadow-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-4 top-4 z-10 flex gap-1 bg-background/80 backdrop-blur border border-border p-1 rounded-lg",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												className: "h-8 w-8 cursor-pointer",
												onClick: () => setZoom((z) => z * 1.2),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "h-4 w-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												className: "h-8 w-8 cursor-pointer",
												onClick: () => setZoom((z) => z * .8),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "h-4 w-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												className: "h-8 w-8 cursor-pointer",
												onClick: () => {
													setZoom(1);
													setPan({
														x: 0,
														y: 0
													});
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "h-4 w-4" })
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-grid",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 900 480",
											className: "h-[480px] w-full cursor-grab active:cursor-grabbing select-none",
											onMouseDown: handleMouseDown,
											onMouseMove: handleMouseMove,
											onMouseUp: handleMouseUp,
											onMouseLeave: handleMouseUp,
											ref: svgRef,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													width: "100%",
													height: "100%",
													fill: "transparent"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
													id: "arrow",
													viewBox: "0 0 10 10",
													refX: "28",
													refY: "5",
													markerWidth: "6",
													markerHeight: "6",
													orient: "auto-start-reverse",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
														d: "M 0 0 L 10 5 L 0 10 z",
														fill: "var(--muted-foreground)"
													})
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
													transform: `translate(${pan.x}, ${pan.y}) scale(${zoom})`,
													children: [folderGraph.edges.map((edge, i) => {
														const na = folderGraph.nodeMap.get(edge.source);
														const nb = folderGraph.nodeMap.get(edge.target);
														if (!na || !nb) return null;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
															x1: na.x,
															y1: na.y,
															x2: nb.x,
															y2: nb.y,
															stroke: "var(--border)",
															strokeWidth: 1.5,
															markerEnd: "url(#arrow)"
														}, i);
													}), folderGraph.nodes.map((n) => {
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
															className: "cursor-pointer",
															onClick: () => setSelectedFolder(n),
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
																	cx: n.x,
																	cy: n.y,
																	r: 20,
																	fill: "#f59e0b",
																	opacity: .15
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
																	cx: n.x,
																	cy: n.y,
																	r: 10,
																	fill: "#f59e0b"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
																	x: n.x,
																	y: n.y + 32,
																	textAnchor: "middle",
																	fill: "var(--foreground)",
																	fontSize: 10.5,
																	fontFamily: "var(--font-mono)",
																	fontWeight: "bold",
																	children: n.name
																})
															]
														}, n.id);
													})]
												})
											]
										})
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "qa",
								className: "max-w-3xl mx-auto space-y-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "border-border",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
										className: "text-lg font-bold flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4.5 w-4.5 text-primary" }), " Ask AI Architecture Reasoner"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDescription, {
										className: "text-xs",
										children: "Inquire about system design patterns, data flow, API controllers, or modular separation."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "p-6 pt-2 space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: handleQuerySubmit,
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "text",
												placeholder: "e.g. 'How does authentication flow from client to server?'",
												value: qaQuery,
												onChange: (e) => setQaQuery(e.target.value),
												className: "flex-1 text-xs border-border bg-muted/20"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												size: "sm",
												className: "gap-1 cursor-pointer",
												disabled: qaLoading,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" })
											})]
										}), qaLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-center p-8 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: "Analyzing architecture dependencies..."
											})]
										}) : qaAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "border border-border/60 rounded-xl bg-card/60 p-5 text-sm leading-relaxed text-foreground select-text font-medium space-y-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: qaAnswer })
										})]
									})]
								})
							})
						]
					}),
					selectedTier && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
						open: !!selectedTier,
						onOpenChange: (open) => {
							if (!open) setSelectedTier(null);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
							side: "right",
							className: "w-[500px] sm:w-[600px] border-l border-border bg-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, {
								className: "border-b border-border/40 pb-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
									className: "text-lg font-bold flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedTier.tier.title })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4 h-[calc(100vh-120px)] mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-border rounded-xl p-3 flex flex-col justify-between overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground",
										children: [
											"Tier Files (",
											selectedTier.files.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
										className: "flex-1 mt-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1 pr-3",
											children: selectedTier.files.map((filePath, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => handleViewFile(filePath),
												className: cn("w-full text-left p-2 rounded-lg text-xs font-mono truncate hover:bg-muted/60 transition-colors flex items-center gap-1.5 cursor-pointer", selectedFile?.filePath === filePath ? "bg-primary/10 text-primary border border-primary/20" : ""),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3.5 w-3.5 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: filePath.split(/[/\\]/).pop()
												})]
											}, idx))
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-border rounded-xl p-3 flex flex-col justify-between overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground",
										children: "Code Viewer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-1 mt-2 relative border border-border/60 bg-muted/20 rounded-lg overflow-hidden",
										children: codeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-0 flex items-center justify-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: "Reading source..."
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
											className: "p-3 overflow-auto h-full max-h-[50vh] font-mono text-[9px] leading-relaxed text-foreground select-text",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: fileContent || "// Click a file on the left to preview code" })
										})
									})]
								})]
							})]
						})
					}),
					selectedFile && !selectedTier && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
						open: !!selectedFile,
						onOpenChange: (open) => {
							if (!open) setSelectedFile(null);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
							side: "right",
							className: "w-[500px] sm:w-[600px] border-l border-border bg-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
								className: "border-b border-border/40 pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
									className: "text-lg font-mono font-bold",
									children: selectedFile.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground font-mono truncate",
									children: selectedFile.filePath
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 h-[calc(100vh-140px)] border border-border rounded-xl bg-muted/20 overflow-hidden",
								children: codeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex h-full items-center justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: "Reading file..."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "p-4 overflow-auto h-full font-mono text-xs leading-relaxed text-foreground select-text",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: fileContent || "// File is empty" })
								})
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: isBlueprintModalOpen,
				onOpenChange: setIsBlueprintModalOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-4xl max-h-[88vh] overflow-hidden flex flex-col bg-card border-border p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							className: "p-6 pb-4 border-b border-border/80 flex flex-row items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
									className: "text-lg font-bold text-foreground flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, { className: "h-5 w-5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "System Architecture & Request Flow Blueprint" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
									className: "text-xs text-muted-foreground",
									children: [
										"Repository: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: repos.find((r) => r.id === selectedRepoId)?.name || "Repository"
										}),
										" • Synthesized: ",
										(/* @__PURE__ */ new Date()).toLocaleDateString()
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pr-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: handleRegenerateBlueprint,
										disabled: isRegenerating,
										className: "h-8 text-xs cursor-pointer gap-1",
										title: "Regenerate & Re-synthesize blueprint",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("h-3.5 w-3.5", isRegenerating && "animate-spin text-primary") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isRegenerating ? "Regenerating..." : "Regenerate" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => {
											navigator.clipboard.writeText(buildBlueprintMarkdown());
											toast.success("Blueprint copied to clipboard!");
										},
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: exportBlueprintMarkdown,
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ".md" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: handleExportBlueprint,
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ".json" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => window.print(),
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print" })]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-4 gap-2.5 p-4 mx-6 my-2 bg-muted/20 border border-border/60 rounded-xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Pattern"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-amber-400 mt-1 truncate",
										title: codebaseAnalysisResult.architecturePattern,
										children: codebaseAnalysisResult.architecturePattern
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Source Files"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-foreground mt-0.5",
										children: codebaseAnalysisResult.totalFiles
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-emerald-400",
										children: "REST Endpoints"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-emerald-400 mt-0.5",
										children: endpointsList.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-cyan-400",
										children: "Database Models"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-cyan-400 mt-0.5",
										children: dbModelsList.length
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto px-6 py-4 space-y-4 select-text",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-5 rounded-xl border border-border/80 bg-background/60 text-sm leading-relaxed text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: buildBlueprintMarkdown() })
							})
						})
					]
				})
			})
		]
	});
}
//#endregion
export { ArchPage as component };

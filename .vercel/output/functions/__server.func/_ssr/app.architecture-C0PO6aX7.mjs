import { i as __toESM } from "../_runtime.mjs";
import { t as apiFetch } from "./auth-BmoC5qFW.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-BpE9Czok.mjs";
import { t as Input } from "./input-NvmijQlt.mjs";
import { O as Network, R as LoaderCircle, X as FileCode, b as Server, bt as ArrowRight, dt as ChevronRight, et as Database, g as ShieldCheck, gt as BookOpen, i as X, k as Move, lt as CircleAlert, n as ZoomIn, p as Sparkles, st as CircleQuestionMark, t as ZoomOut, tt as Cpu, w as RefreshCw, x as Send, z as LayoutGrid } from "../_libs/lucide-react.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-BM637P_-.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D-wlzfIu.mjs";
import { t as Badge } from "./badge-DHlcf1ty.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-DO3DZj4v.mjs";
import { a as SheetHeader, i as SheetDescription, n as Sheet, o as SheetTitle, r as SheetContent, t as ScrollArea } from "./scroll-area-BQBzE0Vh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.architecture-C0PO6aX7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var flowStages = [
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
var categoryColors = {
	ui: {
		bg: "bg-emerald-500/10",
		border: "border-emerald-500/20",
		text: "text-emerald-400",
		fill: "#10b981"
	},
	middleware: {
		bg: "bg-amber-500/10",
		border: "border-amber-500/20",
		text: "text-amber-400",
		fill: "#f59e0b"
	},
	api: {
		bg: "bg-fuchsia-500/10",
		border: "border-fuchsia-500/20",
		text: "text-fuchsia-400",
		fill: "#d946ef"
	},
	services: {
		bg: "bg-indigo-500/10",
		border: "border-indigo-500/20",
		text: "text-indigo-400",
		fill: "#6366f1"
	},
	database: {
		bg: "bg-cyan-500/10",
		border: "border-cyan-500/20",
		text: "text-cyan-400",
		fill: "#06b6d4"
	}
};
var runFolderLayout = (nodes, edges, width = 800, height = 450) => {
	if (nodes.length === 0) return [];
	const layoutNodes = nodes.map((node, i) => {
		const angle = i / nodes.length * 2 * Math.PI;
		const r = 80 + Math.random() * 60;
		return {
			...node,
			x: width / 2 + r * Math.cos(angle),
			y: height / 2 + r * Math.sin(angle),
			vx: 0,
			vy: 0
		};
	});
	const nodeMap = new Map(layoutNodes.map((n) => [n.id, n]));
	const idealDistance = 140;
	const repulsionForce = 8e4;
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
				if (dist < 260) {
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
			node.x = Math.max(40, Math.min(width - 40, node.x));
			node.y = Math.max(40, Math.min(height - 40, node.y));
		}
	}
	return layoutNodes;
};
function findCommonPrefix(paths) {
	if (paths.length === 0) return "";
	const normalizedPaths = paths.map((p) => p.replace(/\\/g, "/"));
	let prefix = normalizedPaths[0];
	for (let i = 1; i < normalizedPaths.length; i++) while (!normalizedPaths[i].startsWith(prefix) && prefix.length > 0) {
		const lastSlash = prefix.lastIndexOf("/");
		if (lastSlash === -1) {
			prefix = "";
			break;
		}
		prefix = prefix.substring(0, lastSlash);
	}
	if (prefix.length > 0 && !prefix.endsWith("/")) prefix += "/";
	return prefix;
}
function getRelativeDirName(filePath, commonPrefix) {
	const normalized = filePath.replace(/\\/g, "/");
	const parts = (normalized.startsWith(commonPrefix) ? normalized.substring(commonPrefix.length) : normalized).split("/");
	if (parts.length <= 1) return ".";
	parts.pop();
	return parts.join("/") || ".";
}
function parseMarkdown(text) {
	if (!text) return [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted-foreground italic",
		children: "Select a template or type an architecture question above."
	}, "empty")];
	const lines = text.split("\n");
	let inCodeBlock = false;
	let codeBlockContent = [];
	let codeLang = "";
	const renderedElements = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (line.trim().startsWith("```")) {
			if (inCodeBlock) {
				inCodeBlock = false;
				renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
					className: "my-3 overflow-x-auto rounded-xl border border-border bg-slate-900/50 p-4 font-mono text-xs text-foreground leading-relaxed",
					children: [codeLang && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50 pb-1",
						children: codeLang
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: codeBlockContent.join("\n") })]
				}, `code-${i}`));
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
			renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-6 mb-3 text-2xl font-extrabold tracking-tight text-foreground border-b border-border/30 pb-2",
				children: line.substring(2)
			}, i));
			continue;
		}
		if (line.startsWith("## ")) {
			renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-5 mb-2 text-xl font-bold tracking-tight text-foreground",
				children: line.substring(3)
			}, i));
			continue;
		}
		if (line.startsWith("### ")) {
			renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 mb-2 text-lg font-semibold tracking-tight text-foreground",
				children: line.substring(4)
			}, i));
			continue;
		}
		if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
			const content = line.trim().substring(2);
			renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "ml-6 list-disc text-sm text-muted-foreground my-1 leading-relaxed",
				children: parseInlineMarkdown(content)
			}, i));
			continue;
		}
		if (line.trim() === "") {
			renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2" }, i));
			continue;
		}
		if (line.trim() === "---") {
			renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-4 border-border" }, i));
			continue;
		}
		renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground leading-relaxed my-1",
			children: parseInlineMarkdown(line)
		}, i));
	}
	if (inCodeBlock && codeBlockContent.length > 0) renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
		className: "my-3 overflow-x-auto rounded-xl border border-border bg-slate-900/50 p-4 font-mono text-xs text-foreground leading-relaxed",
		children: [codeLang && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-2 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50 pb-1",
			children: codeLang
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: codeBlockContent.join("\n") })]
	}, "code-unclosed-end"));
	return renderedElements;
}
function parseInlineMarkdown(text) {
	return text.split(/(\*\*.*?\*\*|`.*?`)/g).map((part, index) => {
		if (part.startsWith("**") && part.endsWith("**")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "font-semibold text-foreground",
			children: part.slice(2, -2)
		}, index);
		if (part.startsWith("`") && part.endsWith("`")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
			className: "rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-primary font-medium",
			children: part.slice(1, -1)
		}, index);
		return part;
	});
}
function ArchPage() {
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [selectedRepoId, setSelectedRepoId] = (0, import_react.useState)("");
	const [reposLoading, setReposLoading] = (0, import_react.useState)(true);
	const [graphLoading, setGraphLoading] = (0, import_react.useState)(false);
	const [rawNodes, setRawNodes] = (0, import_react.useState)([]);
	const [rawEdges, setRawEdges] = (0, import_react.useState)([]);
	const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
	const [activeStage, setActiveStage] = (0, import_react.useState)(null);
	const [selectedFolder, setSelectedFolder] = (0, import_react.useState)(null);
	const [selectedFile, setSelectedFile] = (0, import_react.useState)(null);
	const [fileContent, setFileContent] = (0, import_react.useState)("");
	const [codeLoading, setCodeLoading] = (0, import_react.useState)(false);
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
	const svgRef = (0, import_react.useRef)(null);
	const [draggedNodeId, setDraggedNodeId] = (0, import_react.useState)(null);
	const [qaQuery, setQaQuery] = (0, import_react.useState)("");
	const [qaAnswer, setQaAnswer] = (0, import_react.useState)("");
	const [qaLoading, setQaLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		async function fetchRepos() {
			try {
				setReposLoading(true);
				const data = await (await apiFetch("/repositories")).json();
				if (data.success && data.repositories) {
					const indexed = data.repositories.filter((r) => r.status === "indexed");
					setRepos(indexed);
					if (indexed.length > 0) setSelectedRepoId(indexed[0].id);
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
				setActiveStage(null);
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
				const data = await (await apiFetch(`/repositories/${selectedRepoId}/graph`)).json();
				if (data.success) {
					setRawNodes(data.nodes || []);
					setRawEdges(data.edges || []);
				} else toast.error(data.error || "Failed to load codebase structure.");
			} catch (err) {
				console.error(err);
				toast.error("Error loading repository dependency map.");
			} finally {
				setGraphLoading(false);
			}
		}
		fetchGraph();
	}, [selectedRepoId]);
	(0, import_react.useEffect)(() => {
		const file = selectedFile;
		if (!file) return;
		async function fetchFile(activeFile) {
			try {
				setCodeLoading(true);
				setFileContent("");
				const data = await (await apiFetch(`/file?path=${encodeURIComponent(activeFile.filePath)}`)).json();
				if (data.success) setFileContent(data.content || "");
				else setFileContent("Failed to load content for file: " + activeFile.name);
			} catch (err) {
				console.error(err);
				setFileContent("Error reading file content.");
			} finally {
				setCodeLoading(false);
			}
		}
		fetchFile(file);
	}, [selectedFile]);
	const analysisResult = (0, import_react.useMemo)(() => {
		if (rawNodes.length === 0) return {
			commonPrefix: "",
			folders: [],
			folderEdges: [],
			categorizedFiles: {
				ui: [],
				middleware: [],
				api: [],
				services: [],
				database: []
			},
			architecturePattern: "Parsing codebase...",
			metrics: {
				entryPoints: 0,
				middleware: 0,
				logic: 0,
				dataAccess: 0,
				ui: 0
			}
		};
		const fileNodes = rawNodes.filter((n) => n.type === "file");
		const commonPrefix = findCommonPrefix(fileNodes.map((n) => n.filePath));
		const dirGroups = {};
		fileNodes.forEach((node) => {
			const relDir = getRelativeDirName(node.filePath, commonPrefix);
			if (!dirGroups[relDir]) dirGroups[relDir] = [];
			dirGroups[relDir].push(node);
		});
		const categorizedFiles = {
			ui: [],
			middleware: [],
			api: [],
			services: [],
			database: []
		};
		fileNodes.forEach((node) => {
			const pathStr = node.filePath.replace(/\\/g, "/");
			if (flowStages[4].pattern.test(pathStr)) categorizedFiles.database.push(node);
			else if (flowStages[1].pattern.test(pathStr)) categorizedFiles.middleware.push(node);
			else if (flowStages[2].pattern.test(pathStr)) categorizedFiles.api.push(node);
			else if (flowStages[0].pattern.test(pathStr)) categorizedFiles.ui.push(node);
			else categorizedFiles.services.push(node);
		});
		const getFolderCategory = (files) => {
			const counts = {
				ui: 0,
				middleware: 0,
				api: 0,
				services: 0,
				database: 0
			};
			files.forEach((f) => {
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
		const fileToDirMap = /* @__PURE__ */ new Map();
		fileNodes.forEach((node) => {
			const relDir = getRelativeDirName(node.filePath, commonPrefix);
			fileToDirMap.set(node.id, relDir);
		});
		const folderEdgesMap = /* @__PURE__ */ new Map();
		rawEdges.forEach((edge) => {
			const srcDir = fileToDirMap.get(edge.source);
			const destDir = fileToDirMap.get(edge.target);
			if (srcDir && destDir && srcDir !== destDir) {
				const key = `${srcDir}->${destDir}`;
				if (folderEdgesMap.has(key)) folderEdgesMap.get(key).weight += 1;
				else folderEdgesMap.set(key, {
					source: srcDir,
					target: destDir,
					weight: 1
				});
			}
		});
		const folderEdges = Array.from(folderEdgesMap.values());
		let pattern = "Modular Structure";
		const dirNames = folders.map((f) => f.name.toLowerCase());
		const hasMonorepo = dirNames.includes("packages") || dirNames.includes("apps");
		const hasMVC = dirNames.includes("controllers") || dirNames.includes("models") || dirNames.includes("views");
		const hasSPA = categorizedFiles.ui.length > fileNodes.length * .6;
		const hasAPI = categorizedFiles.api.length > 3;
		if (hasMonorepo) pattern = "Monorepo / Workspace Architecture";
		else if (hasMVC) pattern = "Model-View-Controller (MVC) Tiered";
		else if (hasSPA && !hasAPI) pattern = "Component-Based Client-Side SPA";
		else if (hasAPI && categorizedFiles.services.length > 0) pattern = "Layered API Service (Route-Service-Repository)";
		else if (fileNodes.length > 0) pattern = "Component-Based Modular Framework";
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
	const [folderNodesState, setFolderNodesState] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (analysisResult.folders.length > 0) {
			const positioned = runFolderLayout(analysisResult.folders, analysisResult.folderEdges, 850, 440);
			setFolderNodesState(positioned);
		} else setFolderNodesState([]);
	}, [
		analysisResult.folders,
		analysisResult.folderEdges,
		activeTab
	]);
	const handleMouseDown = (e) => {
		const target = e.target;
		if (target.tagName === "svg" || target.id === "canvas-bg") {
			setIsDragging(true);
			dragStart.current = {
				x: e.clientX - pan.x,
				y: e.clientY - pan.y
			};
		}
	};
	const handleMouseMove = (e) => {
		if (draggedNodeId) {
			const svgRect = svgRef.current?.getBoundingClientRect();
			if (svgRect) {
				const mouseX = (e.clientX - svgRect.left - pan.x) / zoom;
				const mouseY = (e.clientY - svgRect.top - pan.y) / zoom;
				setFolderNodesState((prev) => prev.map((n) => n.id === draggedNodeId ? {
					...n,
					x: mouseX,
					y: mouseY
				} : n));
			}
		} else if (isDragging) setPan({
			x: e.clientX - dragStart.current.x,
			y: e.clientY - dragStart.current.y
		});
	};
	const handleMouseUp = () => {
		setIsDragging(false);
		setDraggedNodeId(null);
	};
	const handleNodeMouseDown = (e, nodeId) => {
		e.stopPropagation();
		setDraggedNodeId(nodeId);
	};
	const handleZoom = (factor) => {
		setZoom((z) => Math.max(.4, Math.min(2.5, z * factor)));
	};
	const resetView = () => {
		setZoom(1);
		setPan({
			x: 0,
			y: 0
		});
		setSelectedFolder(null);
		if (analysisResult.folders.length > 0) {
			const positioned = runFolderLayout(analysisResult.folders, analysisResult.folderEdges, 850, 440);
			setFolderNodesState(positioned);
		}
	};
	const handleQaSubmit = async (queryText) => {
		const finalQuery = queryText || qaQuery;
		if (!finalQuery.trim() || !selectedRepoId) return;
		try {
			setQaLoading(true);
			setQaAnswer("");
			if (!queryText) setQaQuery("");
			const data = await (await apiFetch("/query", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: finalQuery,
					repoId: selectedRepoId
				})
			})).json();
			if (data.success && data.answer) setQaAnswer(data.answer);
			else toast.error(data.error || "Failed to retrieve architectural advice.");
		} catch (err) {
			console.error(err);
			toast.error("Error communicating with AI engine.");
		} finally {
			setQaLoading(false);
		}
	};
	const activeRepoName = repos.find((r) => r.id === selectedRepoId)?.name || "Codebase";
	if (reposLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[80vh] flex-col items-center justify-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Retrieving codebase architectures..."
		})]
	});
	if (repos.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl p-6 text-center space-y-4 mt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-12 w-12 place-items-center rounded-xl bg-amber-500/10 text-amber-500 mx-auto ring-1 ring-amber-500/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold",
				children: "No indexed codebases found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "You must index at least one repository to analyze its architecture system."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/app/repositories",
					children: "Index a Repository"
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground/70 bg-clip-text text-transparent",
					children: "System Architecture"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Explore layers, module boundaries, and folder dependency structures."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
						children: "Active Repository"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: selectedRepoId,
						onValueChange: setSelectedRepoId,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-56 bg-card border-border hover:border-primary/30 transition-all font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose repo" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: repos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: r.id,
							className: "cursor-pointer",
							children: r.name
						}, r.id)) })]
					})]
				})]
			}),
			graphLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-[55vh] flex-col items-center justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Analyzing repository layout..."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: activeTab,
					onValueChange: setActiveTab,
					className: "w-full",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							className: "grid w-fit grid-cols-3 bg-muted/60 p-1 rounded-xl mb-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
									value: "overview",
									className: "rounded-lg px-4 py-2 text-xs font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "mr-2 h-3.5 w-3.5" }), " Overview"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
									value: "dependencies",
									className: "rounded-lg px-4 py-2 text-xs font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "mr-2 h-3.5 w-3.5" }), " Folder Relationships"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
									value: "qa",
									className: "rounded-lg px-4 py-2 text-xs font-semibold data-[state=active]:bg-background data-[state=active]:shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-2 h-3.5 w-3.5" }), " Architecture QA"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "overview",
							className: "space-y-6 mt-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
										className: "md:col-span-2 overflow-hidden border border-border/80 bg-gradient-to-br from-card to-card/50 shadow-sm relative group hover:border-primary/20 transition-all",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute top-0 right-0 p-8 opacity-5 text-primary pointer-events-none",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-28 w-28" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
												className: "pb-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-semibold uppercase tracking-wider text-amber-500",
														children: "Auto-Detected Pattern"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
													className: "text-2xl font-bold mt-1 text-foreground",
													children: analysisResult.architecturePattern
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
												className: "text-sm text-muted-foreground leading-relaxed",
												children: [
													"This codebase demonstrates a ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
														className: "text-foreground font-semibold",
														children: analysisResult.architecturePattern
													}),
													" system structure. We analyzed all directory groupings and import links to structure this schematic request lifecycle and module boundary map."
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
										className: "border border-border/80 bg-card shadow-sm hover:border-primary/20 transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
											className: "pb-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
												className: "text-sm font-semibold tracking-wide text-muted-foreground uppercase",
												children: "Architectural Metrics"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
											className: "grid grid-cols-2 gap-3 mt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-lg font-bold text-foreground",
														children: analysisResult.metrics.entryPoints
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold",
														children: "Entry Points"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-lg font-bold text-foreground",
														children: analysisResult.metrics.middleware
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold",
														children: "Middlewares"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-lg font-bold text-foreground",
														children: analysisResult.metrics.logic
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold",
														children: "Logic Files"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg bg-muted/40 p-2.5 border border-border/20 text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-lg font-bold text-foreground",
														children: analysisResult.metrics.dataAccess
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold",
														children: "Data Access"
													})]
												})
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "border border-border/80 bg-card shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										className: "text-lg font-bold",
										children: "Request Processing Pipeline"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Click any layer in the request flow to inspect the matching codebase files."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
										className: "pt-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-col lg:flex-row items-stretch justify-between gap-4 lg:gap-2",
											children: flowStages.map((stage, i) => {
												const fileCount = analysisResult.categorizedFiles[stage.id]?.length || 0;
												const activeColor = categoryColors[stage.id];
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-col lg:flex-row items-center flex-1 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														onClick: () => {
															setActiveStage({
																...stage,
																files: analysisResult.categorizedFiles[stage.id] || []
															});
														},
														className: `w-full text-left rounded-xl border p-4 transition-all hover:shadow-md ${activeColor.bg} ${activeColor.border} hover:border-primary/50 relative overflow-hidden group flex flex-col justify-between h-36`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-start justify-between",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: `p-2 rounded-lg bg-background/80 ${activeColor.text}`,
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(stage.icon, { className: "h-5 w-5" })
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: `text-[10px] font-bold px-2 py-0.5 rounded-full bg-background border ${activeColor.border} ${activeColor.text}`,
																children: [
																	fileCount,
																	" ",
																	fileCount === 1 ? "file" : "files"
																]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-bold text-sm text-foreground group-hover:text-primary transition-colors",
															children: stage.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-muted-foreground leading-tight mt-1 line-clamp-2",
															children: stage.desc
														})] })]
													}), i < flowStages.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex items-center justify-center py-2 lg:py-0 lg:px-1",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-5 w-5 text-muted-foreground/40 rotate-90 lg:rotate-0" })
													})]
												}, stage.id);
											})
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mb-4 text-lg font-bold text-foreground",
									children: "Detected Code Modules"
								}), analysisResult.folders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center p-8 border border-dashed border-border rounded-xl text-muted-foreground text-sm",
									children: "No folders detected in code structure index."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
									children: analysisResult.folders.map((f) => {
										const color = categoryColors[f.category] || categoryColors.services;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
											className: "transition-all hover:border-primary/40 hover:shadow-glow bg-card hover:-translate-y-0.5 duration-200",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
												className: "p-5 flex flex-col justify-between h-full min-h-[140px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${color.bg} ${color.text} border ${color.border}`,
															children: f.category
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs text-muted-foreground",
															children: [
																f.fileCount,
																" ",
																f.fileCount === 1 ? "file" : "files"
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-bold text-foreground text-base mt-2.5 truncate",
														title: f.path,
														children: f.name === "root" ? "root (/) " : f.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground mt-1 truncate",
														title: f.path,
														children: f.path === "." ? "./" : f.path
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-4 pt-3 border-t border-border/40 flex justify-between items-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														variant: "ghost",
														size: "sm",
														className: "h-7 text-xs px-2 -ml-2 text-primary hover:text-primary/80 hover:bg-transparent",
														onClick: () => setSelectedFolder(f),
														children: ["View Folder Files ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-1 h-3.5 w-3.5" })]
													})
												})]
											})
										}, f.id);
									})
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
							value: "dependencies",
							className: "space-y-4 mt-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border border-border/80 bg-card overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-3 flex flex-row items-center justify-between space-y-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										className: "text-lg font-bold",
										children: "Folder Dependency Map"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Draggable network map of folders. Directed lines show file imports between directories."
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												size: "icon",
												className: "h-8 w-8",
												onClick: () => handleZoom(1.2),
												title: "Zoom In",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "h-4 w-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												size: "icon",
												className: "h-8 w-8",
												onClick: () => handleZoom(.85),
												title: "Zoom Out",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "h-4 w-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												size: "icon",
												className: "h-8 w-8",
												onClick: resetView,
												title: "Reset View",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" })
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
									className: "p-0 border-t border-border/40 relative bg-slate-950/20",
									children: [folderNodesState.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-[450px] items-center justify-center text-muted-foreground text-sm",
										children: "No folders to display."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										ref: svgRef,
										className: "w-full h-[450px] cursor-grab active:cursor-grabbing select-none",
										onMouseDown: handleMouseDown,
										onMouseMove: handleMouseMove,
										onMouseUp: handleMouseUp,
										onMouseLeave: handleMouseUp,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
												id: "arrowhead",
												viewBox: "0 0 10 10",
												refX: "22",
												refY: "5",
												markerWidth: "6",
												markerHeight: "6",
												orient: "auto-start-reverse",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M 0 1 L 10 5 L 0 9 z",
													fill: "var(--muted-foreground)",
													opacity: "0.4"
												})
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
												id: "canvas-bg",
												width: "100%",
												height: "100%",
												fill: "transparent"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
												transform: `translate(${pan.x}, ${pan.y}) scale(${zoom})`,
												children: [analysisResult.folderEdges.map((edge, idx) => {
													const srcNode = folderNodesState.find((n) => n.id === edge.source);
													const targetNode = folderNodesState.find((n) => n.id === edge.target);
													if (!srcNode || !targetNode) return null;
													const isHighlighted = selectedFolder && (selectedFolder.id === edge.source || selectedFolder.id === edge.target);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
														x1: srcNode.x,
														y1: srcNode.y,
														x2: targetNode.x,
														y2: targetNode.y,
														stroke: isHighlighted ? "var(--primary)" : "var(--muted-foreground)",
														strokeOpacity: isHighlighted ? "0.8" : "0.15",
														strokeWidth: isHighlighted ? 2.5 : Math.min(4, 1 + edge.weight * .5),
														markerEnd: "url(#arrowhead)",
														className: "transition-all duration-300"
													}) }, `link-${idx}`);
												}), folderNodesState.map((node) => {
													const radius = Math.max(12, Math.min(30, Math.sqrt(node.fileCount) * 4.5 + 8));
													const color = categoryColors[node.category] || categoryColors.services;
													const isSelected = selectedFolder && selectedFolder.id === node.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
														transform: `translate(${node.x}, ${node.y})`,
														className: "cursor-pointer group",
														onClick: (e) => {
															e.stopPropagation();
															setSelectedFolder(node);
														},
														onMouseDown: (e) => handleNodeMouseDown(e, node.id),
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
																r: radius,
																fill: color.fill,
																fillOpacity: isSelected ? "0.3" : "0.12",
																stroke: color.fill,
																strokeWidth: isSelected ? 3.5 : 2,
																className: "transition-all duration-200 group-hover:fill-opacity-25"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
																r: 4,
																fill: color.fill
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
																dy: radius + 15,
																textAnchor: "middle",
																className: "text-[10px] font-bold fill-foreground select-none",
																children: node.name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
																dy: radius + 25,
																textAnchor: "middle",
																className: "text-[8px] font-medium fill-muted-foreground select-none opacity-0 group-hover:opacity-100 transition-opacity",
																children: [node.fileCount, " files"]
															})
														]
													}, node.id);
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-3 left-3 bg-background/85 border border-border/50 rounded-lg px-2.5 py-1.5 text-[10px] text-muted-foreground leading-tight pointer-events-none flex items-center gap-1.5 shadow-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Move, { className: "h-3 w-3" }), " Drag background to Pan • Click nodes to view Details • Scroll to Zoom"]
									})]
								})]
							}), selectedFolder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "border border-primary/20 bg-card/60 shadow-md transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
									className: "pb-3 flex flex-row items-start justify-between space-y-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											variant: "outline",
											className: `font-semibold ${categoryColors[selectedFolder.category]?.bg} ${categoryColors[selectedFolder.category]?.text} ${categoryColors[selectedFolder.category]?.border}`,
											children: [selectedFolder.category, " Layer"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [selectedFolder.fileCount, " files"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
										className: "text-lg font-bold mt-1 text-foreground",
										children: selectedFolder.path === "." ? "root (/)" : selectedFolder.path
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										className: "h-8 w-8 text-muted-foreground hover:text-foreground",
										onClick: () => setSelectedFolder(null),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
									className: "space-y-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-4 md:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2",
											children: "Folder Imports & Calls"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs space-y-1.5 text-muted-foreground",
											children: [analysisResult.folderEdges.filter((e) => e.source === selectedFolder.id).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "italic text-[11px] text-muted-foreground/60",
												children: "No external folder imports."
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] uppercase font-bold mr-1",
													children: "Depends on:"
												}), analysisResult.folderEdges.filter((e) => e.source === selectedFolder.id).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													variant: "secondary",
													className: "font-medium text-[10px] cursor-pointer hover:bg-secondary/80",
													onClick: () => {
														const next = folderNodesState.find((n) => n.id === e.target);
														if (next) setSelectedFolder(next);
													},
													children: [
														e.target === "." ? "root" : e.target.split("/").pop(),
														" (",
														e.weight,
														")"
													]
												}, e.target))]
											}), analysisResult.folderEdges.filter((e) => e.target === selectedFolder.id).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "italic text-[11px] text-muted-foreground/60 mt-1",
												children: "Not imported by other local folders."
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap gap-1.5 mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] uppercase font-bold mr-1",
													children: "Imported by:"
												}), analysisResult.folderEdges.filter((e) => e.target === selectedFolder.id).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													variant: "secondary",
													className: "font-medium text-[10px] cursor-pointer hover:bg-secondary/80",
													onClick: () => {
														const next = folderNodesState.find((n) => n.id === e.source);
														if (next) setSelectedFolder(next);
													},
													children: [
														e.source === "." ? "root" : e.source.split("/").pop(),
														" (",
														e.weight,
														")"
													]
												}, e.source))]
											})]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2",
											children: ["Files inside ", selectedFolder.name]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
											className: "h-32 border border-border/40 rounded-lg p-2 bg-muted/20",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1",
												children: selectedFolder.files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => setSelectedFile({
														name: file.name,
														filePath: file.filePath
													}),
													className: "w-full text-left px-2 py-1.5 text-xs text-muted-foreground hover:text-primary hover:bg-muted/60 rounded flex items-center gap-2 truncate transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate",
														children: file.name
													})]
												}, file.id))
											})
										})] })]
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "qa",
							className: "space-y-4 mt-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 md:grid-cols-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-semibold tracking-wide text-muted-foreground uppercase",
										children: "Architectural Templates"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => handleQaSubmit("Explain the directory layout of this repository and where the main entry points, database logic, and UI files are located."),
												className: "text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-primary mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Codebase Layout" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground font-normal",
													children: "Explain the high-level folder setup and structural modules."
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => handleQaSubmit("Explain the request processing lifecycle in this project. How does a request flow from a client interaction or API call down to the database and back?"),
												className: "text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-primary mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Request Flow" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground font-normal",
													children: "Understand the operational data paths from UI to database."
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => handleQaSubmit("How does authentication work in this codebase? Where are the security models, routes, or middlewares configured?"),
												className: "text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-primary mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Auth & Security" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground font-normal",
													children: "Look into token middleware, logins, and API permissions."
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => handleQaSubmit("What databases, ORMs, and schemas are defined in this repository? Summarize the schema structures and relationships."),
												className: "text-left p-3.5 border border-border/80 rounded-xl bg-card hover:border-primary/40 hover:bg-muted/20 transition-all text-xs font-semibold leading-relaxed group",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-primary mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Schema & Models" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground font-normal",
													children: "Summary of relational tables, entities, or DB integrations."
												})]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:col-span-2 space-y-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
										className: "border border-border/80 bg-card h-full flex flex-col justify-between shadow-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
												className: "pb-3 border-b border-border/40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
														className: "text-base font-bold",
														children: "Architecture QA Assistant"
													})]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "p-5 flex-1 min-h-[300px] overflow-y-auto max-h-[420px] bg-slate-950/5",
												children: qaLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex h-full flex-col items-center justify-center gap-2 py-16",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-7 w-7 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground italic",
														children: "Analyzing architecture and fetching patterns..."
													})]
												}) : qaAnswer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "rounded-xl border border-border/60 bg-muted/30 p-4 leading-relaxed prose prose-sm prose-invert max-w-none text-left",
														children: parseMarkdown(qaAnswer)
													})
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex h-full flex-col items-center justify-center text-center p-8 border border-dashed border-border rounded-xl",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-8 w-8 text-muted-foreground mb-2" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "text-sm font-bold text-foreground",
															children: "Ask anything about the system architecture"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs text-muted-foreground max-w-xs mt-1",
															children: "Click one of the templates on the left or type your own question below."
														})
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "p-4 border-t border-border/40 bg-muted/10",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
													onSubmit: (e) => {
														e.preventDefault();
														handleQaSubmit();
													},
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														placeholder: `Ask about ${activeRepoName}'s structures...`,
														value: qaQuery,
														onChange: (e) => setQaQuery(e.target.value),
														className: "bg-card border-border pr-10 text-xs",
														disabled: qaLoading
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "submit",
														disabled: qaLoading || !qaQuery.trim(),
														size: "icon",
														className: "shrink-0 rounded-lg",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
													})]
												})
											})
										]
									})
								})]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: activeStage !== null,
				onOpenChange: (open) => {
					if (!open) setActiveStage(null);
				},
				children: activeStage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
					className: "sm:max-w-lg border-l border-border/80 bg-background/95 backdrop-blur-md flex flex-col h-full shadow-2xl p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
						className: "pb-4 border-b border-border/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									className: `font-semibold ${categoryColors[activeStage.id]?.bg} ${categoryColors[activeStage.id]?.text} ${categoryColors[activeStage.id]?.border}`,
									children: ["Layer ", flowStages.findIndex((s) => s.id === activeStage.id) + 1]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
								className: "text-xl font-bold mt-2 text-foreground",
								children: activeStage.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, {
								className: "text-xs text-muted-foreground mt-1 leading-relaxed",
								children: activeStage.desc
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 py-4 flex flex-col space-y-4 min-h-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: [
								"Matching Code Files (",
								activeStage.files.length,
								")"
							]
						}), activeStage.files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 flex items-center justify-center border border-dashed border-border/60 rounded-xl p-8 text-muted-foreground text-xs italic",
							children: "No files matched the stage classification filter."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
							className: "flex-1 border border-border/40 rounded-xl p-2 bg-muted/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1",
								children: activeStage.files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setSelectedFile({
										name: file.name,
										filePath: file.filePath
									}),
									className: "w-full text-left px-3 py-2 text-xs text-muted-foreground hover:text-primary hover:bg-muted/60 rounded-lg flex items-center justify-between gap-2 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 truncate",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-4 w-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-foreground/80 truncate",
											children: file.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-muted-foreground shrink-0 uppercase",
										children: "View Code"
									})]
								}, file.id))
							})
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: selectedFile !== null,
				onOpenChange: (open) => {
					if (!open) setSelectedFile(null);
				},
				children: selectedFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
					className: "sm:max-w-2xl border-l border-border/80 bg-background/95 backdrop-blur-md flex flex-col h-full shadow-2xl p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
						className: "pb-4 border-b border-border/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
									className: "text-base font-bold text-foreground truncate max-w-xs md:max-w-md",
									title: selectedFile.filePath,
									children: selectedFile.name
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-muted-foreground truncate",
							title: selectedFile.filePath,
							children: selectedFile.filePath
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 py-4 flex flex-col min-h-0 relative",
						children: codeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex h-full flex-col items-center justify-center gap-2 py-20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-7 w-7 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground italic",
								children: "Fetching file content..."
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
							className: "flex-1 border border-border/50 rounded-xl bg-slate-950/90 text-slate-100 p-4 font-mono text-xs overflow-auto max-h-[70vh] shadow-inner",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
								className: "flex min-w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "select-none text-slate-600 text-right pr-4 border-r border-slate-800 mr-4 shrink-0",
									children: fileContent.split("\n").map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-4 leading-4",
										children: idx + 1
									}, idx))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "text-left leading-4 block shrink-0 whitespace-pre",
									children: fileContent || "/* Empty File /*"
								})]
							})
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { ArchPage as component };

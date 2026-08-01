import { i as __toESM } from "../_runtime.mjs";
import { t as apiFetch } from "./auth-BmoC5qFW.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-BpE9Czok.mjs";
import { F as Maximize2, O as Network, R as LoaderCircle, V as Layers, X as FileCode, ht as Box, lt as CircleAlert, n as ZoomIn, st as CircleQuestionMark, t as ZoomOut, tt as Cpu } from "../_libs/lucide-react.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-BM637P_-.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D-wlzfIu.mjs";
import { t as Badge } from "./badge-DHlcf1ty.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.graph-CakZ3nKX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var typeColors = {
	file: "var(--chart-1)",
	function: "var(--chart-2)",
	class: "var(--chart-3)",
	interface: "var(--chart-4)",
	import: "var(--chart-5)",
	module: "var(--chart-1)"
};
var TypeIcon = ({ type, className = "h-4 w-4" }) => {
	switch (type) {
		case "file": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode, { className: `${className} text-indigo-400` });
		case "function":
		case "method": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: `${className} text-emerald-400` });
		case "class": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: `${className} text-fuchsia-400` });
		case "interface": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: `${className} text-cyan-400` });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: `${className} text-muted-foreground` });
	}
};
var runLayout = (nodes, edges, width = 800, height = 520) => {
	if (nodes.length === 0) return [];
	const layoutNodes = nodes.map((node, i) => {
		const angle = i / nodes.length * 2 * Math.PI;
		const r = 100 + Math.random() * 80;
		return {
			...node,
			x: width / 2 + r * Math.cos(angle),
			y: height / 2 + r * Math.sin(angle),
			vx: 0,
			vy: 0
		};
	});
	const nodeMap = new Map(layoutNodes.map((n) => [n.id, n]));
	const idealDistance = 160;
	const repulsionForce = 15e4;
	const attractionForce = .04;
	const gravity = .015;
	const decay = .85;
	const iterations = 180;
	for (let step = 0; step < iterations; step++) {
		for (let i = 0; i < layoutNodes.length; i++) {
			const n1 = layoutNodes[i];
			for (let j = i + 1; j < layoutNodes.length; j++) {
				const n2 = layoutNodes[j];
				const dx = n2.x - n1.x;
				const dy = n2.y - n1.y;
				const distSq = dx * dx + dy * dy + .1;
				const dist = Math.sqrt(distSq);
				if (dist < 320) {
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
function GraphPage() {
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [selectedRepoId, setSelectedRepoId] = (0, import_react.useState)("");
	const [reposLoading, setReposLoading] = (0, import_react.useState)(true);
	const [graphLoading, setGraphLoading] = (0, import_react.useState)(false);
	const [rawNodes, setRawNodes] = (0, import_react.useState)([]);
	const [rawEdges, setRawEdges] = (0, import_react.useState)([]);
	const [viewMode, setViewMode] = (0, import_react.useState)("full");
	const [selectedNodeId, setSelectedNodeId] = (0, import_react.useState)(null);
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
				setSelectedNodeId(null);
				setZoom(1);
				setPan({
					x: 0,
					y: 0
				});
				const data = await (await apiFetch(`/repositories/${selectedRepoId}/graph`)).json();
				if (data.success) {
					setRawNodes(data.nodes || []);
					setRawEdges(data.edges || []);
				} else toast.error(data.error || "Failed to load codebase graph.");
			} catch (err) {
				console.error("Failed to load graph data:", err);
				toast.error("Error loading codebase dependency graph.");
			} finally {
				setGraphLoading(false);
			}
		}
		fetchGraph();
	}, [selectedRepoId]);
	const graph = (0, import_react.useMemo)(() => {
		let filteredNodes = rawNodes;
		let filteredEdges = rawEdges;
		if (viewMode === "files") {
			filteredNodes = rawNodes.filter((n) => n.type === "file");
			const fileIds = new Set(filteredNodes.map((n) => n.id));
			filteredEdges = rawEdges.filter((e) => fileIds.has(e.source) && fileIds.has(e.target));
		} else {
			filteredNodes = rawNodes.filter((n) => n.type !== "import");
			const nodeIds = new Set(filteredNodes.map((n) => n.id));
			filteredEdges = rawEdges.filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target));
		}
		const positionedNodes = runLayout(filteredNodes, filteredEdges, 960, 580);
		return {
			nodes: positionedNodes,
			edges: filteredEdges,
			nodeMap: new Map(positionedNodes.map((n) => [n.id, n]))
		};
	}, [
		rawNodes,
		rawEdges,
		viewMode
	]);
	const selectedNodeDetails = (0, import_react.useMemo)(() => {
		if (!selectedNodeId) return null;
		const node = rawNodes.find((n) => n.id === selectedNodeId);
		if (!node) return null;
		const incoming = rawEdges.filter((e) => e.target === selectedNodeId).map((e) => {
			const sourceNode = rawNodes.find((n) => n.id === e.source);
			return {
				id: e.source,
				name: sourceNode ? sourceNode.name : e.source,
				type: sourceNode ? sourceNode.type : "unknown",
				edgeType: e.type
			};
		});
		const outgoing = rawEdges.filter((e) => e.source === selectedNodeId).map((e) => {
			const targetNode = rawNodes.find((n) => n.id === e.target);
			return {
				id: e.target,
				name: targetNode ? targetNode.name : e.target,
				type: targetNode ? targetNode.type : "unknown",
				edgeType: e.type
			};
		});
		let definitions = [];
		if (node.type === "file") definitions = rawNodes.filter((n) => n.filePath === node.filePath && n.type !== "file" && n.type !== "import");
		return {
			...node,
			incoming,
			outgoing,
			definitions
		};
	}, [
		selectedNodeId,
		rawNodes,
		rawEdges
	]);
	const connectedNodeIds = (0, import_react.useMemo)(() => {
		if (!selectedNodeId) return null;
		const connected = /* @__PURE__ */ new Set([selectedNodeId]);
		graph.edges.forEach((e) => {
			if (e.source === selectedNodeId) connected.add(e.target);
			if (e.target === selectedNodeId) connected.add(e.source);
		});
		return connected;
	}, [selectedNodeId, graph.edges]);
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
		if (!isDragging) return;
		setPan({
			x: e.clientX - dragStart.current.x,
			y: e.clientY - dragStart.current.y
		});
	};
	const handleMouseUp = () => {
		setIsDragging(false);
	};
	const handleZoom = (factor) => {
		setZoom((z) => Math.max(.3, Math.min(3, z * factor)));
	};
	const resetView = () => {
		setZoom(1);
		setPan({
			x: 0,
			y: 0
		});
		setSelectedNodeId(null);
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
				children: "No Indexed Repositories Found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "You need to successfully index at least one repository before viewing dependency graphs. Any repositories that are currently indexing or have failed will not appear here."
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
		className: "mx-auto max-w-7xl space-y-6 p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent",
						children: "Dependency Graph"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						className: "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border-emerald-500/20 text-xs font-semibold",
						children: "Live"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Visualize module imports, code references, and structure entities."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-64",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: selectedRepoId,
						onValueChange: setSelectedRepoId,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "w-full bg-background border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select repository" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: repos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: r.id,
							children: r.name
						}, r.id)) })]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex rounded-lg border border-border bg-background p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: viewMode === "files" ? "secondary" : "ghost",
						size: "sm",
						onClick: () => {
							setViewMode("files");
							setSelectedNodeId(null);
						},
						className: "text-xs",
						children: "Files Only"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: viewMode === "full" ? "secondary" : "ghost",
						size: "sm",
						onClick: () => {
							setViewMode("full");
							setSelectedNodeId(null);
						},
						className: "text-xs",
						children: "All Entities"
					})]
				})]
			})]
		}), graphLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-[550px] flex-col items-center justify-center gap-3 bg-card border border-border rounded-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Analyzing code imports and constructing graph structure..."
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col lg:flex-row gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex-1 overflow-hidden relative border-border/60 shadow-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute left-4 top-4 z-10 flex flex-col gap-1 text-[11px] bg-background/80 backdrop-blur border border-border p-2.5 rounded-lg space-y-1.5 shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-foreground uppercase tracking-wider text-[10px] text-muted-foreground",
							children: "Legend"
						}), viewMode === "files" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-indigo-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Files"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-indigo-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Files"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Functions"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-fuchsia-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Classes"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-cyan-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Interfaces"
								})]
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute right-4 top-4 z-10 flex gap-1 bg-background/80 backdrop-blur border border-border p-1 rounded-lg shadow-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "h-8 w-8 cursor-pointer",
								onClick: () => handleZoom(1.2),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "h-8 w-8 cursor-pointer",
								onClick: () => handleZoom(.8),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								className: "h-8 w-8 cursor-pointer",
								onClick: resetView,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "h-4 w-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-grid",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 960 580",
							className: "h-[580px] w-full cursor-grab active:cursor-grabbing select-none",
							onMouseDown: handleMouseDown,
							onMouseMove: handleMouseMove,
							onMouseUp: handleMouseUp,
							onMouseLeave: handleMouseUp,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
									id: "canvas-bg",
									width: "100%",
									height: "100%",
									fill: "transparent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
									id: "arrow-default",
									viewBox: "0 0 10 10",
									refX: "23",
									refY: "5",
									markerWidth: "6",
									markerHeight: "6",
									orient: "auto-start-reverse",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 0 0 L 10 5 L 0 10 z",
										fill: "oklch(1 0 0 / 0.12)"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
									id: "arrow-highlight",
									viewBox: "0 0 10 10",
									refX: "23",
									refY: "5",
									markerWidth: "6",
									markerHeight: "6",
									orient: "auto-start-reverse",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 0 0 L 10 5 L 0 10 z",
										fill: "oklch(0.72 0.19 265)"
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
									transform: `translate(${pan.x}, ${pan.y}) scale(${zoom})`,
									children: [graph.edges.map((edge, i) => {
										const na = graph.nodeMap.get(edge.source);
										const nb = graph.nodeMap.get(edge.target);
										if (!na || !nb) return null;
										const isHighlighted = selectedNodeId ? edge.source === selectedNodeId || edge.target === selectedNodeId : false;
										const opacity = selectedNodeId ? isHighlighted ? .8 : .08 : .35;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
											x1: na.x,
											y1: na.y,
											x2: nb.x,
											y2: nb.y,
											stroke: isHighlighted ? "var(--primary)" : "oklch(1 0 0 / 0.25)",
											strokeWidth: isHighlighted ? 2 : 1.2,
											strokeDasharray: edge.type === "defines" ? "3 3" : void 0,
											opacity,
											markerEnd: edge.type === "imports" ? `url(#${isHighlighted ? "arrow-highlight" : "arrow-default"})` : void 0,
											className: "transition-all duration-300"
										}, i);
									}), graph.nodes.map((n) => {
										const isSelected = n.id === selectedNodeId;
										const isConnected = connectedNodeIds ? connectedNodeIds.has(n.id) : true;
										const opacity = connectedNodeIds ? isConnected ? 1 : .2 : 1;
										const color = typeColors[n.type] || "var(--muted-foreground)";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
											className: "cursor-pointer transition-all duration-300",
											onClick: () => setSelectedNodeId(n.id),
											opacity,
											children: [
												isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: n.x,
													cy: n.y,
													r: 22,
													fill: "transparent",
													stroke: "var(--primary)",
													strokeWidth: 2.5,
													className: "animate-pulse"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: n.x,
													cy: n.y,
													r: 16,
													fill: color,
													opacity: isSelected ? .3 : .12,
													className: "hover:opacity-25 transition-opacity"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
													cx: n.x,
													cy: n.y,
													r: 7.5,
													fill: color
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
													x: n.x,
													y: n.y + 24,
													textAnchor: "middle",
													fill: isSelected ? "var(--primary)" : "var(--foreground)",
													fontSize: isSelected ? 11.5 : 10,
													fontWeight: isSelected ? "bold" : "normal",
													fontFamily: "var(--font-mono)",
													className: "bg-background px-1",
													children: n.name.split(/[\\/]/).pop()
												})
											]
										}, n.id);
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border/40 p-4 bg-muted/20 text-xs text-muted-foreground flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								graph.nodes.length,
								" nodes, ",
								graph.edges.length,
								" connections rendered."
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Click a node to isolate dependencies. Drag background to pan." })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "w-full lg:w-96 shrink-0 border-border/60 shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					className: "border-b border-border/40 pb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base flex items-center gap-2",
						children: "Entity Details"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "p-0",
					children: selectedNodeDetails ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "divide-y divide-border/40 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-8 w-8 place-items-center rounded-lg bg-muted shrink-0 mt-0.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeIcon, { type: selectedNodeDetails.type })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-foreground break-all",
											children: selectedNodeDetails.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground capitalize mt-0.5",
											children: selectedNodeDetails.type
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-mono text-muted-foreground break-all bg-muted/30 p-2 rounded border border-border/50",
									children: ["Path: ", selectedNodeDetails.filePath]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Imports / Calls (",
										selectedNodeDetails.outgoing.length,
										")"
									] })
								}), selectedNodeDetails.outgoing.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5 max-h-40 overflow-y-auto",
									children: selectedNodeDetails.outgoing.map((dep, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => setSelectedNodeId(dep.id),
										className: "flex items-center gap-2 p-1.5 rounded hover:bg-muted/60 cursor-pointer text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeIcon, {
											type: dep.type,
											className: "h-3.5 w-3.5 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate flex-1 font-mono text-foreground",
											children: dep.name.split(/[\\/]/).pop()
										})]
									}, i))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground italic",
									children: "No outgoing dependencies."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Imported / Used By (",
										selectedNodeDetails.incoming.length,
										")"
									] })
								}), selectedNodeDetails.incoming.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5 max-h-40 overflow-y-auto",
									children: selectedNodeDetails.incoming.map((dep, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => setSelectedNodeId(dep.id),
										className: "flex items-center gap-2 p-1.5 rounded hover:bg-muted/60 cursor-pointer text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeIcon, {
											type: dep.type,
											className: "h-3.5 w-3.5 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate flex-1 font-mono text-foreground",
											children: dep.name.split(/[\\/]/).pop()
										})]
									}, i))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground italic",
									children: "No incoming connections."
								})]
							}),
							selectedNodeDetails.type === "file" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Extracted AST Entities (",
										selectedNodeDetails.definitions.length,
										")"
									] })
								}), selectedNodeDetails.definitions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5 max-h-48 overflow-y-auto",
									children: selectedNodeDetails.definitions.map((def, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => setSelectedNodeId(def.id),
										className: "flex items-center gap-2 p-1.5 rounded hover:bg-muted/60 cursor-pointer text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypeIcon, {
												type: def.type,
												className: "h-3.5 w-3.5 shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate flex-1 font-mono text-foreground",
												children: def.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "outline",
												className: "text-[9px] uppercase py-0 px-1 border-border/80 text-muted-foreground scale-90 shrink-0",
												children: def.type
											})
										]
									}, i))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground italic",
									children: "No classes or functions indexed inside this file."
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-10 text-center space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-semibold text-sm",
								children: "No Node Selected"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground max-w-xs mx-auto",
								children: "Select any file node or entity node in the graph view to inspect its connections, imports, and definitions in detail."
							})
						]
					})
				})]
			})]
		})]
	});
}
//#endregion
export { GraphPage as component };

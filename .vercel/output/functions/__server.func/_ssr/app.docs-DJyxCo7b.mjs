import { i as __toESM } from "../_runtime.mjs";
import { t as apiFetch } from "./auth-BmoC5qFW.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-BpE9Czok.mjs";
import { R as LoaderCircle, T as Printer, X as FileText, _t as BookOpen, et as Download, p as Sparkles, ut as CircleAlert, w as RefreshCw } from "../_libs/lucide-react.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-BM637P_-.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DxHg2FK2.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-DO3DZj4v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.docs-DJyxCo7b.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DocsPage() {
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [selectedRepoId, setSelectedRepoId] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)("readme");
	const [readmeDoc, setReadmeDoc] = (0, import_react.useState)("");
	const [readmeGenDoc, setReadmeGenDoc] = (0, import_react.useState)("");
	const [apiDoc, setApiDoc] = (0, import_react.useState)("");
	const [archDoc, setArchDoc] = (0, import_react.useState)("");
	const [reposLoading, setReposLoading] = (0, import_react.useState)(true);
	const [readmeLoading, setReadmeLoading] = (0, import_react.useState)(false);
	const [isGeneratingReadme, setIsGeneratingReadme] = (0, import_react.useState)(false);
	const [isGeneratingApi, setIsGeneratingApi] = (0, import_react.useState)(false);
	const [isGeneratingArch, setIsGeneratingArch] = (0, import_react.useState)(false);
	const [lastGeneratedReadme, setLastGeneratedReadme] = (0, import_react.useState)(null);
	const [lastGeneratedApi, setLastGeneratedApi] = (0, import_react.useState)(null);
	const [lastGeneratedArch, setLastGeneratedArch] = (0, import_react.useState)(null);
	const isGeneratingAny = isGeneratingReadme || isGeneratingApi || isGeneratingArch;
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
				toast.error("Failed to retrieve repository lists.");
			} finally {
				setReposLoading(false);
			}
		}
		fetchRepos();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!selectedRepoId) return;
		const cachedReadmeGen = localStorage.getItem(`doc_readme_gen_${selectedRepoId}`);
		const cachedApi = localStorage.getItem(`doc_api_${selectedRepoId}`);
		const cachedArch = localStorage.getItem(`doc_arch_${selectedRepoId}`);
		const cachedTimeReadme = localStorage.getItem(`doc_readme_time_${selectedRepoId}`);
		const cachedTimeApi = localStorage.getItem(`doc_api_time_${selectedRepoId}`);
		const cachedTimeArch = localStorage.getItem(`doc_arch_time_${selectedRepoId}`);
		setReadmeGenDoc(cachedReadmeGen || "");
		setApiDoc(cachedApi || "");
		setArchDoc(cachedArch || "");
		setLastGeneratedReadme(cachedTimeReadme ? new Date(cachedTimeReadme) : null);
		setLastGeneratedApi(cachedTimeApi ? new Date(cachedTimeApi) : null);
		setLastGeneratedArch(cachedTimeArch ? new Date(cachedTimeArch) : null);
		async function loadReadme() {
			setReadmeLoading(true);
			setReadmeDoc("");
			try {
				const data = await (await apiFetch(`/repositories/${selectedRepoId}/files`)).json();
				if (data.success && data.files) {
					const readme = data.files.find((f) => f.name.toLowerCase() === "readme.md" || f.filePath.toLowerCase().endsWith("readme.md"));
					if (readme) {
						const fileData = await (await apiFetch(`/file?path=${encodeURIComponent(readme.filePath)}`)).json();
						if (fileData.success) setReadmeDoc(fileData.content);
						else setReadmeDoc("# README\n\nFailed to load content for README file.");
					} else setReadmeDoc("# No README Found\n\nThis repository does not have a `README.md` file in its root folder.\n\nUse the tabs below or click **Generate Description** below to analyze this repository's codebase and create a detailed overview.");
				}
			} catch (err) {
				console.error("Error fetching repository files:", err);
				setReadmeDoc("# Error Loading Documentation\n\nFailed to retrieve files for this repository.");
			} finally {
				setReadmeLoading(false);
			}
		}
		loadReadme();
	}, [selectedRepoId]);
	const getRepoName = () => {
		return repos.find((r) => r.id === selectedRepoId)?.name || "codebase";
	};
	const downloadMarkdown = (content, filename) => {
		if (!content) return;
		const blob = new Blob([content], { type: "text/markdown;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.setAttribute("download", filename);
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const handleGenerateReadmeDoc = async () => {
		if (!selectedRepoId) return;
		setIsGeneratingReadme(true);
		const toastId = toast.loading("Analyzing codebase and generating project description...");
		try {
			const res = await apiFetch("/query", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: "Analyze this repository codebase and generate a comprehensive, high-level project description. Explain the main purpose of the project, key features, technology stack, project structure, and how to get started. Format the output in clean Markdown.",
					repoId: selectedRepoId
				})
			});
			const data = await res.json();
			if (!res.ok || !data.success) throw new Error(data.error || "Failed to generate project description.");
			const text = data.answer;
			const now = /* @__PURE__ */ new Date();
			setReadmeGenDoc(text);
			setLastGeneratedReadme(now);
			localStorage.setItem(`doc_readme_gen_${selectedRepoId}`, text);
			localStorage.setItem(`doc_readme_time_${selectedRepoId}`, now.toISOString());
			toast.success("Project description generated successfully!", { id: toastId });
		} catch (err) {
			console.error("Error generating readme description:", err);
			toast.error(err.message || "Failed to generate project description.", { id: toastId });
		} finally {
			setIsGeneratingReadme(false);
		}
	};
	const handleGenerateApiDoc = async () => {
		if (!selectedRepoId) return;
		setIsGeneratingApi(true);
		const toastId = toast.loading("Analyzing codebase and generating API reference...");
		try {
			const res = await apiFetch("/query", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: "Provide a detailed API Reference listing all routes, controllers, HTTP methods, parameters, and endpoints found in the codebase. Group them logically (e.g., Authentication, Repositories). Format the output in clean Markdown.",
					repoId: selectedRepoId
				})
			});
			const data = await res.json();
			if (!res.ok || !data.success) throw new Error(data.error || "Failed to generate API Reference.");
			const text = data.answer;
			const now = /* @__PURE__ */ new Date();
			setApiDoc(text);
			setLastGeneratedApi(now);
			localStorage.setItem(`doc_api_${selectedRepoId}`, text);
			localStorage.setItem(`doc_api_time_${selectedRepoId}`, now.toISOString());
			toast.success("API reference generated successfully!", { id: toastId });
		} catch (err) {
			console.error("Error generating API reference:", err);
			toast.error(err.message || "Failed to generate API reference.", { id: toastId });
		} finally {
			setIsGeneratingApi(false);
		}
	};
	const handleGenerateArchDoc = async () => {
		if (!selectedRepoId) return;
		setIsGeneratingArch(true);
		const toastId = toast.loading("Analyzing codebase and generating Architecture Overview...");
		try {
			const res = await apiFetch("/query", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					query: "Analyze the directory layout and code structure, and write a high-level Architecture Overview. Describe key folders, database schema design, system layers (e.g., data, server, presentation), and the runtime request/data flow. Format the output in clean Markdown.",
					repoId: selectedRepoId
				})
			});
			const data = await res.json();
			if (!res.ok || !data.success) throw new Error(data.error || "Failed to generate Architecture Overview.");
			const text = data.answer;
			const now = /* @__PURE__ */ new Date();
			setArchDoc(text);
			setLastGeneratedArch(now);
			localStorage.setItem(`doc_arch_${selectedRepoId}`, text);
			localStorage.setItem(`doc_arch_time_${selectedRepoId}`, now.toISOString());
			toast.success("Architecture overview generated successfully!", { id: toastId });
		} catch (err) {
			console.error("Error generating Architecture Overview:", err);
			toast.error(err.message || "Failed to generate Architecture Overview.", { id: toastId });
		} finally {
			setIsGeneratingArch(false);
		}
	};
	const handleExportMarkdown = () => {
		let docContent = "";
		let filenameSuffix = activeTab;
		const repoName = getRepoName();
		if (activeTab === "readme") if (readmeDoc && readmeGenDoc) {
			docContent = `${readmeDoc}\n\n---\n\n# AI-Generated Project Description\n\n${readmeGenDoc}`;
			filenameSuffix = "readme-full";
		} else docContent = readmeDoc || readmeGenDoc;
		else if (activeTab === "api") docContent = apiDoc;
		else if (activeTab === "architecture") docContent = archDoc;
		if (!docContent) return;
		downloadMarkdown(docContent, `${repoName}-${filenameSuffix}.md`);
	};
	const handlePrint = () => {
		window.print();
	};
	function parseMarkdown(text) {
		if (!text) return [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground italic",
			children: "No content generated yet."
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
						className: "my-4 overflow-x-auto rounded-xl border border-border bg-muted/60 p-4 font-mono text-xs text-foreground leading-relaxed",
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
					className: "mt-8 mb-4 text-3xl font-extrabold tracking-tight text-foreground border-b border-border/30 pb-2",
					children: line.substring(2)
				}, i));
				continue;
			}
			if (line.startsWith("## ")) {
				renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-7 mb-3 text-2xl font-bold tracking-tight text-foreground",
					children: line.substring(3)
				}, i));
				continue;
			}
			if (line.startsWith("### ")) {
				renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-5 mb-2 text-xl font-semibold tracking-tight text-foreground",
					children: line.substring(4)
				}, i));
				continue;
			}
			if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
				const content = line.trim().substring(2);
				renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "ml-6 list-disc text-sm text-muted-foreground my-1.5 leading-relaxed",
					children: parseInlineMarkdown(content)
				}, i));
				continue;
			}
			if (line.trim() === "") {
				renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3" }, i));
				continue;
			}
			if (line.trim() === "---") {
				renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-6 border-border" }, i));
				continue;
			}
			renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground leading-relaxed my-2",
				children: parseInlineMarkdown(line)
			}, i));
		}
		if (inCodeBlock && codeBlockContent.length > 0) renderedElements.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
			className: "my-4 overflow-x-auto rounded-xl border border-border bg-muted/60 p-4 font-mono text-xs text-foreground leading-relaxed",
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
				className: "rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-primary font-medium",
				children: part.slice(1, -1)
			}, index);
			return part;
		});
	}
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
				children: "You need to successfully index at least one repository before generating documentation. Any repositories that are currently indexing or have failed will not appear here."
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
		className: "mx-auto max-w-5xl space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent",
							children: "Documentation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary",
							children: "AI-Powered"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Explore workspace APIs, readmes, and codebase architectures."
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
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: handleExportMarkdown,
							disabled: readmeLoading || isGeneratingAny,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1.5 h-3.5 w-3.5" }), " Export Markdown"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: handlePrint,
							disabled: readmeLoading || isGeneratingAny,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-1.5 h-3.5 w-3.5" }), " Print/PDF"]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "border-border/60 shadow-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						defaultValue: "readme",
						value: activeTab,
						onValueChange: setActiveTab,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-b border-border/80 px-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
									className: "h-auto bg-transparent gap-4",
									children: [
										{
											id: "readme",
											label: "README.md"
										},
										{
											id: "api",
											label: "API Reference"
										},
										{
											id: "architecture",
											label: "Architecture Overview"
										}
									].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: t.id,
										className: "capitalize py-3 px-1 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none text-sm font-medium",
										children: t.label
									}, t.id))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "readme",
								className: "p-8 outline-none space-y-6",
								children: readmeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center justify-center py-20 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Reading repository README.md..."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									readmeDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
										className: "prose prose-invert max-w-none",
										children: parseMarkdown(readmeDoc)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-8 border-border/80" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
													className: "text-lg font-bold tracking-tight text-foreground flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary animate-pulse" }), "AI-Generated Project Description"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: "A comprehensive overview of the repository's purpose, features, and usage."
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2",
												children: [readmeGenDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													variant: "outline",
													size: "sm",
													onClick: () => downloadMarkdown(readmeGenDoc, `${getRepoName()}-description.md`),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1.5 h-3.5 w-3.5" }), " Download Description"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: readmeGenDoc ? "outline" : "default",
													size: "sm",
													onClick: handleGenerateReadmeDoc,
													disabled: isGeneratingReadme,
													children: isGeneratingReadme ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-1.5 h-3.5 w-3.5 animate-spin" }), " Generating..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mr-1.5 h-3.5 w-3.5" }), readmeGenDoc ? "Regenerate Description" : "Generate Description"] })
												})]
											})]
										}), isGeneratingReadme ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center justify-center py-12 gap-3 bg-muted/20 rounded-xl border border-dashed border-border",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "Analyzing codebase and generating description..."
											})]
										}) : readmeGenDoc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
											className: "prose prose-invert max-w-none bg-muted/10 p-6 rounded-xl border border-border",
											children: parseMarkdown(readmeGenDoc)
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-center py-8 bg-muted/10 rounded-xl border border-dashed border-border space-y-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: "No project description generated yet. Click generate to build a full description of the codebase."
											})
										})]
									})
								] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "api",
								className: "p-8 outline-none space-y-6",
								children: isGeneratingApi ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center justify-center py-20 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-foreground",
										children: "Analyzing routers/endpoints and generating API Reference..."
									})]
								}) : apiDoc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-2 border-b border-border/40 pb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											onClick: () => downloadMarkdown(apiDoc, `${getRepoName()}-api-reference.md`),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1.5 h-3.5 w-3.5" }), " Download API Reference"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											onClick: handleGenerateApiDoc,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mr-1.5 h-3.5 w-3.5" }), " Regenerate API Reference"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
										className: "prose prose-invert max-w-none",
										children: parseMarkdown(apiDoc)
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center py-16 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold text-base",
											children: "API Documentation Not Generated"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground max-w-md mx-auto",
											children: "API definitions have not been indexed for this codebase yet. Generate it using the LLM analyzer."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											onClick: handleGenerateApiDoc,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mr-1.5 h-3.5 w-3.5" }), " Generate API Reference"]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "architecture",
								className: "p-8 outline-none space-y-6",
								children: isGeneratingArch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center justify-center py-20 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-foreground",
										children: "Tracing dependency tree and generating Architecture document..."
									})]
								}) : archDoc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-2 border-b border-border/40 pb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											onClick: () => downloadMarkdown(archDoc, `${getRepoName()}-architecture.md`),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1.5 h-3.5 w-3.5" }), " Download Architecture Overview"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											onClick: handleGenerateArchDoc,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mr-1.5 h-3.5 w-3.5" }), " Regenerate Architecture Overview"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
										className: "prose prose-invert max-w-none",
										children: parseMarkdown(archDoc)
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center py-16 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold text-base",
											children: "Architecture Overview Not Generated"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground max-w-md mx-auto",
											children: "Architecture layout details are not generated yet. Trigger LLM scans to build details."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											onClick: handleGenerateArchDoc,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mr-1.5 h-3.5 w-3.5" }), " Generate Architecture Overview"]
										})
									]
								})
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border/60 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center gap-3 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "AI Documentation Status"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground mt-0.5",
						children: "Overview of custom generated documentation assets for the selected repository."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "pt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-foreground",
										children: "Project Description"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: lastGeneratedReadme ? `Generated: ${lastGeneratedReadme.toLocaleString()}` : "Not generated yet"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-flex h-2 w-2 rounded-full ${lastGeneratedReadme ? "bg-emerald-500" : "bg-amber-500"}` })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-foreground",
										children: "API Reference"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: lastGeneratedApi ? `Generated: ${lastGeneratedApi.toLocaleString()}` : "Not generated yet"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-flex h-2 w-2 rounded-full ${lastGeneratedApi ? "bg-emerald-500" : "bg-amber-500"}` })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-foreground",
										children: "Architecture Overview"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: lastGeneratedArch ? `Generated: ${lastGeneratedArch.toLocaleString()}` : "Not generated yet"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-flex h-2 w-2 rounded-full ${lastGeneratedArch ? "bg-emerald-500" : "bg-amber-500"}` })]
							})
						]
					})
				})]
			})
		]
	});
}
//#endregion
export { DocsPage as component };

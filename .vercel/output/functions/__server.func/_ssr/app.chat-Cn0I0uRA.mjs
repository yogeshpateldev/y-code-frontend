import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { n as apiFetch, u as toast } from "./auth-DwXkBOsj.mjs";
import { t as createLucideIcon } from "./createLucideIcon-ujavOd5c.mjs";
import { t as MessagesSquare } from "./messages-square-B9RCWnvZ.mjs";
import { t as Search } from "./search-CTEEqtmJ.mjs";
import { r as cn, t as Button } from "./button-Be6XNfWQ.mjs";
import { f as DialogTitle, i as DialogContent, l as DialogHeader, o as DialogDescription, t as Dialog } from "./dialog-D-Ndi1-6.mjs";
import { a as SelectItem, i as SelectContent, o as SelectTrigger, r as Select, s as SelectValue } from "./select-BnMVJ1Xz.mjs";
import { t as RefreshCw } from "./refresh-cw-DtQs77qW.mjs";
import { t as Trash2 } from "./trash-2-DQTnNPq3.mjs";
import { t as FileCodeCorner } from "./file-code-corner-D6IpSyKJ.mjs";
import { t as Sparkles } from "./terminal-xT5bqDpS.mjs";
import { a as Printer, c as SheetDescription, i as MarkdownRenderer, l as SheetHeader, n as Download, o as Sheet, r as Eye, s as SheetContent, t as Copy, u as SheetTitle } from "./sheet-D3kE8oX5.mjs";
import { t as Badge } from "./badge-wDWfF8DF.mjs";
import { t as ScrollArea } from "./scroll-area-BAlq83yg.mjs";
import { t as FileText } from "./file-text-C0QtMdxE.mjs";
import { t as Plus } from "./plus-BaxKE91T.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.chat-Cn0I0uRA.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUp = createLucideIcon("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mic = createLucideIcon("mic", [
	["path", {
		d: "M12 19v3",
		key: "npa21l"
	}],
	["path", {
		d: "M19 10v2a7 7 0 0 1-14 0v-2",
		key: "1vc78b"
	}],
	["rect", {
		x: "9",
		y: "2",
		width: "6",
		height: "13",
		rx: "3",
		key: "s6n7sd"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Paperclip = createLucideIcon("paperclip", [["path", {
	d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
	key: "1miecu"
}]]);
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var docGenerators = [
	{
		label: "📄 Generate README.md",
		prompt: "Please generate a comprehensive, production-grade README.md for this repository. Include Project Overview, Architecture Pipeline, Directory Layout, Tech Stack, Key Features, Setup Instructions, and API Endpoints summary."
	},
	{
		label: "📖 Onboarding Guide",
		prompt: "Please write a comprehensive Developer Onboarding & Architecture Guide for this repository. Detail the entrypoint lifecycle, core business services, state flow, and local development workflow."
	},
	{
		label: "🏗️ Architecture Doc",
		prompt: "Please write an Architectural Deep-Dive document explaining the component breakdown, API lifecycle, design patterns, and database models."
	},
	{
		label: "📦 API Reference Doc",
		prompt: "Please write an exhaustive API Reference markdown document listing all HTTP routes, request headers, payload parameters, and response schemas."
	}
];
var suggested = [
	"Explain the entrypoint",
	"How is the database schema initialized?",
	"List active API endpoints",
	"Find all vector search utilities"
];
function ChatPage() {
	const [repos, setRepos] = (0, import_react.useState)([]);
	const [activeRepoId, setActiveRepoId] = (0, import_react.useState)("");
	const [conversations, setConversations] = (0, import_react.useState)([]);
	const [activeConvId, setActiveConvId] = (0, import_react.useState)(null);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [input, setInput] = (0, import_react.useState)("");
	const [streaming, setStreaming] = (0, import_react.useState)(false);
	const scrollRef = (0, import_react.useRef)(null);
	const [activeModel, setActiveModel] = (0, import_react.useState)("Gemini 2.0 Flash");
	const [sheetOpen, setSheetOpen] = (0, import_react.useState)(false);
	const [sheetFilePath, setSheetFilePath] = (0, import_react.useState)("");
	const [sheetContent, setSheetContent] = (0, import_react.useState)("");
	const [sheetLoading, setSheetLoading] = (0, import_react.useState)(false);
	const fetchConversations = async (repoId, selectFirst = true) => {
		if (!repoId) return;
		try {
			const data = await (await apiFetch(`/auth/conversations?repoId=${repoId}`)).json();
			if (data.success && data.conversations) {
				setConversations(data.conversations);
				const urlCId = new URLSearchParams(window.location.search).get("cId");
				if (urlCId && data.conversations.some((c) => c.id === urlCId)) {
					setActiveConvId(urlCId);
					fetchMessages(urlCId);
				} else if (selectFirst && data.conversations.length > 0) {
					const firstConv = data.conversations[0];
					setActiveConvId(firstConv.id);
					fetchMessages(firstConv.id);
				} else if (selectFirst) {
					setActiveConvId(null);
					setMessages([{
						id: "welcome",
						role: "assistant",
						content: `Hello! I am your Codebase Intelligence assistant.\n\nCurrently, no active chat session is selected. Select an existing conversation from the sidebar or click **"New conversation"** to start fresh!`
					}]);
				}
			}
		} catch (err) {
			console.error("Error fetching conversations:", err);
		}
	};
	const fetchMessages = async (convId) => {
		try {
			const data = await (await apiFetch(`/auth/conversations/${convId}/messages`)).json();
			if (data.success && data.messages) setMessages(data.messages);
		} catch (err) {
			console.error("Error fetching messages:", err);
		}
	};
	(0, import_react.useEffect)(() => {
		apiFetch("/repositories").then((res) => res.json()).then((data) => {
			if (data.success && data.repositories) {
				setRepos(data.repositories);
				const indexed = data.repositories.filter((r) => r.status === "indexed");
				if (indexed.length > 0) {
					const urlRepoId = new URLSearchParams(window.location.search).get("repoId");
					const targetRepo = urlRepoId && indexed.find((r) => r.id === urlRepoId) || indexed[0];
					setActiveRepoId(targetRepo.id);
					fetchConversations(targetRepo.id);
				} else setMessages([{
					id: "welcome",
					role: "assistant",
					content: "Hello! I am your Codebase Intelligence assistant. Currently, no repositories are indexed. Please head over to the **Repositories** tab to index a directory first!"
				}]);
			}
		}).catch((err) => console.error("Error fetching repositories:", err));
		async function loadActiveModel() {
			try {
				const data = await (await apiFetch("/settings")).json();
				if (data.success && data.settings) {
					const modelId = data.settings.llmProvider === "gemini" ? data.settings.geminiModel || "gemini-2.0-flash" : data.settings.groqModel || "llama-3.3-70b-versatile";
					setActiveModel({
						"gemini-2.0-flash": "Gemini 2.0 Flash",
						"gemini-1.5-flash": "Gemini 1.5 Flash",
						"gemini-1.5-pro": "Gemini 1.5 Pro",
						"llama-3.3-70b-versatile": "Llama 3.3 70B",
						"mixtral-8x7b-32768": "Mixtral 8x7B",
						"llama3-8b-8192": "Llama 3 8B"
					}[modelId] || modelId);
				}
			} catch (err) {
				console.error("Failed to load active model:", err);
			}
		}
		loadActiveModel();
	}, []);
	const handleRepoChange = (id) => {
		setActiveRepoId(id);
		fetchConversations(id);
	};
	const handleConversationClick = (convId) => {
		setActiveConvId(convId);
		fetchMessages(convId);
	};
	const handleNewConversation = async () => {
		if (!activeRepoId) {
			toast.error("Please select a repository codebase first.");
			return;
		}
		try {
			const data = await (await apiFetch("/auth/conversations", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					title: "New Conversation",
					repoId: activeRepoId
				})
			})).json();
			if (data.success && data.conversation) {
				setConversations((prev) => [data.conversation, ...prev]);
				setActiveConvId(data.conversation.id);
				setMessages([{
					id: "welcome",
					role: "assistant",
					content: `Starting a new conversation context. Ask me anything about this repository!`
				}]);
				toast.success("New conversation started.");
			}
		} catch (err) {
			console.error("Failed to create conversation:", err);
		}
	};
	const handleDeleteConversation = async (e, convId) => {
		e.stopPropagation();
		if (!confirm("Are you sure you want to delete this conversation?")) return;
		try {
			if ((await (await apiFetch(`/auth/conversations/${convId}`, { method: "DELETE" })).json()).success) {
				toast.success("Conversation deleted successfully.");
				setConversations((prev) => prev.filter((c) => c.id !== convId));
				if (activeConvId === convId) {
					const remaining = conversations.filter((c) => c.id !== convId);
					if (remaining.length > 0) {
						setActiveConvId(remaining[0].id);
						fetchMessages(remaining[0].id);
					} else {
						setActiveConvId(null);
						setMessages([{
							id: "welcome",
							role: "assistant",
							content: `Starting a new conversation context. Ask me anything about this repository!`
						}]);
					}
				}
			}
		} catch (err) {
			console.error("Failed to delete conversation:", err);
		}
	};
	const [docViewerOpen, setDocViewerOpen] = (0, import_react.useState)(false);
	const [viewingDoc, setViewingDoc] = (0, import_react.useState)(null);
	const handleOpenDocViewer = (customContent, customTitle) => {
		const repoName = repos.find((r) => r.id === activeRepoId)?.name || "Repository";
		if (customContent) {
			setViewingDoc({
				title: customTitle || "Generated Documentation",
				content: customContent
			});
			setDocViewerOpen(true);
			return;
		}
		const assistantMsgs = messages.filter((m) => m.role === "assistant" && m.id !== "welcome");
		if (assistantMsgs.length === 0) {
			toast.error("No generated documentation found in this conversation.");
			return;
		}
		const docBody = assistantMsgs.map((m) => m.content).join("\n\n---\n\n");
		const fullDoc = `# Codebase Documentation & Architecture Guide
**Repository:** ${repoName}
**Generated At:** ${(/* @__PURE__ */ new Date()).toLocaleString()}

---

${docBody}

---
*Generated by YCode AI Chat & Documentation Intelligence Studio.*`;
		setViewingDoc({
			title: `Documentation — ${repoName}`,
			content: fullDoc
		});
		setDocViewerOpen(true);
	};
	const handleExportMarkdown = (contentToExport) => {
		const repoName = repos.find((r) => r.id === activeRepoId)?.name || "Repository";
		const text = contentToExport || (viewingDoc ? viewingDoc.content : messages.filter((m) => m.id !== "welcome").map((m) => `### ${m.role === "user" ? "👤 User Prompt" : "🤖 AI Response"}\n\n${m.content}\n\n---\n`).join("\n"));
		const blob = new Blob([text], { type: "text/markdown" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `documentation-${repoName.toLowerCase().replace(/\s+/g, "-")}.md`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success("Documentation (.md) exported successfully!");
	};
	const openCitation = async (filePath, lines) => {
		setSheetFilePath(`${filePath} (Lines ${lines})`);
		setSheetOpen(true);
		setSheetLoading(true);
		setSheetContent("");
		let start = "";
		let end = "";
		if (lines) {
			const parts = lines.split("-");
			start = parts[0];
			end = parts[1] || start;
		}
		try {
			const response = await apiFetch(`/file?${new URLSearchParams({
				path: filePath,
				...start && { start },
				...end && { end }
			}).toString()}`);
			const contentType = response.headers.get("content-type");
			if (!contentType || !contentType.includes("application/json")) throw new Error(`Server returned non-JSON response (${response.status}).`);
			const data = await response.json();
			if (response.ok && data.success) setSheetContent(data.content);
			else setSheetContent(`Error loading file content: ${data.error || "Unknown error"}`);
		} catch (err) {
			setSheetContent(`Failed to connect to backend:\n${err.message || String(err)}`);
		} finally {
			setSheetLoading(false);
		}
	};
	const send = async (text) => {
		if (!text.trim() || streaming) return;
		if (!activeRepoId) {
			toast.error("Please select or index a repository first.");
			return;
		}
		let currentConvId = activeConvId;
		if (!currentConvId) try {
			const title = text.length > 40 ? text.substring(0, 37) + "..." : text;
			const data = await (await apiFetch("/auth/conversations", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					title,
					repoId: activeRepoId
				})
			})).json();
			if (data.success && data.conversation) {
				currentConvId = data.conversation.id;
				setActiveConvId(currentConvId);
				setConversations((prev) => [data.conversation, ...prev]);
			} else throw new Error(data.error || "Failed to initialize conversation.");
		} catch (err) {
			toast.error(err.message || "Failed to create conversation context.");
			return;
		}
		const tempUserMsg = {
			id: "temp_user_" + Date.now(),
			role: "user",
			content: text
		};
		setMessages((m) => [...m, tempUserMsg]);
		setInput("");
		setStreaming(true);
		try {
			const response = await apiFetch(`/auth/conversations/${currentConvId}/messages`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ query: text })
			});
			const contentType = response.headers.get("content-type");
			if (!contentType || !contentType.includes("application/json")) throw new Error(`Server returned non-JSON response (${response.status}). Please ensure your Fastify backend server is running on port 3000.`);
			const data = await response.json();
			if (response.ok && data.success) {
				const userMsg = data.userMessage;
				const assistantMsg = data.assistantMessage;
				const refs = assistantMsg.refs;
				const answer = assistantMsg.content;
				const assistantId = assistantMsg.id;
				setMessages((m) => [
					...m.filter((msg) => !msg.id.startsWith("temp_user_")),
					userMsg,
					{
						id: assistantId,
						role: "assistant",
						content: "",
						refs,
						confidence: 95
					}
				]);
				let charIndex = 0;
				const interval = setInterval(() => {
					charIndex += 4;
					if (charIndex >= answer.length) {
						setMessages((m) => m.map((msg) => msg.id === assistantId ? {
							...msg,
							content: answer
						} : msg));
						clearInterval(interval);
						setStreaming(false);
						fetchConversations(activeRepoId, false);
					} else setMessages((m) => m.map((msg) => msg.id === assistantId ? {
						...msg,
						content: answer.slice(0, charIndex)
					} : msg));
				}, 5);
			} else throw new Error(data.error || "Failed to process query.");
		} catch (err) {
			setMessages((m) => m.filter((msg) => !msg.id.startsWith("temp_user_")));
			toast.error(`Message failed: ${err.message || String(err)}`);
			setStreaming(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[calc(100vh-4rem)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden w-72 flex-col border-r border-border bg-card/40 md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: handleNewConversation,
							className: "w-full justify-start gap-2 cursor-pointer",
							variant: "outline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New conversation"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 pb-2 text-[11px] uppercase tracking-wider text-muted-foreground",
						children: "History"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
						className: "flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-0.5 px-2 pb-4",
							children: conversations.map((c) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("group flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer hover:bg-muted/60", c.id === activeConvId ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"),
									onClick: () => handleConversationClick(c.id),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "min-w-0 flex-1 truncate font-medium",
											children: c.title
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: (e) => handleDeleteConversation(e, c.id),
										className: "opacity-0 group-hover:opacity-100 hover:text-destructive p-1 rounded transition-opacity cursor-pointer ml-1",
										title: "Delete conversation",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})]
								}, c.id);
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border px-6 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground font-medium",
								children: "Chat Target:"
							}), repos.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: activeRepoId,
								onValueChange: handleRepoChange,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-[200px] h-9 bg-card border-border",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select repository" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
									className: "bg-card border-border",
									children: repos.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: r.id,
										disabled: r.status !== "indexed",
										children: [
											r.name,
											" ",
											r.status !== "indexed" && `(${r.status})`
										]
									}, r.id))
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-destructive font-medium",
								children: "No repositories indexed yet"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								onClick: () => handleOpenDocViewer(),
								disabled: !activeRepoId || messages.filter((m) => m.role === "assistant" && m.id !== "welcome").length === 0,
								className: "h-8 gap-1.5 text-xs bg-primary text-primary-foreground shadow-glow-sm hover:opacity-90 cursor-pointer",
								title: "Open full-screen interactive Document & README reader",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Document" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								variant: "outline",
								className: "border-primary/30 text-primary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-1 h-3 w-3" }),
									" ",
									activeModel
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
						className: "flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: scrollRef,
							className: "mx-auto max-w-3xl px-6 py-8 space-y-6",
							children: messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageBubble, {
								m,
								streaming: streaming && m.id === messages[messages.length - 1].id && m.role === "assistant",
								onRefClick: openCitation,
								onViewDoc: (content, title) => handleOpenDocViewer(content, title)
							}, m.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-border bg-background/60 backdrop-blur",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-3xl p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3 text-primary" }), " Auto-Docs & README Generator"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: docGenerators.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => send(d.prompt),
										disabled: streaming,
										className: "rounded-lg border border-primary/25 bg-primary/5 px-2.5 py-1 text-xs font-mono text-primary hover:bg-primary/10 hover:border-primary/50 transition-colors cursor-pointer",
										children: d.label
									}, d.label))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5 pt-1",
									children: suggested.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => send(s),
										disabled: streaming,
										className: "rounded-full border border-border bg-card px-3 py-0.5 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors cursor-pointer",
										children: s
									}, s))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => {
										e.preventDefault();
										send(input);
									},
									className: "glass rounded-2xl p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										value: input,
										onChange: (e) => setInput(e.target.value),
										onKeyDown: (e) => {
											if (e.key === "Enter" && !e.shiftKey) {
												e.preventDefault();
												send(input);
											}
										},
										placeholder: "Ask anything about this repository...",
										className: "min-h-[52px] resize-none border-0 bg-transparent px-3 py-2 shadow-none focus-visible:ring-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between px-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-1 text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													type: "button",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "h-4 w-4" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													type: "button",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													type: "button",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" })
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											size: "icon",
											disabled: streaming || !input.trim(),
											className: "rounded-full shadow-glow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-4 w-4" })
										})]
									})]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: sheetOpen,
				onOpenChange: setSheetOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
					className: "sm:max-w-2xl bg-card border-border overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Code Citation Preview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, {
						className: "font-mono text-xs text-muted-foreground break-all",
						children: sheetFilePath
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: sheetLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading cited lines..." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-full bg-muted animate-pulse rounded" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-3/4 bg-muted animate-pulse rounded" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-5/6 bg-muted animate-pulse rounded" })
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "rounded-lg border border-border bg-background p-4 overflow-x-auto font-mono text-xs leading-relaxed max-h-[70vh]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: sheetContent })
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: docViewerOpen,
				onOpenChange: setDocViewerOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-4xl max-h-[88vh] overflow-hidden flex flex-col bg-card border-border p-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
							className: "p-6 pb-4 border-b border-border/80 flex flex-row items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
									className: "text-lg font-bold text-foreground flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: viewingDoc?.title || "Codebase Documentation" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
									className: "text-xs text-muted-foreground",
									children: [
										"Repository: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: repos.find((r) => r.id === activeRepoId)?.name || "Repository"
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
										onClick: () => {
											if (viewingDoc) {
												navigator.clipboard.writeText(viewingDoc.content);
												toast.success("Document copied to clipboard!");
											}
										},
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => handleExportMarkdown(viewingDoc?.content),
										className: "h-8 text-xs cursor-pointer gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ".md" })]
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
							className: "grid grid-cols-3 gap-2.5 p-3.5 mx-6 my-2 bg-muted/20 border border-border/60 rounded-xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Word Count"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-sm font-bold text-foreground mt-0.5",
										children: [viewingDoc?.content.split(/\s+/).filter(Boolean).length || 0, " Words"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-muted-foreground",
										children: "Est. Reading Time"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-sm font-bold text-primary mt-0.5",
										children: [Math.max(1, Math.ceil((viewingDoc?.content.split(/\s+/).filter(Boolean).length || 0) / 200)), " Min Read"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase font-bold text-emerald-400",
										children: "Format"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-bold text-emerald-400 mt-0.5",
										children: "Markdown & GFM"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto px-6 py-4 select-text",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-5 rounded-xl border border-border/80 bg-background/60 text-sm leading-relaxed text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, { content: viewingDoc?.content || "" })
							})
						})
					]
				})
			})
		]
	});
}
function MessageBubble({ m, streaming, onRefClick, onViewDoc }) {
	if (m.role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-end",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm",
			children: m.content
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground shadow-glow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownRenderer, {
					content: m.content,
					onCitationClick: onRefClick,
					streaming
				}),
				m.code && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-hidden rounded-xl border border-border bg-background/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border px-3 py-1.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-muted-foreground",
							children: m.code.file
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "text-[10px]",
							children: m.code.lang
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "overflow-x-auto p-4 font-mono text-xs leading-relaxed",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: m.code.content })
					})]
				}),
				m.refs && m.refs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card/60 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 text-[11px] uppercase tracking-wider text-muted-foreground",
						children: "Referenced files"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5",
						children: m.refs.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onRefClick(r.file, r.lines),
							className: "flex items-center gap-2 text-xs text-left w-full hover:text-primary transition-colors cursor-pointer focus:outline-none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCodeCorner, { className: "h-3.5 w-3.5 text-primary shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono truncate",
									children: r.file
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground shrink-0",
									children: [":", r.lines]
								})
							]
						}, r.file))
					})]
				}),
				!streaming && m.content.length > 80 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 pt-1 border-t border-border/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => onViewDoc(m.content, "AI Generated Document"),
						className: "h-7 text-xs gap-1 border-border/80 hover:border-primary/40 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3 w-3 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Document" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => {
							navigator.clipboard.writeText(m.content);
							toast.success("Content copied to clipboard!");
						},
						className: "h-7 text-xs gap-1 border-border/80 hover:border-primary/40 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy" })]
					})]
				}),
				typeof m.confidence === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confidence" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-1.5 w-28 overflow-hidden rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-gradient-to-r from-primary to-emerald-400",
								style: { width: `${m.confidence}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "tabular-nums",
							children: [m.confidence, "%"]
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { ChatPage as component };

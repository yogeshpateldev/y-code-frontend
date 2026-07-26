import { i as __toESM } from "../_runtime.mjs";
import { t as apiFetch } from "./auth-k2dyb-e2.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as cn, t as Button } from "./button-BpE9Czok.mjs";
import { A as MessagesSquare, C as Plus, O as Mic, c as Trash2, f as Sparkles, mt as ArrowUp, q as FileCodeCorner, w as Paperclip, x as RefreshCw, y as Search } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DxHg2FK2.mjs";
import { t as Badge } from "./badge-DHlcf1ty.mjs";
import { a as SheetHeader, i as SheetDescription, n as Sheet, o as SheetTitle, r as SheetContent, t as ScrollArea } from "./scroll-area-BQBzE0Vh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.chat-Cugd_ebs.js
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
				if (selectFirst && data.conversations.length > 0) {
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
					const firstRepo = indexed[0];
					setActiveRepoId(firstRepo.id);
					fetchConversations(firstRepo.id);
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
	(0, import_react.useEffect)(() => {
		scrollRef.current?.scrollTo({
			top: scrollRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [messages, streaming]);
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
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							variant: "outline",
							className: "border-primary/30 text-primary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mr-1 h-3 w-3" }),
								" ",
								activeModel
							]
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
								onRefClick: openCitation
							}, m.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-border bg-background/60 backdrop-blur",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-3xl p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3 flex flex-wrap gap-2",
								children: suggested.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => send(s),
									className: "rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground",
									children: s
								}, s))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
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
							})]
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
			})
		]
	});
}
function MessageBubble({ m, streaming, onRefClick }) {
	if (m.role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-end",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground",
			children: m.content
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "whitespace-pre-wrap text-sm leading-relaxed",
					children: [m.content, streaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-primary caret-blink" })]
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

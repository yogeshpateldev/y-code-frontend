import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type ChatMessage } from "@/lib/mock-data";
import { ArrowUp, Paperclip, Mic, Sparkles, Plus, FileCode2, Search, MessagesSquare, RefreshCw, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/app/chat")({
  head: () => ({ meta: [{ title: "AI Chat — YCode" }, { name: "description", content: "Chat with your codebase using AI." }] }),
  component: ChatPage,
});

const suggested = [
  "Explain the entrypoint",
  "How is the database schema initialized?",
  "List active API endpoints",
  "Find all vector search utilities",
];

// Helper to extract file path and line citations from text
const extractCitations = (text: string) => {
  const regex = /\b([\w.\-/\\\\]+\.(?:ts|tsx|js|jsx|json))(?::(\d+)(?:-(\d+))?)?\b/g;
  const refs: { file: string; lines: string }[] = [];
  const seen = new Set<string>();
  let match;
  while ((match = regex.exec(text)) !== null) {
    const file = match[1];
    const start = match[2] || "1";
    const end = match[3] || start;
    const lines = start === end ? start : `${start}-${end}`;
    const key = `${file}:${lines}`;
    if (!seen.has(key)) {
      seen.add(key);
      refs.push({ file, lines });
    }
  }
  return refs;
};

function ChatPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [activeRepoId, setActiveRepoId] = useState<string>("");
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Model settings state
  const [activeModel, setActiveModel] = useState<string>("Gemini 2.0 Flash");

  // Sheet Code Viewer Drawer
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetFilePath, setSheetFilePath] = useState("");
  const [sheetContent, setSheetContent] = useState("");
  const [sheetLoading, setSheetLoading] = useState(false);

  const fetchConversations = async (repoId: string, selectFirst: boolean = true) => {
    if (!repoId) return;
    try {
      const res = await apiFetch(`/auth/conversations?repoId=${repoId}`);
      const data = await res.json();
      if (data.success && data.conversations) {
        setConversations(data.conversations);

        const params = new URLSearchParams(window.location.search);
        const urlCId = params.get("cId");

        if (urlCId && data.conversations.some((c: any) => c.id === urlCId)) {
          setActiveConvId(urlCId);
          fetchMessages(urlCId);
        } else if (selectFirst && data.conversations.length > 0) {
          const firstConv = data.conversations[0];
          setActiveConvId(firstConv.id);
          fetchMessages(firstConv.id);
        } else if (selectFirst) {
          setActiveConvId(null);
          setMessages([
            {
              id: "welcome",
              role: "assistant",
              content: `Hello! I am your Codebase Intelligence assistant.\n\nCurrently, no active chat session is selected. Select an existing conversation from the sidebar or click **"New conversation"** to start fresh!`
            }
          ]);
        }
      }
    } catch (err) {
      console.error("Error fetching conversations:", err);
    }
  };

  const fetchMessages = async (convId: string) => {
    try {
      const res = await apiFetch(`/auth/conversations/${convId}/messages`);
      const data = await res.json();
      if (data.success && data.messages) {
        setMessages(data.messages);
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  useEffect(() => {
    apiFetch("/repositories")
      .then(res => res.json())
      .then(data => {
        if (data.success && data.repositories) {
          setRepos(data.repositories);
          const indexed = data.repositories.filter((r: any) => r.status === "indexed");
          if (indexed.length > 0) {
            const firstRepo = indexed[0];
            setActiveRepoId(firstRepo.id);
            fetchConversations(firstRepo.id);
          } else {
            setMessages([
              {
                id: "welcome",
                role: "assistant",
                content: "Hello! I am your Codebase Intelligence assistant. Currently, no repositories are indexed. Please head over to the **Repositories** tab to index a directory first!"
              }
            ]);
          }
        }
      })
      .catch(err => console.error("Error fetching repositories:", err));

    async function loadActiveModel() {
      try {
        const res = await apiFetch("/settings");
        const data = await res.json();
        if (data.success && data.settings) {
          const provider = data.settings.llmProvider;
          const modelId = provider === "gemini"
            ? (data.settings.geminiModel || "gemini-2.0-flash")
            : (data.settings.groqModel || "llama-3.3-70b-versatile");

          const mapping: Record<string, string> = {
            "gemini-2.0-flash": "Gemini 2.0 Flash",
            "gemini-1.5-flash": "Gemini 1.5 Flash",
            "gemini-1.5-pro": "Gemini 1.5 Pro",
            "llama-3.3-70b-versatile": "Llama 3.3 70B",
            "mixtral-8x7b-32768": "Mixtral 8x7B",
            "llama3-8b-8192": "Llama 3 8B",
          };
          setActiveModel(mapping[modelId] || modelId);
        }
      } catch (err) {
        console.error("Failed to load active model:", err);
      }
    }
    loadActiveModel();
  }, []);

  const handleRepoChange = (id: string) => {
    setActiveRepoId(id);
    fetchConversations(id);
  };

  const handleConversationClick = (convId: string) => {
    setActiveConvId(convId);
    fetchMessages(convId);
  };

  const handleNewConversation = async () => {
    if (!activeRepoId) {
      toast.error("Please select a repository codebase first.");
      return;
    }
    try {
      const res = await apiFetch("/auth/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "New Conversation", repoId: activeRepoId })
      });
      const data = await res.json();
      if (data.success && data.conversation) {
        setConversations(prev => [data.conversation, ...prev]);
        setActiveConvId(data.conversation.id);
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content: `Starting a new conversation context. Ask me anything about this repository!`
          }
        ]);
        toast.success("New conversation started.");
      }
    } catch (err) {
      console.error("Failed to create conversation:", err);
    }
  };

  const handleDeleteConversation = async (e: React.MouseEvent, convId: string) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this conversation?")) return;
    try {
      const res = await apiFetch(`/auth/conversations/${convId}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Conversation deleted successfully.");
        setConversations(prev => prev.filter(c => c.id !== convId));
        if (activeConvId === convId) {
          const remaining = conversations.filter(c => c.id !== convId);
          if (remaining.length > 0) {
            setActiveConvId(remaining[0].id);
            fetchMessages(remaining[0].id);
          } else {
            setActiveConvId(null);
            setMessages([
              {
                id: "welcome",
                role: "assistant",
                content: `Starting a new conversation context. Ask me anything about this repository!`
              }
            ]);
          }
        }
      }
    } catch (err) {
      console.error("Failed to delete conversation:", err);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, streaming]);

  const openCitation = async (filePath: string, lines: string) => {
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
      const queryParams = new URLSearchParams({
        path: filePath,
        ...(start && { start }),
        ...(end && { end })
      });
      const response = await apiFetch(`/file?${queryParams.toString()}`);

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(`Server returned non-JSON response (${response.status}).`);
      }

      const data = await response.json();
      if (response.ok && data.success) {
        setSheetContent(data.content);
      } else {
        setSheetContent(`Error loading file content: ${data.error || "Unknown error"}`);
      }
    } catch (err: any) {
      setSheetContent(`Failed to connect to backend:\n${err.message || String(err)}`);
    } finally {
      setSheetLoading(false);
    }
  };

  const send = async (text: string) => {
    if (!text.trim() || streaming) return;
    if (!activeRepoId) {
      toast.error("Please select or index a repository first.");
      return;
    }

    let currentConvId = activeConvId;

    if (!currentConvId) {
      try {
        const title = text.length > 40 ? text.substring(0, 37) + "..." : text;
        const res = await apiFetch("/auth/conversations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, repoId: activeRepoId })
        });
        const data = await res.json();
        if (data.success && data.conversation) {
          currentConvId = data.conversation.id;
          setActiveConvId(currentConvId);
          setConversations(prev => [data.conversation, ...prev]);
        } else {
          throw new Error(data.error || "Failed to initialize conversation.");
        }
      } catch (err: any) {
        toast.error(err.message || "Failed to create conversation context.");
        return;
      }
    }

    const tempUserMsg: ChatMessage = { id: "temp_user_" + Date.now(), role: "user", content: text };
    setMessages((m) => [...m, tempUserMsg]);
    setInput("");
    setStreaming(true);

    try {
      const response = await apiFetch(`/auth/conversations/${currentConvId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: text }),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(`Server returned non-JSON response (${response.status}). Please ensure your Fastify backend server is running on port 3000.`);
      }

      const data = await response.json();
      if (response.ok && data.success) {
        const userMsg = data.userMessage;
        const assistantMsg = data.assistantMessage;

        const refs = assistantMsg.refs;
        const answer = assistantMsg.content;
        const assistantId = assistantMsg.id;

        setMessages((m) => [
          ...m.filter(msg => !msg.id.startsWith("temp_user_")),
          userMsg,
          { id: assistantId, role: "assistant", content: "", refs, confidence: 95 }
        ]);

        let charIndex = 0;
        const typingSpeed = 5;
        const interval = setInterval(() => {
          charIndex += 4;
          if (charIndex >= answer.length) {
            setMessages((m) => m.map((msg) => msg.id === assistantId ? { ...msg, content: answer } : msg));
            clearInterval(interval);
            setStreaming(false);
            fetchConversations(activeRepoId, false);
          } else {
            setMessages((m) => m.map((msg) => msg.id === assistantId ? { ...msg, content: answer.slice(0, charIndex) } : msg));
          }
        }, typingSpeed);

      } else {
        throw new Error(data.error || "Failed to process query.");
      }
    } catch (err: any) {
      setMessages((m) => m.filter(msg => !msg.id.startsWith("temp_user_")));
      toast.error(`Message failed: ${err.message || String(err)}`);
      setStreaming(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <aside className="hidden w-72 flex-col border-r border-border bg-card/40 md:flex">
        <div className="p-3">
          <Button onClick={handleNewConversation} className="w-full justify-start gap-2 cursor-pointer" variant="outline"><Plus className="h-4 w-4" /> New conversation</Button>
        </div>
        <div className="px-3 pb-2 text-[11px] uppercase tracking-wider text-muted-foreground">History</div>
        <ScrollArea className="flex-1">
          <div className="space-y-0.5 px-2 pb-4">
            {conversations.map((c) => {
              const active = c.id === activeConvId;
              return (
                <div
                  key={c.id}
                  className={cn(
                    "group flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer hover:bg-muted/60",
                    active ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                  onClick={() => handleConversationClick(c.id)}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <MessagesSquare className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate font-medium">{c.title}</span>
                  </div>
                  <button
                    onClick={(e) => handleDeleteConversation(e, c.id)}
                    className="opacity-0 group-hover:opacity-100 hover:text-destructive p-1 rounded transition-opacity cursor-pointer ml-1"
                    title="Delete conversation"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-border px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground font-medium">Chat Target:</span>
            {repos.length > 0 ? (
              <Select value={activeRepoId} onValueChange={handleRepoChange}>
                <SelectTrigger className="w-[200px] h-9 bg-card border-border">
                  <SelectValue placeholder="Select repository" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {repos.map(r => (
                    <SelectItem key={r.id} value={r.id} disabled={r.status !== "indexed"}>
                      {r.name} {r.status !== "indexed" && `(${r.status})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <span className="text-xs text-destructive font-medium">No repositories indexed yet</span>
            )}
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary"><Sparkles className="mr-1 h-3 w-3" /> {activeModel}</Badge>
        </div>

        <ScrollArea className="flex-1">
          <div ref={scrollRef} className="mx-auto max-w-3xl px-6 py-8 space-y-6">
            {messages.map((m) => (
              <MessageBubble
                key={m.id}
                m={m}
                streaming={streaming && m.id === messages[messages.length - 1].id && m.role === "assistant"}
                onRefClick={openCitation}
              />
            ))}
          </div>
        </ScrollArea>

        <div className="border-t border-border bg-background/60 backdrop-blur">
          <div className="mx-auto max-w-3xl p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggested.map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground">
                  {s}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="glass rounded-2xl p-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                placeholder="Ask anything about this repository..."
                className="min-h-[52px] resize-none border-0 bg-transparent px-3 py-2 shadow-none focus-visible:ring-0"
              />
              <div className="flex items-center justify-between px-2 pt-1">
                <div className="flex gap-1 text-muted-foreground">
                  <Button variant="ghost" size="icon" type="button"><Paperclip className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" type="button"><Mic className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" type="button"><Search className="h-4 w-4" /></Button>
                </div>
                <Button type="submit" size="icon" disabled={streaming || !input.trim()} className="rounded-full shadow-glow">
                  <ArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Code Viewer Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="sm:max-w-2xl bg-card border-border overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Code Citation Preview</SheetTitle>
            <SheetDescription className="font-mono text-xs text-muted-foreground break-all">
              {sheetFilePath}
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6">
            {sheetLoading ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <RefreshCw className="h-4 w-4 animate-spin text-primary" />
                  <span>Loading cited lines...</span>
                </div>
                <div className="h-4 w-full bg-muted animate-pulse rounded" />
                <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
                <div className="h-4 w-5/6 bg-muted animate-pulse rounded" />
              </div>
            ) : (
              <pre className="rounded-lg border border-border bg-background p-4 overflow-x-auto font-mono text-xs leading-relaxed max-h-[70vh]">
                <code>{sheetContent}</code>
              </pre>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function MessageBubble({
  m,
  streaming,
  onRefClick
}: {
  m: ChatMessage;
  streaming: boolean;
  onRefClick: (file: string, lines: string) => void;
}) {
  if (m.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          {m.content}
        </div>
      </div>
    );
  }
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1 space-y-3">
        <div className="whitespace-pre-wrap text-sm leading-relaxed">
          {m.content}
          {streaming && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-primary caret-blink" />}
        </div>
        {m.code && (
          <div className="overflow-hidden rounded-xl border border-border bg-background/80">
            <div className="flex items-center justify-between border-b border-border px-3 py-1.5 text-xs">
              <span className="font-mono text-muted-foreground">{m.code.file}</span>
              <Badge variant="outline" className="text-[10px]">{m.code.lang}</Badge>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed"><code>{m.code.content}</code></pre>
          </div>
        )}
        {m.refs && m.refs.length > 0 && (
          <div className="rounded-xl border border-border bg-card/60 p-3">
            <div className="mb-2 text-[11px] uppercase tracking-wider text-muted-foreground">Referenced files</div>
            <div className="space-y-1.5">
              {m.refs.map((r) => (
                <button
                  key={r.file}
                  onClick={() => onRefClick(r.file, r.lines)}
                  className="flex items-center gap-2 text-xs text-left w-full hover:text-primary transition-colors cursor-pointer focus:outline-none"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="font-mono truncate">{r.file}</span>
                  <span className="text-muted-foreground shrink-0">:{r.lines}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {typeof m.confidence === "number" && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Confidence</span>
            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400" style={{ width: `${m.confidence}%` }} />
            </div>
            <span className="tabular-nums">{m.confidence}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

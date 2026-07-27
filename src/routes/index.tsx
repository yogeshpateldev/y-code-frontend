import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import {
  ArrowRight, Sparkles, Code2, MessagesSquare, FileText,
  Network, ShieldCheck, Zap, Github, Search, BarChart3, Check,
  Sun, Moon, Folder, File, Database, Lock,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "YCode — Chat with any codebase" },
      { name: "description", content: "Upload a GitHub repository and interact with it using AI. Semantic search, auto-generated docs, and architecture graphs." },
      { property: "og:title", content: "YCode — Chat with any codebase" },
      { property: "og:description", content: "AI-powered codebase intelligence for developers." },
    ],
  }),
  component: Landing,
});

function Landing() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return "dark";
  });

  useEffect(() => {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("ycode_theme", theme);
    
    // sync accent color variables
    try {
      const accent = localStorage.getItem("ycode_accent_color") || "indigo";
      const colors: Record<string, { dark: string; light: string }> = {
        indigo: { dark: "oklch(0.72 0.19 265)", light: "oklch(0.62 0.19 265)" },
        emerald: { dark: "oklch(0.78 0.18 150)", light: "oklch(0.65 0.18 150)" },
        violet: { dark: "oklch(0.70 0.22 300)", light: "oklch(0.58 0.22 300)" },
        rose: { dark: "oklch(0.68 0.20 350)", light: "oklch(0.56 0.20 350)" },
        amber: { dark: "oklch(0.78 0.16 70)", light: "oklch(0.66 0.16 70)" }
      };
      const val = colors[accent] || colors.indigo;
      const primaryVal = isDark ? val.dark : val.light;
      document.documentElement.style.setProperty("--primary", primaryVal);
      document.documentElement.style.setProperty("--sidebar-primary", primaryVal);
      document.documentElement.style.setProperty("--ring", primaryVal);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <LogoStrip />
      <Features />
      <Architecture />
      <Demo />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 shadow-glow transition-transform duration-300 group-hover:scale-105">
            <Code2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">YCode</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#architecture" className="hover:text-foreground transition-colors">Architecture</a>
          <a href="#demo" className="hover:text-foreground transition-colors">Demo</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-xl border border-border bg-card/40 hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-200"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex rounded-xl"><Link to="/login">Sign in</Link></Button>
          <Button asChild size="sm" className="rounded-xl shadow-glow hover:opacity-95"><Link to="/register">Get started <ArrowRight className="ml-1.5 h-4 w-4" /></Link></Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [activeTab, setActiveTab] = useState<'chat' | 'search' | 'graph'>('chat');
  const [typedText, setTypedText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);

  const chatQuestion = "How does database pooling work here?";

  useEffect(() => {
    if (activeTab !== "chat") {
      setTypedText("");
      setTypingIndex(0);
      return;
    }
    const timer = setTimeout(() => {
      if (typingIndex < chatQuestion.length) {
        setTypedText((prev) => prev + chatQuestion[typingIndex]);
        setTypingIndex((prev) => prev + 1);
      }
    }, 45);
    return () => clearTimeout(timer);
  }, [activeTab, typingIndex]);

  return (
    <section className="relative overflow-hidden bg-grid">
      <div className="absolute inset-0 bg-radial-glow opacity-80" />
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-28 text-center">
        <Badge variant="outline" className="mb-6 border-primary/30 bg-primary/10 text-primary px-3 py-1 text-xs">
          <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Powered by frontier LLMs
        </Badge>
        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl leading-tight">
          Chat with any <span className="gradient-text">codebase</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          YCode indexes your GitHub repositories and turns them into an intelligent, searchable knowledge base.
          Ask questions, generate docs, and understand architecture — instantly.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="shadow-glow rounded-xl px-6 py-6 text-md font-semibold">
            <Link to="/register">Start indexing free <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl px-6 py-6 text-md">
            <a href="#demo"><Github className="mr-2 h-5 w-5" /> View demo</a>
          </Button>
        </div>

        {/* Interactive App Mockup Preview */}
        <div className="mx-auto mt-16 max-w-5xl animate-float">
          <div className="glass rounded-2xl p-2.5 shadow-elegant border border-border/80">
            <div className="rounded-xl border border-border bg-card/90 overflow-hidden shadow-inner">
              
              {/* Tab Selector Header */}
              <div className="flex items-center justify-between border-b border-border bg-muted/20 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/70" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
                  <div className="h-3 w-3 rounded-full bg-green-500/70" />
                </div>
                <div className="flex items-center gap-1 bg-card border border-border/60 rounded-lg p-0.5 shadow-sm">
                  <button
                    onClick={() => setActiveTab('chat')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === 'chat' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    💬 AI Chat
                  </button>
                  <button
                    onClick={() => setActiveTab('search')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === 'search' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    🔍 Semantic Search
                  </button>
                  <button
                    onClick={() => setActiveTab('graph')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === 'graph' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    🕸️ Dependency Graph
                  </button>
                </div>
                <div className="w-[52px] hidden sm:block" />
              </div>

              {/* Mockup Workspace Grid */}
              <div className="grid grid-cols-12 gap-0 min-h-[320px]">
                
                {/* Left Side: Mock Files Explorer */}
                <div className="col-span-12 md:col-span-3 border-b md:border-b-0 md:border-r border-border p-4 text-left bg-card/40">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground/70 mb-3 flex items-center gap-1.5">
                    <Folder className="h-3.5 w-3.5 text-primary/70" /> Project Workspace
                  </div>
                  <div className="space-y-1.5 font-mono text-xs text-muted-foreground select-none">
                    <div className="flex items-center gap-1.5 text-foreground py-0.5 px-1.5 rounded bg-muted/40 font-semibold">
                      <Folder className="h-3.5 w-3.5 text-yellow-500/80" /> src
                    </div>
                    <div className="flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer">
                      <Folder className="h-3.5 w-3.5 text-yellow-500/80" /> lib
                    </div>
                    <div className="flex items-center gap-1.5 pl-8 py-0.5 text-primary bg-primary/5 rounded border-l-2 border-primary px-1 font-semibold">
                      <File className="h-3.5 w-3.5 text-primary" /> db.ts
                    </div>
                    <div className="flex items-center gap-1.5 pl-8 py-0.5 hover:text-foreground cursor-pointer">
                      <File className="h-3.5 w-3.5 text-muted-foreground/75" /> auth.ts
                    </div>
                    <div className="flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer">
                      <Folder className="h-3.5 w-3.5 text-yellow-500/80" /> routes
                    </div>
                    <div className="flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer">
                      <File className="h-3.5 w-3.5 text-muted-foreground/75" /> middleware.ts
                    </div>
                    <div className="flex items-center gap-1.5 py-0.5 hover:text-foreground cursor-pointer">
                      <File className="h-3.5 w-3.5 text-muted-foreground/75" /> package.json
                    </div>
                  </div>
                </div>

                {/* Right Side: Tab Specific Interactive Screens */}
                <div className="col-span-12 md:col-span-9 bg-card/20">
                  {activeTab === 'chat' && (
                    <div className="p-5 text-left flex flex-col h-full justify-between min-h-[320px]">
                      <div className="space-y-4 overflow-y-auto max-h-[250px]">
                        <div className="flex gap-3">
                          <div className="h-8 w-8 rounded-full bg-secondary border border-border grid place-items-center text-xs font-semibold shrink-0">
                            U
                          </div>
                          <div className="rounded-2xl bg-muted/70 px-4 py-2 text-sm max-w-[85%] text-foreground font-medium shadow-sm">
                            {typedText || <span className="text-muted-foreground italic">Typing...</span>}
                            {typingIndex < chatQuestion.length && <span className="inline-block w-1.5 h-4 ml-0.5 bg-primary caret-blink" />}
                          </div>
                        </div>

                        {typingIndex >= chatQuestion.length && (
                          <div className="flex gap-3 animate-pulse-glow/10">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-fuchsia-500 shadow-glow grid place-items-center shrink-0">
                              <Sparkles className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <div className="space-y-3 max-w-[85%]">
                              <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-fuchsia-500/5 border border-primary/20 p-4 text-sm text-foreground shadow-sm">
                                <p className="leading-relaxed">
                                  Database pooling is configured in <span className="font-mono bg-muted/60 px-1 rounded text-primary text-xs font-semibold">src/lib/db.ts</span> using <span className="font-mono text-xs bg-muted/60 px-1 rounded text-foreground">pg.Pool</span>.
                                </p>
                                <div className="mt-3 bg-background/80 p-3 rounded-lg border border-border/50 font-mono text-[11px] text-muted-foreground overflow-x-auto leading-normal">
                                  <span className="text-primary font-semibold">export const</span> db = <span className="text-fuchsia-400">new</span> <span className="text-indigo-400">Pool</span>({`{`}
                                  {"\n"}  max: <span className="text-amber-400">20</span>,
                                  {"\n"}  idleTimeoutMillis: <span className="text-amber-400">30000</span>,
                                  {"\n"}  ssl: <span className="text-primary font-semibold">true</span>
                                  {"\n"}{`})`}
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 items-center">
                                <span className="text-[10px] uppercase font-bold text-muted-foreground mr-1">References:</span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline cursor-pointer bg-primary/5 px-2.5 py-0.5 rounded-full border border-primary/10">
                                  <FileText className="h-3 w-3" /> db.ts:10-18
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer bg-muted/50 px-2.5 py-0.5 rounded-full border border-border">
                                  <FileText className="h-3 w-3" /> server.ts:42
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="border-t border-border/75 pt-3 mt-auto flex gap-2">
                        <input disabled placeholder="Ask YCode a question..." className="bg-background/40 border border-border px-3.5 py-1.5 rounded-xl text-xs flex-grow focus:outline-none" />
                        <Button size="sm" className="rounded-xl px-4 text-xs" disabled>Send</Button>
                      </div>
                    </div>
                  )}

                  {activeTab === 'search' && (
                    <div className="p-5 text-left flex flex-col h-full justify-between min-h-[320px]">
                      <div className="space-y-4">
                        <div className="relative">
                          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <input
                            type="text"
                            readOnly
                            value="database connection pool settings"
                            className="w-full bg-background/60 border border-border pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none text-foreground font-semibold"
                          />
                        </div>
                        
                        <div className="space-y-2.5 overflow-y-auto max-h-[190px]">
                          <div className="p-3 bg-muted/40 rounded-xl border border-border/60 hover:border-primary/40 hover:bg-muted/60 transition-all cursor-pointer shadow-sm">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="font-mono text-xs font-semibold text-foreground flex items-center gap-1.5">
                                <File className="h-3.5 w-3.5 text-primary" /> src/lib/db.ts
                              </span>
                              <span className="text-[10px] font-bold text-success bg-success/15 px-2.5 py-0.5 rounded-full border border-success/20">98% match</span>
                            </div>
                            <p className="text-[11px] text-muted-foreground line-clamp-1 font-mono bg-background/50 p-1.5 rounded border border-border/40">
                              line 12: <span className="text-foreground font-medium">max: parseInt(process.env.DB_POOL_MAX || "20"),</span>
                            </p>
                          </div>

                          <div className="p-3 bg-muted/20 rounded-xl border border-border/40 hover:border-primary/30 hover:bg-muted/40 transition-all cursor-pointer shadow-sm">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="font-mono text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                                <File className="h-3.5 w-3.5" /> src/server.ts
                              </span>
                              <span className="text-[10px] font-bold text-primary/80 bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">84% match</span>
                            </div>
                            <p className="text-[11px] text-muted-foreground line-clamp-1 font-mono bg-background/50 p-1.5 rounded border border-border/40">
                              line 42: <span className="text-muted-foreground">logger.info("Database pool established with size: " + dbConfig.max);</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="text-[11px] text-muted-foreground text-center italic mt-auto">
                        Semantic search analyzes embedding models to discover conceptual context rather than simple text keywords.
                      </div>
                    </div>
                  )}

                  {activeTab === 'graph' && (
                    <div className="p-4 text-left flex flex-col h-full justify-between min-h-[320px] relative overflow-hidden bg-card/10">
                      <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
                      <div className="relative flex-grow flex items-center justify-center min-h-[220px]">
                        
                        {/* Connected line vectors with drawing animations */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                          <path d="M 180,110 L 260,110" stroke="var(--primary)" strokeWidth="2" fill="none" className="animate-draw-line opacity-65" />
                          <path d="M 340,110 L 420,110" stroke="var(--primary)" strokeWidth="2" fill="none" className="animate-draw-line opacity-65" />
                          <path d="M 300,135 L 300,195" stroke="var(--primary)" strokeWidth="2" fill="none" className="animate-draw-line opacity-65" />
                          <path d="M 300,85 L 300,30" stroke="var(--primary)" strokeWidth="2" fill="none" className="animate-draw-line opacity-65" />
                        </svg>
                        
                        {/* Central Node */}
                        <div className="absolute z-10 p-2 rounded-xl glass border-primary bg-background/95 shadow-glow flex flex-col items-center gap-1 select-none animate-pulse-glow">
                          <div className="h-6 w-6 rounded-lg bg-primary/20 text-primary grid place-items-center">
                            <Database className="h-3.5 w-3.5" />
                          </div>
                          <span className="font-mono text-[9px] font-bold text-foreground">src/lib/db.ts</span>
                        </div>

                        {/* Connected Node 1 */}
                        <div className="absolute top-[10%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-105 hover:border-primary/20 transition-all select-none cursor-pointer">
                          <File className="h-3 w-3 text-muted-foreground" />
                          <span className="font-mono text-[9px] text-muted-foreground font-semibold">server.ts</span>
                        </div>

                        {/* Connected Node 2 */}
                        <div className="absolute left-[8%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-105 hover:border-primary/20 transition-all select-none cursor-pointer">
                          <File className="h-3 w-3 text-muted-foreground" />
                          <span className="font-mono text-[9px] text-muted-foreground font-semibold">auth.ts</span>
                        </div>

                        {/* Connected Node 3 */}
                        <div className="absolute right-[8%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-105 hover:border-primary/20 transition-all select-none cursor-pointer">
                          <File className="h-3 w-3 text-primary/80" />
                          <span className="font-mono text-[9px] text-foreground font-semibold">middleware.ts</span>
                        </div>

                        {/* Connected Node 4 */}
                        <div className="absolute bottom-[10%] p-1.5 px-2.5 rounded-xl border border-border bg-card/90 shadow-sm flex items-center gap-1.5 hover:scale-105 hover:border-primary/20 transition-all select-none cursor-pointer">
                          <File className="h-3 w-3 text-muted-foreground" />
                          <span className="font-mono text-[9px] text-muted-foreground font-semibold">routes/index.tsx</span>
                        </div>
                      </div>
                      
                      <div className="relative text-[10px] text-muted-foreground text-center bg-background/50 py-1.5 px-3 rounded-lg border border-border/40 mt-auto">
                        Hovering or clicking nodes details references, imports, and cross-file dependencies.
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function LogoStrip() {
  return (
    <section className="border-y border-border bg-card/20 backdrop-blur-sm relative overflow-hidden py-10">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground/60">Trusted by engineers at</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-sm font-semibold text-muted-foreground/70">
          {["Vercel", "Linear", "Supabase", "Prisma", "Stripe", "Cloudflare"].map((n) => (
            <span key={n} className="flex items-center gap-2 px-4 py-2 rounded-xl glass border-border/40 hover:border-primary/30 hover:text-foreground hover:scale-105 transition-all duration-300 shadow-sm cursor-pointer select-none">
              <span className="h-2 w-2 rounded-full bg-primary/60 animate-pulse" /> {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: MessagesSquare, title: "AI Chat", desc: "Ask questions in natural language and get grounded answers with file references." },
    { icon: Search, title: "Semantic Search", desc: "Find code by meaning, not just keywords. Powered by embeddings." },
    { icon: FileText, title: "Auto Documentation", desc: "Generate READMEs, API docs, and architecture guides in seconds." },
    { icon: Network, title: "Dependency Graph", desc: "Visualize how modules, files, and functions connect." },
    { icon: BarChart3, title: "Analytics", desc: "Understand your codebase at a glance with rich charts and insights." },
    { icon: ShieldCheck, title: "Secure by design", desc: "Your code stays private. Bring your own LLM or vector DB." },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-24 relative">
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative mx-auto max-w-2xl text-center">
        <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary">Core Capabilities</Badge>
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Everything you need to understand code</h2>
        <p className="mt-4 text-muted-foreground text-md leading-relaxed">A complete platform for indexing, exploring, and reasoning about repositories.</p>
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 relative">
        {items.map((f) => (
          <div key={f.title} className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card/45 p-6 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow transition-all duration-300">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/5 text-primary group-hover:from-primary/25 group-hover:to-fuchsia-500/15 transition-all">
              <f.icon className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Architecture() {
  const layers = [
    { icon: Github, label: "GitHub Repo", desc: "Clone & sync" },
    { icon: Zap, label: "Parser + Chunker", desc: "AST-aware splitting" },
    { icon: Database, label: "Vector Store", desc: "Embeddings index" },
    { icon: Sparkles, label: "LLM Reasoning", desc: "Retrieval augmented" },
  ];
  return (
    <section id="architecture" className="border-y border-border bg-card/10 backdrop-blur-sm relative py-24">
      <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary">Data Ingestion</Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">How it works</h2>
          <p className="mt-4 text-muted-foreground text-md leading-relaxed">A modern semantic retrieval pipeline built specifically for code.</p>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {layers.map((l, i) => (
            <div key={l.label} className="group relative rounded-2xl border border-border/80 bg-background/80 p-6 text-center hover:border-primary/30 transition-all duration-300 shadow-sm">
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary shadow-inner group-hover:scale-105 transition-transform">
                <l.icon className="h-5.5 w-5.5" />
              </div>
              <div className="text-sm font-semibold text-foreground">{l.label}</div>
              <div className="text-xs text-muted-foreground mt-1.5">{l.desc}</div>
              {i < layers.length - 1 && (
                <div className="absolute top-1/2 -right-4 hidden -translate-y-1/2 text-muted-foreground/30 md:block z-10 scale-125 font-bold">
                  ➔
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Demo() {
  const bullets = [
    "Ground answers in real files with line-level references",
    "Streaming responses with confidence scores",
    "Works with private repos via access token",
    "One-click documentation export",
  ];
  return (
    <section id="demo" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="text-left">
          <Badge variant="outline" className="mb-4 border-success/30 bg-success/10 text-success font-medium">Live terminal preview</Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">See YCode think</h2>
          <p className="mt-4 text-muted-foreground text-md leading-relaxed">
            Every answer is grounded in your actual source code. YCode retrieves the most relevant snippets, reasons across them, and cites its sources.
          </p>
          <ul className="mt-6 space-y-3.5">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4.5 w-4.5 text-success shrink-0" /> {b}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-xl px-6 shadow-glow"><Link to="/app">Open dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 shadow-elegant border border-border/80">
          <div className="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5"><Code2 className="h-3.5 w-3.5" /> ycode-cli v1.0.4</span>
            <div className="flex gap-1">
              <div className="h-2 w-2 rounded-full bg-muted" />
              <div className="h-2 w-2 rounded-full bg-muted" />
            </div>
          </div>
          <pre className="overflow-x-auto text-left rounded-lg bg-background/80 p-4 text-xs leading-relaxed font-mono text-muted-foreground">
{`> ycode ask "where is rate limiting?"

✓ Retrieved 4 files (avg similarity: 0.87)
✓ Reasoning across 128 tokens

Answer:
Rate limiting is implemented in \`src/middleware.ts\`
using Upstash Redis via the \`@upstash/ratelimit\` package.
It runs on the edge for all /api/* routes with a
sliding window of 10 requests / 10 seconds per IP.

References:
  ↳ src/middleware.ts:12-38
  ↳ src/lib/rate-limit.ts:1-24
  ↳ package.json:34
`}
          </pre>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="pricing" className="mx-auto max-w-5xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-primary/10 via-card to-fuchsia-500/10 p-12 text-center shadow-elegant">
        <div className="absolute inset-0 bg-radial-glow opacity-60" />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Ready to understand your code?</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground text-md leading-relaxed">Free while in beta. No credit card required. Connect your first repository in 30 seconds.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="shadow-glow rounded-xl px-6 py-6 text-md font-semibold"><Link to="/register">Get started <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl px-6 py-6 text-md"><Link to="/app">Open dashboard</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
        <div className="flex items-center gap-2 font-semibold">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 shadow-glow">
            <Code2 className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          © {new Date().getFullYear()} YCode Labs
        </div>
        <div className="flex gap-6 font-medium">
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          <a href="#" className="hover:text-foreground transition-colors">Docs</a>
          <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, Sparkles, Code2, MessagesSquare, FileText,
  Network, ShieldCheck, Zap, Github, Search, BarChart3, Check,
  Sun, Moon, Folder, File, Database, Lock, Terminal, Globe, Cpu, Eye,
  Coffee, Heart, Layers, Laptop, Command
} from "lucide-react";

export const Route = createFileRoute("/")(
  {
    head: () => ({
      meta: [
        { title: "YCode — Chat with any codebase" },
        { name: "description", content: "Upload a GitHub repository and interact with it using AI-powered codebase intelligence." },
        { property: "og:title", content: "YCode — Chat with any codebase" },
        { property: "og:description", content: "AI-powered codebase intelligence for developers." },
      ],
    }),
    component: Landing,
  });

/* ═══════════════════════════════════════════════════════════════
   HELPER: Intersection Observer Hook for scroll-triggered animations
   ═══════════════════════════════════════════════════════════════ */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ═══════════════════════════════════════════════════════════════
   HELPER: Animated Counter
   ═══════════════════════════════════════════════════════════════ */
function AnimatedCounter({ target, suffix = "", duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView(0.5);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return <span ref={ref as any} className="tabular-nums">{count.toLocaleString()}{suffix}</span>;
}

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
    } catch (e) { }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <StatsStrip />
      <Features />
      <Architecture />
      <CraftedByHumans />
      <Demo />
      <CTA />
      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   NAV — Sticky glass header with animated underlines
   ═══════════════════════════════════════════════════════════════ */
function Nav({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
          ? "glass shadow-[0_1px_20px_-6px_oklch(0_0_0/0.3)]"
          : "bg-transparent border-b border-transparent"
        }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse transition-transform duration-300 group-hover:scale-110">
            <Code2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">YCode</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {["features", "architecture", "demo", "pricing"].map((s) => (
            <a key={s} href={`#${s}`} className="nav-underline hover:text-foreground transition-colors capitalize py-1">
              {s}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-xl border border-border bg-card/40 hover:bg-accent text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex rounded-xl"><Link to="/login">Sign in</Link></Button>
          <Button asChild size="sm" className="rounded-xl shadow-glow hover:opacity-95 btn-shine">
            <Link to="/register">Get started <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HERO — Gradient mesh bg, staggered reveal, 3D mockup
   ═══════════════════════════════════════════════════════════════ */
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
      {/* Prominent Visible Background Image for Hero */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/hero-bg-developer.png"
          alt="Developer at workstation background"
          className="w-full h-full object-cover object-center opacity-40 dark:opacity-50 transition-opacity duration-500 scale-105 filter saturate-125"
        />
        {/* Gradient overlay to guarantee crisp text legibility while keeping the background image clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--background)_90%)] z-10" />
      </div>

      {/* Gradient mesh + floating orbs */}
      <div className="absolute inset-0 bg-gradient-mesh z-0 pointer-events-none" />
      <div className="absolute top-[10%] left-[15%] h-72 w-72 rounded-full bg-primary/15 blur-[120px] animate-orb-1 pointer-events-none" />
      <div className="absolute bottom-[15%] right-[10%] h-64 w-64 rounded-full bg-fuchsia-500/12 blur-[100px] animate-orb-2 pointer-events-none" />
      <div className="absolute top-[50%] left-[60%] h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px] animate-orb-3 pointer-events-none" />

      {/* Noise overlay for texture */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-32 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold text-amber-400 backdrop-blur-md shadow-lg animate-slide-up">
          <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
          Handcrafted for developers in flow state ☕
        </div>

        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl leading-tight">
          <span className="animate-text-reveal inline-block">Search & Reason Across </span>
          <span className="gradient-text-animated animate-text-reveal delay-2 inline-block">Your Repositories</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-slide-up delay-3" style={{ animationFillMode: 'both' }}>
          YCode indexes your GitHub repositories and turns them into an intelligent knowledge base.
          Ask questions and reason across your code — instantly.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-slide-up delay-4" style={{ animationFillMode: 'both' }}>
          <Button asChild size="lg" className="shadow-glow rounded-xl px-8 py-6 text-md font-semibold btn-shine">
            <Link to="/register">Start indexing free <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl px-8 py-6 text-md hover:scale-[1.02] transition-transform">
            <a href="#demo"><Github className="mr-2 h-5 w-5" /> View demo</a>
          </Button>
        </div>

        {/* Interactive App Mockup Preview — 3D Tilt */}
        <div className="mx-auto mt-20 max-w-5xl animate-slide-up delay-5" style={{ animationFillMode: 'both' }}>
          <div className="card-3d glass rounded-2xl p-2.5 shadow-elegant border border-border/80 gradient-border-active noise-overlay">
            <div className="relative z-10 rounded-xl border border-border bg-card/90 overflow-hidden shadow-inner">

              {/* Tab Selector Header */}
              <div className="flex items-center justify-between border-b border-border bg-muted/20 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-colors" />
                  <div className="h-3 w-3 rounded-full bg-green-500/70 hover:bg-green-500 transition-colors" />
                </div>
                <div className="flex items-center gap-1 bg-card border border-border/60 rounded-lg p-0.5 shadow-sm">
                  <div className="px-3 py-1 text-xs font-semibold rounded-md bg-primary text-primary-foreground shadow-sm shadow-primary/30">
                    💬 AI Chat
                  </div>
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
                    <div className="flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer transition-colors">
                      <Folder className="h-3.5 w-3.5 text-yellow-500/80" /> lib
                    </div>
                    <div className="flex items-center gap-1.5 pl-8 py-0.5 text-primary bg-primary/5 rounded border-l-2 border-primary px-1 font-semibold">
                      <File className="h-3.5 w-3.5 text-primary" /> db.ts
                    </div>
                    <div className="flex items-center gap-1.5 pl-8 py-0.5 hover:text-foreground cursor-pointer transition-colors">
                      <File className="h-3.5 w-3.5 text-muted-foreground/75" /> auth.ts
                    </div>
                    <div className="flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer transition-colors">
                      <Folder className="h-3.5 w-3.5 text-yellow-500/80" /> routes
                    </div>
                    <div className="flex items-center gap-1.5 pl-4 py-0.5 hover:text-foreground cursor-pointer transition-colors">
                      <File className="h-3.5 w-3.5 text-muted-foreground/75" /> middleware.ts
                    </div>
                    <div className="flex items-center gap-1.5 py-0.5 hover:text-foreground cursor-pointer transition-colors">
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
                          <div className="flex gap-3 animate-slide-up">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-fuchsia-500 shadow-glow grid place-items-center shrink-0">
                              <Sparkles className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <div className="space-y-3 max-w-[85%]">
                              <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-fuchsia-500/5 border border-primary/20 p-4 text-sm text-foreground shadow-sm">
                                <p className="leading-relaxed">
                                  Database connection pooling is initialized in <span className="font-mono bg-muted/60 px-1 rounded text-primary text-xs font-semibold">src/db/mysql.ts</span> using <span className="font-mono text-xs bg-muted/60 px-1 rounded text-foreground">mysql2/promise</span>.
                                </p>
                                <div className="mt-3 bg-background/80 p-3 rounded-lg border border-border/50 font-mono text-[11px] text-muted-foreground overflow-x-auto leading-normal">
                                  <span className="text-primary font-semibold">export const</span> pool = mysql.<span className="text-indigo-400">createPool</span>({`{`}
                                  {"\n"}  host: process.env.MYSQL_HOST,
                                  {"\n"}  user: process.env.MYSQL_USER,
                                  {"\n"}  connectionLimit: <span className="text-amber-400">10</span>,
                                  {"\n"}  waitForConnections: <span className="text-primary font-semibold">true</span>
                                  {"\n"}{`})`}
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 items-center">
                                <span className="text-[10px] uppercase font-bold text-muted-foreground mr-1">References:</span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline cursor-pointer bg-primary/5 px-2.5 py-0.5 rounded-full border border-primary/10 hover:border-primary/30 transition-colors">
                                  <FileText className="h-3 w-3" /> db.ts:10-18
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer bg-muted/50 px-2.5 py-0.5 rounded-full border border-border hover:border-primary/20 transition-colors">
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
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   STATS STRIP — Animated counters
   ═══════════════════════════════════════════════════════════════ */
function StatsStrip() {
  const { ref, inView } = useInView(0.3);
  const highlights = [
    { label: "AST + Vector Hybrid RAG", desc: "BM25 keyword match combined with dense vector embeddings", icon: Database },
    { label: "Self-Hosted & Private", desc: "Runs locally or on your private infrastructure without code leakage", icon: ShieldCheck },
    { label: "Interactive Graph", desc: "Auto-maps dependencies, file imports, and symbol references", icon: Network },
    { label: "Sub-Second Retrieval", desc: "Fast indexing and streaming response synthesis", icon: Zap },
  ];

  return (
    <section ref={ref} className="relative border-y border-border bg-card/30 backdrop-blur-sm py-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <div
              key={h.label}
              className={`flex items-start gap-3.5 p-4 rounded-xl border border-border/60 bg-card/50 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary shrink-0">
                <h.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">{h.label}</div>
                <div className="text-xs text-muted-foreground leading-snug mt-1">{h.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



/* ═══════════════════════════════════════════════════════════════
   FEATURES — Cards with gradient borders and staggered entrance
   ═══════════════════════════════════════════════════════════════ */
function Features() {
  const { ref, inView } = useInView(0.1);
  const items = [
    { icon: MessagesSquare, title: "AI Chat", desc: "Ask questions in natural language and get grounded answers with file references." },
    { icon: BarChart3, title: "Analytics", desc: "Understand your codebase at a glance with rich charts and insights." },
    { icon: ShieldCheck, title: "Secure by design", desc: "Your code stays private. Bring your own LLM or vector DB." },
  ];

  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-28 relative" ref={ref}>
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-orb-1" />
      <div className="absolute bottom-[10%] right-[-5%] w-[250px] h-[250px] bg-fuchsia-500/8 rounded-full blur-[100px] pointer-events-none animate-orb-2" />

      <div className="relative mx-auto max-w-2xl text-center">
        <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary">Core Capabilities</Badge>
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Everything you need to understand code</h2>
        <p className="mt-4 text-muted-foreground text-md leading-relaxed">A complete platform for indexing, exploring, and reasoning about repositories.</p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 relative">
        {items.map((f, i) => (
          <div
            key={f.title}
            className={`group relative overflow-hidden rounded-2xl border border-border/80 bg-card/45 p-6 card-hover-glow gradient-border transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="relative z-10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/5 text-primary group-hover:from-primary/30 group-hover:to-fuchsia-500/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                <f.icon className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
            {/* Hover shimmer overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-transparent group-hover:to-fuchsia-500/5 transition-all duration-500 z-0 pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}



/* ═══════════════════════════════════════════════════════════════
   ARCHITECTURE — High-throughput pipeline visualization
   ═══════════════════════════════════════════════════════════════ */
function Architecture() {
  const { ref, inView } = useInView(0.15);
  const layers = [
    { icon: Github, label: "GitHub Sync Engine", desc: "Clones, watches, & indexes source trees", num: "01", status: "Active" },
    { icon: Zap, label: "AST Parser & Chunker", desc: "Tree-sitter language-aware splitting", num: "02", status: "Real-time" },
    { icon: Database, label: "Dense Vector Store", desc: "Embeddings index & fast semantic lookup", num: "03", status: "Indexed" },
    { icon: Sparkles, label: "Grounded LLM Reasoning", desc: "Multi-file retrieval & streaming synthesis", num: "04", status: "Ready" },
  ];

  return (
    <section id="architecture" className="border-y border-border bg-card/10 backdrop-blur-sm relative py-28 overflow-hidden">
      {/* Visible Neon Developer Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/hero-bg-neon.jpg"
          alt="Neon developer workspace background"
          className="w-full h-full object-cover object-center opacity-35 dark:opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background z-10" />
      </div>
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6" ref={ref}>
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary font-semibold px-3 py-1">
            <Layers className="mr-1.5 h-3.5 w-3.5" /> Data Pipeline & Architecture
          </Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">How it works under the hood</h2>
          <p className="mt-4 text-muted-foreground text-md leading-relaxed">
            A modern, high-throughput code reasoning architecture designed for speed, safety, and deep contextual accuracy.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {layers.map((l, i) => (
            <div
              key={l.label}
              className={`group relative rounded-2xl border border-border/80 bg-background/80 p-6 text-center card-hover-glow gradient-border transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Step number badge */}
              <div className="absolute -top-3 -right-3 h-7 w-7 rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground text-[10px] font-bold grid place-items-center shadow-glow z-10">
                {l.num}
              </div>

              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary shadow-inner group-hover:scale-110 group-hover:shadow-glow transition-all duration-300">
                <l.icon className="h-6 w-6" />
              </div>
              <div className="text-sm font-semibold text-foreground">{l.label}</div>
              <div className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{l.desc}</div>

              <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/5 border border-primary/15 text-[10px] font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> {l.status}
              </div>

              {i < layers.length - 1 && (
                <div className="absolute top-1/2 -right-4 hidden -translate-y-1/2 text-primary/40 md:block z-10 text-xl font-bold">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CRAFTED BY HUMANS — Authentic Developer Experience & Showcase
   ═══════════════════════════════════════════════════════════════ */
function CraftedByHumans() {
  const { ref, inView } = useInView(0.15);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 overflow-hidden" ref={ref}>
      <div className="absolute top-[10%] right-[-5%] w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[5%] left-[-5%] w-[300px] h-[300px] bg-fuchsia-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="outline" className="mb-4 border-amber-500/30 bg-amber-500/10 text-amber-400 font-semibold px-3.5 py-1 text-xs">
          <Coffee className="mr-1.5 h-3.5 w-3.5 text-amber-400" /> Crafted by Engineers, for Engineers
        </Badge>
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Human-designed for flow state</h2>
        <p className="mt-4 text-muted-foreground text-md leading-relaxed">
          No sterile corporate templates. Handcrafted with deep care, warm ergonomics, and thoughtful details for developers who code late into the night.
        </p>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-2 items-center">
        {/* Left Side: Handcrafted Photo Gallery Grid */}
        <div className={`space-y-6 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
          <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl group transition-all duration-500 hover:border-primary/40">
            <img
              src="/developer-cafe.jpg"
              alt="Developer working late in flow state"
              className="w-full h-[340px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="glass rounded-xl px-3.5 py-2 border border-border/60 text-xs font-semibold text-foreground flex items-center gap-2 shadow-lg backdrop-blur-md">
                <Coffee className="h-4 w-4 text-amber-400" /> Late night debugging session
              </div>
              <Badge className="bg-primary text-primary-foreground text-[10px] font-mono shadow-glow">
                ☕ 100% Handcrafted UX
              </Badge>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-2xl group transition-all duration-500 hover:border-primary/40">
            <img
              src="/developer-workspace.jpg"
              alt="Ergonomic minimalist developer desk setup"
              className="w-full h-[220px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="glass rounded-xl px-3.5 py-2 border border-border/60 text-xs font-semibold text-foreground flex items-center gap-2 shadow-lg backdrop-blur-md">
                <Laptop className="h-4 w-4 text-primary" /> Ergonomic minimalist workstation
              </div>
              <span className="text-[11px] font-mono text-muted-foreground bg-background/80 px-2 py-1 rounded border border-border/60">
                ⌘K Quick Command
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Handcrafted UX Principles */}
        <div className={`space-y-6 text-left transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} style={{ transitionDelay: '200ms' }}>
          <div className="rounded-2xl border border-border/80 bg-card/60 p-6 card-hover-glow relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-amber-500/15 text-amber-400 grid place-items-center shrink-0">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">Tactile Keyboard Shortcuts</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Navigate seamlessly without touching the mouse. Press <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-muted rounded border border-border">⌘K</kbd> anywhere to search files, classes, methods, and functions in real-time.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/60 p-6 card-hover-glow relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary grid place-items-center shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">Grounded Line-Level Citations</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  No hallucinated explanations. Every answer links back directly to the exact file path and line numbers in your codebase with one-click preview drawers.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/60 p-6 card-hover-glow relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/15 text-emerald-400 grid place-items-center shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">Distraction-Free Environment</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Zero clutter, no annoying popups, and clean dark/light ambient themes designed to keep you in flow state during long programming sessions.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl glass border border-amber-500/20 bg-amber-500/5 text-xs text-amber-300/90 flex items-center gap-3">
            <Coffee className="h-5 w-5 text-amber-400 shrink-0" />
            <span>"Made by developers who spend 10+ hours a day in terminal and code editor windows."</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   DEMO — Terminal with typing animation
   ═══════════════════════════════════════════════════════════════ */
function Demo() {
  const { ref, inView } = useInView(0.15);
  const bullets = [
    "Ground answers in real files with line-level references",
    "Streaming responses with confidence scores",
    "Works with private repos via access token",
    "Instant codebase indexing & code search",
  ];

  return (
    <section id="demo" className="mx-auto max-w-7xl px-6 py-28" ref={ref}>
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className={`text-left transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
          <Badge variant="outline" className="mb-4 border-success/30 bg-success/10 text-success font-medium">Live terminal preview</Badge>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">See YCode think</h2>
          <p className="mt-4 text-muted-foreground text-md leading-relaxed">
            Every answer is grounded in your actual source code. YCode retrieves the most relevant snippets, reasons across them, and cites its sources.
          </p>
          <ul className="mt-6 space-y-3.5">
            {bullets.map((b, i) => (
              <li
                key={b}
                className={`flex items-start gap-3 text-sm text-muted-foreground transition-all duration-500 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                <div className="mt-0.5 h-5 w-5 rounded-full bg-success/15 grid place-items-center shrink-0">
                  <Check className="h-3 w-3 text-success" />
                </div>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button asChild size="lg" className="rounded-xl px-6 shadow-glow btn-shine"><Link to="/app">Open dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </div>

        <div className={`transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} style={{ transitionDelay: '200ms' }}>
          <div className="glass rounded-2xl p-4 shadow-elegant border border-border/80 card-3d gradient-border-active noise-overlay">
            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-border/60 pb-2 mb-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-success" /> ycode-cli v1.0.4
                </span>
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                </div>
              </div>
              <pre className="overflow-x-auto text-left rounded-lg bg-background/80 p-4 text-xs leading-relaxed font-mono text-muted-foreground">
                {`> ycode ask "how is repository indexing executed?"

`}<span className="text-success font-semibold">✓</span>{` Parsed AST tree nodes (AST tree-sitter)
`}<span className="text-success font-semibold">✓</span>{` Stored vectors & symbols in MySQL 8 (similarity: `}<span className="text-primary">0.91</span>{`)

`}<span className="text-foreground font-semibold">Answer:</span>{`
Repository indexing is driven by \`src/indexer/index.ts\`.
Files are parsed into syntax tree nodes, chunked into functions
and classes, and embedded into MySQL \`vectors\` and \`nodes\` tables.

`}<span className="text-muted-foreground/60">References:</span>{`
  `}<span className="text-primary">↳</span>{` backend/src/indexer/index.ts:18-85
  `}<span className="text-primary">↳</span>{` backend/src/db/mysql.ts:1-60
  `}<span className="text-primary">↳</span>{` backend/src/retriever/search.ts:12-44`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CTA — Animated gradient bg with floating particles
   ═══════════════════════════════════════════════════════════════ */
function CTA() {
  const { ref, inView } = useInView(0.2);
  return (
    <section id="pricing" className="mx-auto max-w-5xl px-6 py-20 relative" ref={ref}>
      <div className={`relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-primary/10 via-card to-fuchsia-500/10 p-12 sm:p-16 text-center shadow-elegant gradient-border-active noise-overlay transition-all duration-700 ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
        {/* Visible Background Image texture */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-3xl">
          <img
            src="/hero-bg-glasses.png"
            alt="Glasses and coffee on laptop background"
            className="w-full h-full object-cover object-center opacity-45 dark:opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/90 z-10 backdrop-blur-[2px]" />
        </div>

        <div className="absolute inset-0 bg-gradient-mesh opacity-60 pointer-events-none z-0" />

        {/* Floating particles */}
        <div className="absolute top-[15%] left-[10%] h-2 w-2 rounded-full bg-primary/40 animate-twinkle pointer-events-none z-10" />
        <div className="absolute top-[25%] right-[15%] h-1.5 w-1.5 rounded-full bg-fuchsia-400/40 animate-twinkle pointer-events-none z-10" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-[20%] left-[20%] h-1.5 w-1.5 rounded-full bg-cyan-400/40 animate-twinkle pointer-events-none z-10" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[60%] right-[25%] h-2 w-2 rounded-full bg-primary/30 animate-twinkle pointer-events-none z-10" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[35%] left-[60%] h-1 w-1 rounded-full bg-fuchsia-300/50 animate-twinkle pointer-events-none z-10" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[5%] h-1 w-1 rounded-full bg-primary/50 animate-twinkle pointer-events-none z-10" style={{ animationDelay: '0.8s' }} />

        <div className="relative max-w-2xl mx-auto z-10">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Ready to understand your code?</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground text-md leading-relaxed">Free while in beta. No credit card required. Connect your first repository in 30 seconds.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="shadow-glow rounded-xl px-8 py-6 text-md font-semibold btn-shine">
              <Link to="/register">Get started <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl px-8 py-6 text-md hover:scale-[1.02] transition-transform">
              <Link to="/app">Open dashboard</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FOOTER — Gradient border, hover effects
   ═══════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="relative border-t border-border overflow-hidden">
      {/* Animated top gradient line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
        <div className="flex items-center gap-2 font-semibold">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse">
            <Code2 className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          © {new Date().getFullYear()} YCode Labs
        </div>
        <div className="flex gap-6 font-medium">
          {["Privacy", "Terms", "GitHub"].map((link) => (
            <a key={link} href="#" className="nav-underline hover:text-foreground transition-colors py-1">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

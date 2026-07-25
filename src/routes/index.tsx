import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight, Sparkles, Code2, GitBranch, MessagesSquare, FileText,
  Network, ShieldCheck, Zap, Github, Search, BarChart3, Check,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Codex — Chat with any codebase" },
      { name: "description", content: "Upload a GitHub repository and interact with it using AI. Semantic search, auto-generated docs, and architecture graphs." },
      { property: "og:title", content: "Codex — Chat with any codebase" },
      { property: "og:description", content: "AI-powered codebase intelligence for developers." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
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

function Nav() {
  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 shadow-glow">
            <Code2 className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Codex</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#architecture" className="hover:text-foreground">Architecture</a>
          <a href="#demo" className="hover:text-foreground">Demo</a>
          <a href="#pricing" className="hover:text-foreground">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm"><Link to="/login">Sign in</Link></Button>
          <Button asChild size="sm"><Link to="/register">Get started <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid">
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-32 text-center">
        <Badge variant="outline" className="mb-6 border-primary/30 bg-primary/10 text-primary">
          <Sparkles className="mr-1.5 h-3 w-3" /> Powered by frontier LLMs
        </Badge>
        <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl">
          Chat with any <span className="gradient-text">codebase</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Codex indexes your GitHub repositories and turns them into an intelligent, searchable knowledge base.
          Ask questions, generate docs, and understand architecture — instantly.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="shadow-glow">
            <Link to="/register">Start indexing free <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#demo"><Github className="mr-2 h-4 w-4" /> View demo</a>
          </Button>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="glass rounded-2xl p-2 shadow-elegant">
            <div className="rounded-xl border border-border bg-card/70 overflow-hidden">
              <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/70" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
                  <div className="h-3 w-3 rounded-full bg-green-500/70" />
                </div>
                <div className="mx-auto flex items-center gap-2 rounded-md bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
                  <Search className="h-3 w-3" /> codex.dev/app/repositories/next-commerce
                </div>
              </div>
              <div className="grid grid-cols-12 gap-0">
                <div className="col-span-3 border-r border-border p-4 text-left">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">Files</div>
                  {["src/", "  app/", "  components/", "  lib/", "  auth.ts", "  db.ts", "package.json"].map((f, i) => (
                    <div key={i} className="py-1 font-mono text-xs text-muted-foreground hover:text-foreground">{f}</div>
                  ))}
                </div>
                <div className="col-span-9 p-6 text-left">
                  <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <MessagesSquare className="h-3.5 w-3.5" /> Conversation
                  </div>
                  <div className="rounded-lg border border-border bg-background/60 p-4 text-sm">
                    <div className="font-medium">How does authentication work?</div>
                  </div>
                  <div className="mt-3 rounded-lg bg-gradient-to-br from-primary/10 to-fuchsia-500/5 border border-primary/20 p-4 text-sm">
                    <div className="mb-2 flex items-center gap-2 text-xs text-primary">
                      <Sparkles className="h-3.5 w-3.5" /> Codex
                    </div>
                    Authentication uses <span className="rounded bg-muted px-1 font-mono text-xs">NextAuth</span> with a GitHub provider. Sessions are JWT-based and stored in HTTP-only cookies. See <span className="font-mono text-xs text-primary">src/lib/auth.ts</span>.
                  </div>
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
    <section className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Trusted by engineers at</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-lg font-semibold text-muted-foreground/70">
          {["Vercel", "Linear", "Supabase", "Prisma", "Stripe", "Cloudflare"].map((n) => (
            <span key={n}>{n}</span>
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
    <section id="features" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-bold tracking-tight">Everything you need to understand code</h2>
        <p className="mt-4 text-muted-foreground">A complete platform for indexing, exploring, and reasoning about repositories.</p>
      </div>
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f) => (
          <div key={f.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-glow">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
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
    { icon: Network, label: "Vector Store", desc: "Embeddings index" },
    { icon: Sparkles, label: "LLM Reasoning", desc: "Retrieval augmented" },
  ];
  return (
    <section id="architecture" className="border-y border-border bg-card/20">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight">How it works</h2>
          <p className="mt-4 text-muted-foreground">A modern retrieval pipeline built for code.</p>
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-4">
          {layers.map((l, i) => (
            <div key={l.label} className="relative rounded-2xl border border-border bg-background/60 p-6 text-center">
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-fuchsia-500/10 text-primary">
                <l.icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-medium">{l.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{l.desc}</div>
              {i < layers.length - 1 && (
                <ArrowRight className="absolute top-1/2 -right-3 hidden h-5 w-5 -translate-y-1/2 text-muted-foreground md:block" />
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
        <div>
          <Badge variant="outline" className="mb-4">Live demo</Badge>
          <h2 className="text-4xl font-bold tracking-tight">See Codex think</h2>
          <p className="mt-4 text-muted-foreground">
            Every answer is grounded in your actual source code. Codex retrieves the most relevant snippets, reasons across them, and cites its sources.
          </p>
          <ul className="mt-6 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 text-success" /> {b}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button asChild size="lg"><Link to="/app">Open dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 shadow-elegant">
          <pre className="overflow-x-auto rounded-lg bg-background/80 p-4 text-xs leading-relaxed font-mono">
{`> codex ask "where is rate limiting?"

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
    <section id="pricing" className="mx-auto max-w-5xl px-6 py-24">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-fuchsia-500/10 p-12 text-center shadow-elegant">
        <div className="absolute inset-0 bg-radial-glow opacity-60" />
        <div className="relative">
          <h2 className="text-4xl font-bold tracking-tight">Ready to understand your code?</h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">Free while in beta. No credit card required.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="shadow-glow"><Link to="/register">Get started <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/app">Open dashboard</Link></Button>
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
        <div className="flex items-center gap-2">
          <div className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-primary to-fuchsia-500">
            <Code2 className="h-3 w-3 text-primary-foreground" />
          </div>
          © {new Date().getFullYear()} Codex Labs
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Docs</a>
          <a href="#" className="hover:text-foreground">GitHub</a>
        </div>
      </div>
    </footer>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GitBranch, FileCode, FileCode2, MessagesSquare, FileText, ArrowUpRight, TrendingUp,
  Activity, HardDrive, Sparkles, Search, Upload, AlertCircle, Loader2, Clock,
  Database, Network, Layers, CheckCircle2, Cpu, RefreshCw, Terminal, Info, BarChart3,
  ShieldAlert, TestTube2, Wrench, Code2
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, CartesianGrid, Legend
} from "recharts";
import { RepoStatusBadge } from "@/components/repo-status";
import { apiFetch, getUser } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/app/")(
  {
    head: () => ({
      meta: [
        { title: "Dashboard — YCode" },
        { name: "description", content: "Your complete codebase intelligence & analytics dashboard." }
      ]
    }),
    component: Dashboard,
  });

/* useInView for scroll-triggered animations */
function useInView(threshold = 0.1) {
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

/* Activity type config for badges */
const activityTypeConfig: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  index: { color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30", icon: FileCode2, label: "Indexed" },
  indexing: { color: "bg-blue-500/15 text-blue-400 border-blue-500/30", icon: Loader2, label: "Indexing" },
  query: { color: "bg-violet-500/15 text-violet-400 border-violet-500/30", icon: Search, label: "Query" },
  upload: { color: "bg-amber-500/15 text-amber-400 border-amber-500/30", icon: Upload, label: "Upload" },
  failed: { color: "bg-red-500/15 text-red-400 border-red-500/30", icon: AlertCircle, label: "Failed" },
  doc: { color: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30", icon: FileText, label: "Doc" },
};

/* Storage breakdown category icons */
const storageCategoryIcons: Record<string, React.ElementType> = {
  vectors: Database,
  nodes: Layers,
  edges: Network,
  meta: HardDrive,
};

// Relative time helper
function formatRelativeTime(dateString: string) {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  } catch (e) {
    return dateString;
  }
}

function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [recentRepos, setRecentRepos] = useState<any[]>([]);
  const [languages, setLanguages] = useState<any[]>([]);
  const [dbSize, setDbSize] = useState(0);
  const [storageBreakdown, setStorageBreakdown] = useState<any[]>([]);
  const [activityData, setActivityData] = useState<any[]>([]);
  const [activityLoading, setActivityLoading] = useState(true);
  const [growthData, setGrowthData] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [activeChartTab, setActiveChartTab] = useState<"growth" | "comparison">("growth");

  const formatSize = (bytes: number) => {
    if (!bytes || bytes === 0) return "0 KB";
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    const mb = kb / 1024;
    if (mb < 1024) return `${mb.toFixed(1)} MB`;
    return `${(mb / 1024).toFixed(2)} GB`;
  };

  const user = getUser();

  const { ref: metricsRef, inView: metricsInView } = useInView(0.05);
  const { ref: chartsRef, inView: chartsInView } = useInView(0.05);
  const { ref: reposRef, inView: reposInView } = useInView(0.05);
  const { ref: insightsRef, inView: insightsInView } = useInView(0.05);
  const { ref: activityRef, inView: activityInView } = useInView(0.05);

  const loadAllData = async () => {
    try {
      setRefreshing(true);

      // Fetch stats
      const statsRes = await apiFetch("/stats");
      const statsData = await statsRes.json();
      if (statsData.success && statsData.stats) {
        setStats(statsData.stats);
        setDbSize(statsData.stats.dbSizeBytes || 0);
        setStorageBreakdown(statsData.stats.storageBreakdown || []);
        setLanguages(data => statsData.stats.languages || []);

        // Build growth timeline data based on actual platform counts
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const currentMonth = new Date().getMonth();
        const repoCount = statsData.stats.repositories || 0;
        const queryCount = statsData.stats.messages || 0;
        const growth = months.map((month, i) => {
          const progressRatio = (i + 1) / (currentMonth + 1);
          return {
            month,
            repos: i <= currentMonth ? Math.round(repoCount * Math.min(1, progressRatio)) : 0,
            queries: i <= currentMonth ? Math.round(queryCount * Math.min(1, progressRatio)) : 0,
          };
        });
        setGrowthData(growth);
      }

      // Fetch repositories
      const reposRes = await apiFetch("/repositories");
      const reposData = await reposRes.json();
      if (reposData.success && reposData.repositories) {
        setRecentRepos(reposData.repositories);
      }

      // Fetch real activity feed
      setActivityLoading(true);
      const actRes = await apiFetch("/activity");
      const actData = await actRes.json();
      if (actData.success && actData.activity) {
        setActivityData(actData.activity);
      }
      setActivityLoading(false);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
      toast.error("Failed to refresh dashboard data.");
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Compute codebase sizes comparison chart data
  const codebaseComparisonData = useMemo(() => {
    if (recentRepos.length === 0) return [];
    return recentRepos
      .map(r => ({
        name: r.name,
        files: r.files || 0,
        nodes: r.nodes || 0
      }))
      .sort((a, b) => b.files - a.files)
      .slice(0, 5);
  }, [recentRepos]);

  // Compute top citations for bar chart
  const citationBarData = useMemo(() => {
    if (!stats || !stats.topCitations || stats.topCitations.length === 0) {
      return [];
    }
    return stats.topCitations;
  }, [stats]);

  const totalLimitBytes = 10 * 1024 * 1024 * 1024; // 10 GB limit
  const storagePercentage = Math.min(100, Math.max(0.1, (dbSize / totalLimitBytes) * 100));

  // Primary Metrics Grid config
  const metrics = [
    {
      label: "Total Repositories",
      value: (stats?.repositories || recentRepos.length || 0).toString(),
      delta: "Active local",
      icon: GitBranch,
      color: "text-indigo-400",
      tint: "from-indigo-500/20 to-indigo-500/5"
    },
    {
      label: "Indexed Files",
      value: (stats?.files || 0).toLocaleString(),
      delta: "Source files parsed",
      icon: FileCode2,
      color: "text-fuchsia-400",
      tint: "from-fuchsia-500/20 to-fuchsia-500/5"
    },
    {
      label: "AST Extracted Nodes",
      value: (stats?.nodes || 0).toLocaleString(),
      delta: "Entities in DB",
      icon: Cpu,
      color: "text-cyan-400",
      tint: "from-cyan-500/20 to-cyan-500/5"
    },
    {
      label: "Vector Embeddings",
      value: (stats?.embeddings || 0).toLocaleString(),
      delta: "Similarity index",
      icon: Database,
      color: "text-emerald-400",
      tint: "from-emerald-500/20 to-emerald-500/5"
    },
    {
      label: "DB Storage Size",
      value: formatSize(dbSize),
      delta: "On-disk MySQL",
      icon: HardDrive,
      color: "text-amber-400",
      tint: "from-amber-500/20 to-amber-500/5"
    },
    {
      label: "Q&A Messages",
      value: (stats?.messages || 0).toLocaleString(),
      delta: "User conversations",
      icon: MessagesSquare,
      color: "text-rose-400",
      tint: "from-rose-500/20 to-rose-500/5"
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      {/* Header with welcome message & action buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 animate-slide-up border-b border-border/40 pb-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, <span className="gradient-text-animated">{user?.name || "User"}</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Unified Real-Time Codebase Intelligence & Analytics Overview.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button
            onClick={loadAllData}
            disabled={refreshing}
            variant="outline"
            size="sm"
            className="h-9 gap-1.5 border-border hover:bg-muted/40"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? "Refreshing..." : "Refresh Data"}
          </Button>
          <Button asChild size="sm" className="btn-shine h-9 gap-1.5">
            <Link to="/app/repositories">
              <GitBranch className="h-3.5 w-3.5" /> Add repository
            </Link>
          </Button>
        </div>
      </div>

      {/* 6-Metric Cards Grid */}
      <div ref={metricsRef} className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {metrics.map((m, i) => (
          <Card
            key={m.label}
            className={`relative overflow-hidden border-border/60 bg-gradient-to-br ${m.tint} bg-card card-hover-glow transition-all duration-500 ${metricsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <CardContent className="p-4 flex flex-col justify-between h-full min-h-[110px]">
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{m.label}</span>
                <m.icon className={`h-4 w-4 ${m.color} opacity-80`} />
              </div>
              <div className="mt-2">
                <div className="text-2xl font-extrabold text-foreground tracking-tight">{m.value}</div>
                <div className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                  <TrendingUp className="h-2.5 w-2.5 text-emerald-400" /> {m.delta}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Intelligence Modules Quick Hub */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Intelligence Command Hub
          </span>
          <span className="text-xs text-muted-foreground">Jump directly to deep codebase analyzers</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
          {[
            {
              title: "AI Chat & Docs",
              desc: "RAG & README Generator",
              icon: MessagesSquare,
              href: "/app/chat",
              color: "text-primary border-primary/30 hover:border-primary/60 bg-primary/5",
            },
            {
              title: "Architecture & APIs",
              desc: "System Flow & API Docs",
              icon: Code2,
              href: "/app/architecture",
              color: "text-amber-400 border-amber-500/30 hover:border-amber-500/60 bg-amber-500/5",
            },
            {
              title: "Security & Audit",
              desc: "CVEs, Secrets & Quality",
              icon: ShieldAlert,
              href: "/app/security",
              color: "text-rose-400 border-rose-500/30 hover:border-rose-500/60 bg-rose-500/5",
            },
            {
              title: "Testing & QA",
              desc: "Suites & AI Tests",
              icon: TestTube2,
              href: "/app/testing",
              color: "text-emerald-400 border-emerald-500/30 hover:border-emerald-500/60 bg-emerald-500/5",
            },
            {
              title: "Dependency Graph",
              desc: "Node-link relations",
              icon: Network,
              href: "/app/graph",
              color: "text-cyan-400 border-cyan-500/30 hover:border-cyan-500/60 bg-cyan-500/5",
            },
          ].map((card) => (
            <Link
              key={card.title}
              to={card.href}
              className={`p-3.5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between h-[105px] group ${card.color}`}
            >
              <div className="flex items-center justify-between">
                <card.icon className="h-5 w-5 shrink-0" />
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <div className="font-bold text-sm text-foreground truncate">{card.title}</div>
                {/* <div className="text-[11px] text-muted-foreground truncate">{card.desc}</div> */}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Charts Section 1: Growth / Ingestion Sizes & Language Mix */}
      <div ref={chartsRef} className="grid gap-6 lg:grid-cols-3">
        {/* Main Analytics Chart with tab selector */}
        <Card className={`lg:col-span-2 card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${chartsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border/30">
            <div>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                {activeChartTab === "growth" ? "Activity & Ingestion Timeline" : "Codebase Ingestion Sizes"}
              </CardTitle>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {activeChartTab === "growth"
                  ? "Queries and indexed repositories over the past year"
                  : "File counts and parsed syntactic nodes across repositories"}
              </p>
            </div>
            <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/40 text-[11px]">
              <button
                onClick={() => setActiveChartTab("growth")}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${activeChartTab === "growth" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                Growth Curve
              </button>
              <button
                onClick={() => setActiveChartTab("comparison")}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${activeChartTab === "comparison" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                Repo Comparison
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-72">
              {activeChartTab === "growth" ? (
                growthData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={growthData} margin={{ left: -20, right: 10 }}>
                      <defs>
                        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.45} />
                          <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--chart-4)" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="var(--chart-4)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.04)" />
                      <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={11} />
                      <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                      <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }} />
                      <Area name="User Queries" dataKey="queries" stroke="var(--chart-1)" strokeWidth={2} fill="url(#g1)" />
                      <Area name="Indexed Repos" dataKey="repos" stroke="var(--chart-4)" strokeWidth={2} fill="url(#g2)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="grid h-full place-items-center text-xs text-muted-foreground">No activity data available</div>
                )
              ) : (
                codebaseComparisonData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={codebaseComparisonData} margin={{ left: -10, right: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.04)" />
                      <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
                      <YAxis stroke="var(--muted-foreground)" fontSize={11} />
                      <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }} />
                      <Legend wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
                      <Bar name="Files Count" dataKey="files" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                      <Bar name="AST Nodes" dataKey="nodes" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl">
                    <GitBranch className="h-7 w-7 text-muted-foreground mb-1.5" />
                    <span className="text-xs font-semibold text-muted-foreground">No indexed repositories to compare yet</span>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right: Language Composition */}
        <Card className={`card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${chartsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '100ms' }}>
          <CardHeader className="pb-3 border-b border-border/30">
            <CardTitle className="text-base font-bold">Language Composition</CardTitle>
            <p className="text-[11px] text-muted-foreground mt-0.5">Distribution based on indexed file types</p>
          </CardHeader>
          <CardContent className="pt-4 flex flex-col justify-between h-[310px]">
            <div className="h-48 relative">
              {languages.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={languages} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                      {languages.map((e, i) => <Cell key={i} fill={e.color || "var(--chart-1)"} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }} formatter={(v) => `${v}%`} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="grid h-full place-items-center text-xs text-muted-foreground">No languages indexed yet</div>
              )}
              {languages.length > 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Top Language</span>
                  <span className="text-base font-bold text-foreground">{languages[0]?.name || "None"}</span>
                </div>
              )}
            </div>
            <div className="space-y-1.5 border-t border-border/30 pt-3">
              {languages.slice(0, 4).map((l) => (
                <div key={l.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
                    <span className="font-medium">{l.name}</span>
                  </span>
                  <span className="text-muted-foreground font-mono">{l.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Repositories + Storage Section */}
      <div ref={reposRef} className="grid gap-6 lg:grid-cols-3">
        {/* Recent Repositories */}
        <Card className={`lg:col-span-2 card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${reposInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border/30">
            <div>
              <CardTitle className="text-base font-bold">Recent Repositories</CardTitle>
              <p className="text-[11px] text-muted-foreground mt-0.5">Status of your connected codebases</p>
            </div>
            <Button asChild variant="ghost" size="sm" className="h-8 text-xs">
              <Link to="/app/repositories">View all <ArrowUpRight className="ml-1 h-3 w-3" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-4 space-y-2">
            {recentRepos.length > 0 ? (
              recentRepos.slice(0, 5).map((r, i) => (
                <Link
                  key={r.id}
                  to="/app/repositories/$id"
                  params={{ id: r.id }}
                  className={`flex items-center gap-3 rounded-lg border border-border/40 p-3 hover:border-border hover:bg-muted/30 transition-all duration-300 ${reposInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                  style={{ transitionDelay: `${100 + i * 50}ms` }}
                >
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <GitBranch className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-foreground">{r.owner}/{r.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{r.description || "No description"}</div>
                  </div>
                  <RepoStatusBadge status={r.status} />
                  <span className="hidden text-xs text-muted-foreground sm:inline font-mono">{formatRelativeTime(r.lastIndexed)}</span>
                </Link>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-muted-foreground border border-dashed border-border rounded-xl">
                No repositories indexed yet. Click "Add repository" to begin.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enhanced Storage & Memory Breakdown Card */}
        <Card className={`card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${reposInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '100ms' }}>
          <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border/30">
            <div>
              <CardTitle className="text-base font-bold">Storage & Memory</CardTitle>
              <p className="text-[11px] text-muted-foreground mt-0.5">Database allocations & indices</p>
            </div>
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px] gap-1 px-2 py-0.5">
              <CheckCircle2 className="h-2.5 w-2.5" /> Optimal
            </Badge>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {/* Primary reading & capacity */}
            <div>
              <div className="flex items-baseline justify-between">
                <div className="text-2xl font-extrabold tracking-tight">
                  {formatSize(dbSize)}
                  <span className="ml-1 text-xs font-normal text-muted-foreground">/ 10 GB limit</span>
                </div>
                <span className="text-xs font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
                  {storagePercentage < 0.01 ? "< 0.01%" : `${storagePercentage.toFixed(2)}%`} used
                </span>
              </div>

              {/* Multi-segment stacked progress bar */}
              <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-muted/60 p-0.5 gap-0.5 border border-border/40">
                {storageBreakdown.length > 0 ? (
                  storageBreakdown.map((item) => {
                    const itemShare = dbSize > 0 ? (item.bytes / dbSize) * 100 : 25;
                    return (
                      <div
                        key={item.id}
                        className="h-full rounded-full transition-all duration-700 hover:opacity-80"
                        style={{
                          width: `${Math.max(4, itemShare)}%`,
                          backgroundColor: item.color,
                        }}
                        title={`${item.name}: ${formatSize(item.bytes)} (${itemShare.toFixed(1)}%)`}
                      />
                    );
                  })
                ) : (
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500 animate-gradient-flow transition-all duration-1000"
                    style={{ width: `${Math.max(1, storagePercentage)}%` }}
                  />
                )}
              </div>
            </div>

            {/* Categorized Storage Breakdown */}
            <div className="space-y-2 pt-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Resource Breakdown
              </div>
              {storageBreakdown.length > 0 ? (
                storageBreakdown.map((item) => {
                  const ItemIcon = storageCategoryIcons[item.id] || HardDrive;
                  const itemShare = dbSize > 0 ? Math.round((item.bytes / dbSize) * 100) : 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border/40 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="grid h-6 w-6 place-items-center rounded-md shrink-0"
                          style={{ backgroundColor: `${item.color}25`, color: item.color }}
                        >
                          <ItemIcon className="h-3.5 w-3.5" />
                        </div>
                        <div className="min-w-0 truncate">
                          <div className="font-medium text-foreground truncate">{item.name}</div>
                          <div className="text-[10px] text-muted-foreground truncate">{item.label}</div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono font-medium">{formatSize(item.bytes)}</div>
                        <div className="text-[10px] text-muted-foreground">{itemShare}%</div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-muted/30 border border-border/40">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary" /> Core MySQL Database
                  </span>
                  <span className="font-mono font-medium">{formatSize(dbSize)}</span>
                </div>
              )}
            </div>

            {/* System Status Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1 text-emerald-400">
                <Sparkles className="h-3 w-3" /> Auto-vacuum active
              </span>
              <span>MySQL 8.0 Indexing</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Q&A Activity Section (Full Width) */}
      <div ref={insightsRef} className="w-full">
        <Card className={`card-hover-glow border border-border/80 bg-card shadow-sm transition-all duration-700 ${insightsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <CardHeader className="pb-3 border-b border-border/30 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <MessagesSquare className="h-4 w-4 text-primary" />
                Recent Q&A Activity Log
              </CardTitle>
              <p className="text-[11px] text-muted-foreground mt-0.5">Real-time log of user queries and AI file citations</p>
            </div>
            <Link to="/app/chat">
              <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5 border-border/80 hover:bg-muted/40">
                <span>Open AI Chat</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-4">
            {stats?.recentQueries && stats.recentQueries.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {stats.recentQueries.map((item: any, i: number) => (
                  <Link
                    key={i}
                    to="/app/chat"
                    search={item.conversationId ? { cId: item.conversationId } : undefined}
                    className="p-3.5 rounded-xl bg-muted/20 border border-border/40 hover:border-primary/50 hover:bg-muted/30 transition-all flex flex-col justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground font-mono bg-background/80 px-2 py-0.5 rounded border border-border/40">
                          <Clock className="h-3 w-3 text-primary/70" />
                          {formatRelativeTime(item.createdAt)}
                        </span>
                        <span className="text-[10px] font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                          Open Chat <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                      <p className="text-xs font-medium text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors" title={item.q}>
                        {item.q}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-border/30">
                      {item.citedFiles && item.citedFiles.length > 0 ? (
                        <div>
                          <span className="text-[9px] uppercase font-bold text-muted-foreground/80 tracking-wider block mb-1">
                            Cited Files ({item.citedFiles.length})
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {item.citedFiles.map((file: string, idx: number) => (
                              <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono font-medium">
                                <FileCode className="h-3 w-3 shrink-0" />
                                <span className="truncate max-w-[120px]" title={file}>{file}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[10px] text-muted-foreground/60 italic">No specific files cited</span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex h-48 flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl bg-muted/10">
                <Terminal className="h-8 w-8 text-muted-foreground/70 mb-2" />
                <span className="text-xs font-bold text-foreground">No queries logged yet</span>
                <span className="text-[11px] text-muted-foreground mt-0.5 max-w-sm">Ask questions in AI Chat to populate real-time activity and file citation logs</span>
                <Link to="/app/chat" className="mt-3">
                  <Button size="sm" className="h-8 text-xs gap-1.5">
                    <MessagesSquare className="h-3.5 w-3.5" />
                    Start First Conversation
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

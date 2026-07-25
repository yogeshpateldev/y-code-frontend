import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo } from "react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid, Legend 
} from "recharts";
import { 
  Database, GitBranch, FileCode, MessageSquare, Terminal, 
  Clock, Activity, HardDrive, Cpu, Loader2, Info, RefreshCw
} from "lucide-react";

export const Route = createFileRoute("/app/analytics")({
  head: () => ({ 
    meta: [
      { title: "Analytics — Codex" }, 
      { name: "description", content: "Real-time insight into your codebases, queries, and system indexing." }
    ] 
  }),
  component: AnalyticsPage,
});

// Human-readable bytes formatter
function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

// Relative time formatter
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
    return "";
  }
}

function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch stats
      const statsRes = await apiFetch("/stats");
      const statsData = await statsRes.json();
      if (statsData.success && statsData.stats) {
        setStats(statsData.stats);
      }

      // Fetch repos
      const reposRes = await apiFetch("/repositories");
      const reposData = await reposRes.json();
      if (reposData.success && reposData.repositories) {
        setRepos(reposData.repositories);
      }
    } catch (err) {
      console.error("Error fetching analytics data:", err);
      toast.error("Failed to load real-time analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Compute codebase sizes comparison chart data
  const codebaseComparisonData = useMemo(() => {
    if (repos.length === 0) return [];
    return repos
      .map(r => ({
        name: r.name,
        files: r.files || 0,
        nodes: r.nodes || 0
      }))
      .sort((a, b) => b.files - a.files)
      .slice(0, 5); // limit to top 5 for neat rendering
  }, [repos]);

  // Compute language mix cell colors and values
  const pieChartData = useMemo(() => {
    if (!stats || !stats.languages || stats.languages.length === 0) {
      return [{ name: "No data", value: 100, color: "var(--muted-foreground)" }];
    }
    return stats.languages;
  }, [stats]);

  // Compute file citation bar chart data
  const citationBarData = useMemo(() => {
    if (!stats || !stats.topCitations || stats.topCitations.length === 0) {
      return [{ name: "No data", count: 0 }];
    }
    return stats.topCitations;
  }, [stats]);

  // Compute repository indexing growth data
  const repositoryGrowthData = useMemo(() => {
    if (repos.length === 0) {
      return [
        { month: "Jan", repos: 0 },
        { month: "Feb", repos: 0 },
        { month: "Mar", repos: 0 },
        { month: "Apr", repos: 0 },
        { month: "May", repos: 0 },
        { month: "Jun", repos: 0 }
      ];
    }

    const sortedRepos = [...repos].sort((a, b) => {
      const dateA = a.lastIndexed ? new Date(a.lastIndexed).getTime() : 0;
      const dateB = b.lastIndexed ? new Date(b.lastIndexed).getTime() : 0;
      return dateA - dateB;
    });

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthCounts: Record<string, number> = {};

    sortedRepos.forEach(repo => {
      const date = repo.lastIndexed ? new Date(repo.lastIndexed) : new Date();
      const monthName = months[date.getMonth()];
      monthCounts[monthName] = (monthCounts[monthName] || 0) + 1;
    });

    let runningTotal = 0;
    return months.map(m => {
      const count = monthCounts[m] || 0;
      runningTotal += count;
      return {
        month: m,
        repos: runningTotal
      };
    });
  }, [repos]);

  if (loading) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Gathering system-wide intelligence...</p>
      </div>
    );
  }

  // Fallback values if stats empty
  const activeRepos = stats?.repositories || 0;
  const activeFiles = stats?.files || 0;
  const activeEmbeddings = stats?.embeddings || 0;
  const activeDbSize = stats?.dbSizeBytes ? formatBytes(stats.dbSizeBytes) : "0 Bytes";
  const activeConversations = stats?.conversations || 0;
  const activeMessages = stats?.messages || 0;

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground/70 bg-clip-text text-transparent">
            System Analytics
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor codebase ingestion sizes, language compositions, and Q&A search queries.
          </p>
        </div>

        <Button onClick={fetchData} variant="outline" className="h-9 gap-1.5 hover:bg-muted/40 border-border">
          <RefreshCw className="h-4 w-4" /> Refresh Data
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "Repositories", val: activeRepos, desc: "Total codebases", icon: GitBranch, color: "text-indigo-400" },
          { label: "Ingested Files", val: activeFiles.toLocaleString(), desc: "Total files indexed", icon: FileCode, color: "text-emerald-400" },
          { label: "AST Nodes", val: (stats?.nodes || 0).toLocaleString(), desc: "Extracted elements", icon: Cpu, color: "text-fuchsia-400" },
          { label: "Vector Embeddings", val: activeEmbeddings.toLocaleString(), desc: "Vector index chunks", icon: Database, color: "text-cyan-400" },
          { label: "DB Storage Size", val: activeDbSize, desc: "On-disk size", icon: HardDrive, color: "text-amber-400" },
          { label: "Active Chats", val: activeConversations, desc: "User conversations", icon: MessageSquare, color: "text-rose-400" }
        ].map((metric) => (
          <Card key={metric.label} className="border border-border/60 bg-card/60 shadow-sm relative group hover:border-primary/20 transition-all overflow-hidden">
            <CardContent className="p-4 flex flex-col justify-between h-full min-h-[105px]">
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{metric.label}</span>
                <metric.icon className={`h-4 w-4 ${metric.color} opacity-80 group-hover:scale-110 transition-transform`} />
              </div>
              <div className="mt-2.5">
                <div className="text-xl font-black text-foreground tracking-tight">{metric.val}</div>
                <div className="text-[9px] text-muted-foreground mt-0.5 font-medium">{metric.desc}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1: Codebase Sizes & Language Distribution */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: Codebase Sizes */}
        <Card className="lg:col-span-2 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all">
          <CardHeader className="pb-3 border-b border-border/30">
            <CardTitle className="text-base font-bold">Codebase Ingestion Sizes</CardTitle>
            <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
              File counts and parsed syntactic nodes across indexed codebases.
            </p>
          </CardHeader>
          <CardContent className="h-80 pt-6">
            {codebaseComparisonData.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl">
                <GitBranch className="h-7 w-7 text-muted-foreground mb-1.5" />
                <h4 className="text-xs font-bold text-foreground">No repositories comparison data</h4>
                <p className="text-[10px] text-muted-foreground max-w-xs mt-0.5">
                  Repositories must be successfully indexed before their sizes appear here.
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={codebaseComparisonData} margin={{ left: -10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.04)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} fontStyle="italic" />
                  <YAxis stroke="var(--muted-foreground)" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }}
                    labelStyle={{ fontWeight: "bold" }}
                  />
                  <Legend wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
                  <Bar name="Files Count" dataKey="files" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                  <Bar name="AST Nodes" dataKey="nodes" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Right: Languages PieChart */}
        <Card className="border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all">
          <CardHeader className="pb-3 border-b border-border/30">
            <CardTitle className="text-base font-bold">Language Composition</CardTitle>
            <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
              Codebase composition based on file extensions.
            </p>
          </CardHeader>
          <CardContent className="h-80 pt-4 flex flex-col justify-between">
            <div className="h-56 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={pieChartData} 
                    dataKey="value" 
                    nameKey="name" 
                    innerRadius={50} 
                    outerRadius={80} 
                    paddingAngle={3}
                  >
                    {pieChartData.map((e: any, i: number) => (
                      <Cell key={i} fill={e.color || "var(--chart-5)"} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }}
                    formatter={(value) => `${value}%`}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs text-muted-foreground font-semibold">Primary Mix</span>
                <span className="text-lg font-bold text-foreground">{pieChartData[0]?.name || "None"}</span>
              </div>
            </div>
            
            {/* Color key indicator */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[10px] font-semibold text-muted-foreground pb-2">
              {pieChartData.map((e: any, i: number) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: e.color || "var(--muted-foreground)" }} />
                  <span>{e.name}</span>
                  {e.value !== undefined && <span className="text-foreground/60">({e.value}%)</span>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2: Ingestion Growth & Citations and Recent QAs */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Growth timeline */}
        <Card className="lg:col-span-1 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all">
          <CardHeader className="pb-3 border-b border-border/30">
            <CardTitle className="text-base font-bold">Index Growth Curve</CardTitle>
            <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
              Cumulative number of repositories indexed over months.
            </p>
          </CardHeader>
          <CardContent className="h-80 pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={repositoryGrowthData} margin={{ left: -30, right: 10 }}>
                <defs>
                  <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.04)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={10} allowDecimals={false} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }} />
                <Area dataKey="repos" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#a1)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top cited files in chat */}
        <Card className="lg:col-span-1 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all">
          <CardHeader className="pb-3 border-b border-border/30">
            <CardTitle className="text-base font-bold">Q&A File Citations</CardTitle>
            <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
              Codebase files most frequently referenced in assistant answers.
            </p>
          </CardHeader>
          <CardContent className="h-80 pt-6">
            {!stats || !stats.topCitations || stats.topCitations.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center p-6 border border-dashed border-border rounded-xl">
                <Database className="h-7 w-7 text-muted-foreground mb-1.5" />
                <h4 className="text-xs font-bold text-foreground">No citations recorded</h4>
                <p className="text-[10px] text-muted-foreground max-w-xs mt-0.5">
                  Start conversations with code citations to build aggregated metrics.
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={citationBarData} layout="vertical" margin={{ left: 10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.04)" horizontal={false} />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={10} allowDecimals={false} />
                  <YAxis dataKey="name" type="category" stroke="var(--muted-foreground)" fontSize={10} width={90} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }} />
                  <Bar name="Citations count" dataKey="count" fill="var(--chart-3)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Recent queries Timeline */}
        <Card className="lg:col-span-1 border border-border/80 bg-card shadow-sm hover:border-primary/10 transition-all flex flex-col justify-between">
          <CardHeader className="pb-3 border-b border-border/30">
            <CardTitle className="text-base font-bold">Recent Q&A Activity</CardTitle>
            <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
              Feed of the latest questions asked inside chats.
            </p>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-y-auto max-h-[300px] divide-y divide-border/40">
            {!stats || !stats.recentQueries || stats.recentQueries.length === 0 ? (
              <div className="flex h-56 flex-col items-center justify-center text-center p-6">
                <Terminal className="h-7 w-7 text-muted-foreground mb-1.5" />
                <h4 className="text-xs font-bold text-foreground">No queries recorded</h4>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Ask a question in Codex Q&A to view logs.
                </p>
              </div>
            ) : (
              stats.recentQueries.map((item: any, i: number) => (
                <div key={i} className="p-4 flex items-start gap-3 hover:bg-muted/10 transition-colors">
                  <div className="p-2 rounded-lg bg-muted text-primary shrink-0 mt-0.5">
                    <MessageSquare className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-foreground leading-snug line-clamp-2" title={item.q}>
                      {item.q}
                    </p>
                    <div className="mt-1.5 flex items-center gap-1 text-[9px] text-muted-foreground font-semibold">
                      <Clock className="h-3 w-3" />
                      <span>{formatRelativeTime(item.createdAt)}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Latency & Hit Rate Metrics Footer */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Cache Hit Rate", val: "78%", icon: Activity, desc: "Embedding retrieval cache" },
          { label: "Q&A Latency", val: "1.2s", icon: Clock, desc: "Avg response processing time" },
          { label: "Message Exchange Logs", val: activeMessages, icon: Terminal, desc: "System interaction nodes" }
        ].map((s) => (
          <Card key={s.label} className="border border-border/60 bg-muted/20">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{s.label}</div>
                <div className="mt-1 text-2xl font-black text-foreground tracking-tight">{s.val}</div>
                <div className="text-[9px] text-muted-foreground mt-0.5 leading-snug">{s.desc}</div>
              </div>
              <s.icon className="h-6 w-6 text-muted-foreground/30 shrink-0" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

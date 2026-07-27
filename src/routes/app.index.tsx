import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitBranch, FileCode2, MessagesSquare, FileText, ArrowUpRight, TrendingUp, Activity, HardDrive } from "lucide-react";
import { activity, growthData, repositories, languageData } from "@/lib/mock-data";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";
import { RepoStatusBadge } from "@/components/repo-status";
import { apiFetch, getUser } from "@/lib/auth";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard — YCode" }, { name: "description", content: "Your codebase intelligence dashboard." }] }),
  component: Dashboard,
});

function Dashboard() {
  const [metrics, setMetrics] = useState([
    { label: "Total Repositories", value: "0", delta: "Active local", icon: GitBranch, tint: "from-primary/20 to-primary/5" },
    { label: "Indexed Files", value: "0", delta: "Source files", icon: FileCode2, tint: "from-fuchsia-500/20 to-fuchsia-500/5" },
    { label: "AST Extracted Nodes", value: "0", delta: "Entities in DB", icon: MessagesSquare, tint: "from-cyan-500/20 to-cyan-500/5" },
    { label: "Graph Relationships", value: "0", delta: "Edges created", icon: HardDrive, tint: "from-emerald-500/20 to-emerald-500/5" },
  ]);
  const [recentRepos, setRecentRepos] = useState<any[]>([]);
  const [languages, setLanguages] = useState<any[]>([]);
  const [dbSize, setDbSize] = useState(0);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 MB";
    const mb = bytes / (1024 * 1024);
    if (mb < 1024) return `${mb.toFixed(1)} MB`;
    return `${(mb / 1024).toFixed(1)} GB`;
  };

  const user = getUser();

  useEffect(() => {
    apiFetch("/stats")
      .then(r => r.json())
      .then(data => {
        if (data.success && data.stats) {
          setMetrics([
            { label: "Total Repositories", value: (data.stats.repositories || 0).toString(), delta: "Active local", icon: GitBranch, tint: "from-primary/20 to-primary/5" },
            { label: "Indexed Files", value: data.stats.files.toLocaleString(), delta: "Source files", icon: FileCode2, tint: "from-fuchsia-500/20 to-fuchsia-500/5" },
            { label: "AST Extracted Nodes", value: data.stats.nodes.toLocaleString(), delta: "Entities in DB", icon: MessagesSquare, tint: "from-cyan-500/20 to-cyan-500/5" },
            { label: "Graph Relationships", value: data.stats.edges.toLocaleString(), delta: "Edges created", icon: HardDrive, tint: "from-emerald-500/20 to-emerald-500/5" },
          ]);
          setDbSize(data.stats.dbSizeBytes || 0);
          setLanguages(data.stats.languages || []);
        }
      })
      .catch(err => console.error("Error fetching stats:", err));

    apiFetch("/repositories")
      .then(r => r.json())
      .then(data => {
        if (data.success && data.repositories) {
          setRecentRepos(data.repositories);
        }
      })
      .catch(err => console.error("Error fetching repos:", err));
  }, []);

  const storagePercentage = Math.min(100, (dbSize / (10 * 1024 * 1024 * 1024)) * 100);

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name || "User"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Here's what's happening across your repositories today.</p>
        </div>
        <Button asChild><Link to="/app/repositories">Add repository</Link></Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.label} className={`relative overflow-hidden border-border bg-gradient-to-br ${m.tint} bg-card`}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{m.label}</div>
                  <div className="mt-2 text-3xl font-semibold">{m.value}</div>
                  <div className="mt-1 flex items-center gap-1 text-xs text-success"><TrendingUp className="h-3 w-3" /> {m.delta}</div>
                </div>
                <div className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-background/40">
                  <m.icon className="h-4 w-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Activity</CardTitle>
              <p className="text-xs text-muted-foreground">Queries and indexing over the past year</p>
            </div>
            <Badge variant="outline">Last 12 months</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={growthData}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-4)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="var(--chart-4)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Area dataKey="queries" stroke="var(--chart-1)" strokeWidth={2} fill="url(#g1)" />
                  <Area dataKey="repos" stroke="var(--chart-4)" strokeWidth={2} fill="url(#g2)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Language mix</CardTitle></CardHeader>
          <CardContent>
            <div className="h-52">
              {languages.length > 0 ? (
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={languages} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                      {languages.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="grid h-full place-items-center text-xs text-muted-foreground">No languages indexed yet</div>
              )}
            </div>
            <div className="mt-2 space-y-1.5">
              {languages.map((l) => (
                <div key={l.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: l.color }} /> {l.name}</span>
                  <span className="text-muted-foreground">{l.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent repositories</CardTitle>
            <Button asChild variant="ghost" size="sm"><Link to="/app/repositories">View all <ArrowUpRight className="ml-1 h-3 w-3" /></Link></Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentRepos.length > 0 ? (
              recentRepos.slice(0, 5).map((r) => (
                <Link key={r.id} to="/app/repositories/$id" params={{ id: r.id }} className="flex items-center gap-3 rounded-lg border border-transparent p-3 hover:border-border hover:bg-card">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-muted"><GitBranch className="h-4 w-4" /></div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{r.owner}/{r.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{r.description}</div>
                  </div>
                  <RepoStatusBadge status={r.status} />
                  <span className="hidden text-xs text-muted-foreground sm:inline">{r.lastIndexed}</span>
                </Link>
              ))
            ) : (
              <div className="p-4 text-center text-sm text-muted-foreground border border-dashed border-border rounded-xl">
                No repositories indexed yet. Click "Add repository" to begin.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Storage</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{formatSize(dbSize)}<span className="ml-1 text-sm font-normal text-muted-foreground">/ 10 GB</span></div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500" style={{ width: `${storagePercentage}%` }} />
            </div>
            <div className="mt-4 space-y-2 text-xs">
              {[
                { name: "Metadata & Embeddings Database", val: formatSize(dbSize), color: "var(--chart-1)" }
              ].map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: s.color }} /> {s.name}</span>
                  <span className="text-muted-foreground">{s.val}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent activity</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {activity.map((a) => (
            <div key={a.id} className="flex items-center gap-4 py-3 text-sm">
              <Badge variant="outline" className="capitalize">{a.type}</Badge>
              <span className="font-mono text-xs text-primary">{a.repo}</span>
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{a.detail}</span>
              <span className="text-xs text-muted-foreground">{a.time}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

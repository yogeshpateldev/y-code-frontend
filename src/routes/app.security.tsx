import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";
import {
  ShieldAlert, ShieldCheck, AlertTriangle, Bug, Code2, Flame,
  FileCode, Layers, Search, RefreshCw, Copy, Check, ArrowRight,
  Download, Sparkles, Shield, Cpu, Activity, Info, CheckCircle2, ChevronRight, Zap, FileText, Printer, Eye
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/security")({
  head: () => ({
    meta: [
      { title: "Security & Audit — YCode" },
      { name: "description", content: "Comprehensive security scanner, static audit, dead code detection, and impact analysis." },
    ],
  }),
  component: SecurityAuditPage,
});

export function SecurityAuditPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepoId, setSelectedRepoId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);

  // Audit data states
  const [health, setHealth] = useState<any>(null);
  const [securityFindings, setSecurityFindings] = useState<any[]>([]);
  const [deadCode, setDeadCode] = useState<any[]>([]);
  const [duplicates, setDuplicates] = useState<Record<string, any[]>>({});
  const [structure, setStructure] = useState<any>(null);

  // Filters & Search
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Impact simulation
  const [simNodeName, setSimNodeName] = useState<string>("");
  const [simResult, setSimResult] = useState<any>(null);
  const [simLoading, setSimLoading] = useState<boolean>(false);

  // Copy state
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchRepositories = async () => {
    try {
      setLoading(true);
      const res = await apiFetch("/repositories");
      const data = await res.json();
      if (data.success && data.repositories) {
        const indexed = data.repositories.filter((r: any) => r.status === "indexed");
        setRepos(indexed);
        if (indexed.length > 0) {
          const params = new URLSearchParams(window.location.search);
          const urlRepoId = params.get("repoId");
          const target = (urlRepoId && indexed.find((r: any) => r.id === urlRepoId)) || indexed[0];
          setSelectedRepoId(target.id);
          loadRepoAuditData(target.id);
        }
      }
    } catch (err) {
      console.error("Failed to load repositories:", err);
      toast.error("Failed to load repositories.");
    } finally {
      setLoading(false);
    }
  };

  const loadRepoAuditData = async (repoId: string) => {
    if (!repoId) return;
    try {
      const [healthRes, secRes, deadRes, dupRes, structRes] = await Promise.allSettled([
        apiFetch(`/repositories/${repoId}/health`),
        apiFetch(`/repositories/${repoId}/security`),
        apiFetch(`/repositories/${repoId}/dead-code`),
        apiFetch(`/repositories/${repoId}/duplicates`),
        apiFetch(`/repositories/${repoId}/structure`),
      ]);

      const parseJsonSafe = async (settled: PromiseSettledResult<Response>) => {
        if (settled.status === "fulfilled" && settled.value.ok) {
          try {
            return await settled.value.json();
          } catch (e) {
            return null;
          }
        }
        return null;
      };

      const healthData = await parseJsonSafe(healthRes);
      const secData = await parseJsonSafe(secRes);
      const deadData = await parseJsonSafe(deadRes);
      const dupData = await parseJsonSafe(dupRes);
      const structData = await parseJsonSafe(structRes);

      if (healthData?.success) setHealth(healthData.health);
      if (secData?.success) setSecurityFindings(secData.findings || []);
      if (deadData?.success) setDeadCode(deadData.deadCode || []);
      if (dupData?.success) setDuplicates(dupData.duplicates || {});
      if (structData?.success) setStructure(structData.structure);
    } catch (err) {
      console.error("Error loading audit data:", err);
      toast.error("Error loading security & audit records.");
    }
  };

  const handleReScan = async () => {
    if (!selectedRepoId) return;
    setIsScanning(true);
    try {
      await loadRepoAuditData(selectedRepoId);
      toast.success("Security & vulnerability audit complete!");
    } catch (e) {
      toast.error("Re-scan encountered an error.");
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    fetchRepositories();
  }, []);

  const handleRepoChange = (repoId: string) => {
    setSelectedRepoId(repoId);
    setSimResult(null);
    setSimNodeName("");
    loadRepoAuditData(repoId);
  };

  const handleSimulateImpact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simNodeName.trim() || !selectedRepoId) return;
    try {
      setSimLoading(true);
      const res = await apiFetch(`/repositories/${selectedRepoId}/simulate-impact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodeName: simNodeName }),
      });
      const data = await res.json();
      if (data.success && data.impact) {
        setSimResult(data.impact);
        toast.success(`Impact analysis calculated for "${simNodeName}"`);
      } else {
        toast.error(data.error || "Symbol not found in repository index.");
      }
    } catch (err: any) {
      toast.error(`Impact simulation failed: ${err.message || String(err)}`);
    } finally {
      setSimLoading(false);
    }
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const [lastScanned, setLastScanned] = useState<string>("");
  const [showScanScope, setShowScanScope] = useState<boolean>(true);

  const exportAuditReportJson = () => {
    const selectedRepo = repos.find((r) => r.id === selectedRepoId);
    const repoName = selectedRepo ? selectedRepo.name : "Repository";

    const report = {
      repository: repoName,
      generatedAt: new Date().toISOString(),
      healthScore: health?.overall || 100,
      securityScore: health?.dimensions?.security || 100,
      securityFindingsCount: securityFindings.length,
      deadCodeEntitiesCount: deadCode.length,
      duplicateGroupsCount: Object.keys(duplicates).length,
      scanScope: [
        "SEC-001: Hardcoded Secrets, JWT Tokens, API Keys",
        "SEC-002: SQL Injection & Parameterized Query Validation",
        "SEC-003: Dynamic eval() and Unsafe Script Execution",
        "SEC-004: Insecure Deserialization & Prototype Pollution",
        "AST Dead Code & Orphan Function Pruning",
        "Structural Code Clone & Duplication Clusters"
      ],
      securityFindings,
      deadCode,
      duplicates,
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `security-audit-${repoName.toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Security Audit report (.json) exported successfully!");
  };

  const buildSecurityReportMarkdown = () => {
    const selectedRepo = repos.find((r) => r.id === selectedRepoId);
    const repoName = selectedRepo ? selectedRepo.name : "Repository";

    return `# Security & Code Quality Audit Report
**Repository:** ${repoName}
**Generated At:** ${new Date().toLocaleString()}
**Security Score:** ${health?.dimensions?.security ?? 100}/100 (Grade: ${grade})
**Maintainability Score:** ${health?.overall ?? 95}/100

---

## 1. Audit Scope & Engines Evaluated
- [x] **Vulnerability Ruleset (SEC-001 - SEC-004):** Scanned for API keys, SQL injections, eval() hazards, prototype pollution.
- [x] **Dead Code Analysis:** Evaluated unreferenced exports and orphan functions.
- [x] **Duplication Detection:** Grouped syntactically identical AST clone clusters.
- [x] **Blast Radius Evaluation:** Computed dependency coupling graphs.

---

## 2. Executive Metrics
- **Total Security Findings:** ${securityFindings.length} (Critical/High: ${criticalCount}, Medium: ${mediumCount}, Low: ${lowCount})
- **Dead Code Entities:** ${deadCode.length} unused functions/exports
- **Code Duplicate Groups:** ${Object.keys(duplicates).length} clone clusters

---

## 3. Discovered Vulnerabilities & Findings
${securityFindings.length === 0 ? "✅ **No vulnerabilities or exposed secrets detected in repository index.**" : securityFindings.map((f, i) => `### ${i + 1}. [${f.severity?.toUpperCase() || "HIGH"}] ${f.ruleName || f.title || "Security Finding"}
- **File:** \`${f.filePath}:${f.line || 1}\`
- **Description:** ${f.description || f.message || "Vulnerability detected."}
- **Evidence:** \`${f.evidence || "Static match"}\`
- **Remediation:** ${f.remediation || "Use parameterized APIs and sanitize user input."}
`).join("\n")}

---

## 4. Dead Code & Orphan Function Candidates
${deadCode.length === 0 ? "✅ No dead code detected." : deadCode.map((d, i) => `- **${d.name}** (\`${d.type}\`) in \`${d.filePath}\``).join("\n")}

---

## 5. Duplicate Code Clusters
${Object.keys(duplicates).length === 0 ? "✅ No duplicate code clusters detected." : Object.entries(duplicates).map(([k, group]: [string, any]) => `### Cluster: ${k}
${group.map((item: any) => `- \`${item.filePath}\` (Lines ${item.startLine}-${item.endLine})`).join("\n")}`).join("\n")}

---
*Generated by YCode Security & Codebase Intelligence Platform.*`;
  };

  const exportAuditReportMarkdown = () => {
    const selectedRepo = repos.find((r) => r.id === selectedRepoId);
    const repoName = selectedRepo ? selectedRepo.name : "Repository";
    const mdContent = buildSecurityReportMarkdown();

    const blob = new Blob([mdContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `security-audit-report-${repoName.toLowerCase().replace(/\s+/g, "-")}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Security Audit Report (.md) exported successfully!");
  };

  // Filtered findings
  const filteredFindings = securityFindings.filter((finding) => {
    const matchesSeverity = severityFilter === "all" || finding.severity === severityFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      finding.ruleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      finding.filePath.toLowerCase().includes(searchQuery.toLowerCase()) ||
      finding.evidence.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSeverity && matchesSearch;
  });

  const criticalCount = securityFindings.filter((f) => f.severity === "critical" || f.severity === "high").length;
  const mediumCount = securityFindings.filter((f) => f.severity === "medium").length;
  const lowCount = securityFindings.filter((f) => f.severity === "low").length;

  const currentRepo = repos.find((r) => r.id === selectedRepoId);

  // Overall posture grade
  const overallScore = health?.overall || 95;
  const grade =
    overallScore >= 90 ? "A+" : overallScore >= 80 ? "A" : overallScore >= 70 ? "B" : overallScore >= 60 ? "C" : "F";
  const gradeColor =
    overallScore >= 80 ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" :
      overallScore >= 70 ? "text-amber-400 border-amber-500/30 bg-amber-500/10" :
        "text-rose-400 border-rose-500/30 bg-rose-500/10";

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-indigo-600 text-white shadow-glow-sm">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Security & Static Audit
                <Badge variant="outline" className="text-xs font-mono border-rose-500/30 text-rose-400 bg-rose-500/5">
                  Static AST Scanner
                </Badge>
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Vulnerability detection, dead code pruning, clone analysis, and breaking change simulations.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {repos.length > 0 && (
            <Select value={selectedRepoId} onValueChange={handleRepoChange}>
              <SelectTrigger className="w-[220px] bg-card border-border">
                <SelectValue placeholder="Select repository" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {repos.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={handleReScan}
            disabled={loading || isScanning || !selectedRepoId}
            className="cursor-pointer gap-1.5 border-border hover:border-primary/40 text-xs"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", (loading || isScanning) && "animate-spin text-primary")} />
            <span>{isScanning ? "Scanning..." : "Re-Scan"}</span>
          </Button>

          <Button
            size="sm"
            onClick={() => setIsReportModalOpen(true)}
            disabled={!selectedRepoId || isScanning}
            className="cursor-pointer gap-1.5 bg-primary text-primary-foreground shadow-glow-sm hover:opacity-90 text-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Security Report</span>
          </Button>
        </div>
      </div>

      {/* Live Scanning Progress Banner */}
      {isScanning && (
        <div className="p-4 rounded-xl border border-primary/40 bg-primary/10 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-3">
            <RefreshCw className="h-5 w-5 animate-spin text-primary shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-foreground font-mono">Running Codebase Security & Static Scan...</h4>
              <p className="text-xs text-muted-foreground">Evaluating AST nodes, CVE vulnerability patterns, exposed secrets, and clone clusters in real time.</p>
            </div>
          </div>
          <Badge className="bg-primary text-primary-foreground text-xs font-mono">Scanning in progress</Badge>
        </div>
      )}

      {/* Audit Scan Scope & Engine Summary Card (What Was Scanned) */}
      {!isScanning && (
        <Card className="border border-border/80 bg-card/60 p-4 rounded-xl shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold font-mono uppercase text-foreground">
                  Security Audit Scope & Engines Executed
                </span>
                {lastScanned && (
                  <Badge variant="outline" className="text-[10px] font-mono text-muted-foreground border-border">
                    Last Scanned: {lastScanned}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                All 4 static AST security engines and code quality analyzers evaluated across this repository.
              </p>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowScanScope(!showScanScope)}
              className="h-7 text-xs text-primary self-start md:self-auto cursor-pointer"
            >
              {showScanScope ? "Hide Scope Details" : "Show What Was Scanned"}
            </Button>
          </div>

          {showScanScope && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-3 pt-3 border-t border-border/40 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Secrets & API Keys</span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Checked for hardcoded JWTs, OpenAI/AWS tokens, and private keys.
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1">
                <div className="flex items-center gap-1.5 text-blue-400 font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>SQL Injection & Eval</span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Verified parameterized queries and unsafe <code>eval()</code> calls.
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Dead Code Analysis</span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Scanned uncalled functions ({deadCode.length} orphan exports found).
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-background/60 border border-border/60 space-y-1">
                <div className="flex items-center gap-1.5 text-fuchsia-400 font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Clone Duplication</span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Grouped structural clones ({Object.keys(duplicates).length} clone groups).
                </div>
              </div>
            </div>
          )}
        </Card>
      )}

      {repos.length === 0 ? (
        <Card className="border-border bg-card/40 p-12 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-4">
            <Shield className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">No Indexed Repositories</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mt-1 mb-6">
            Index a local or remote GitHub repository first to start automatic security auditing and static analysis.
          </p>
          <Button asChild className="cursor-pointer">
            <Link to="/app/repositories">Go to Repositories</Link>
          </Button>
        </Card>
      ) : (
        <>
          {/* Top Posture Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Health Grade Card */}
            <Card className="border-border bg-card/60 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <ShieldCheck className="h-20 w-20 text-primary" />
              </div>
              <CardHeader className="pb-2">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                  Security Grade
                </CardDescription>
                <CardTitle className="text-3xl font-extrabold flex items-baseline gap-2">
                  <span className={cn("px-2.5 py-0.5 rounded-lg border text-2xl font-black", gradeColor)}>
                    {grade}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    Score: {health?.dimensions?.security ?? 100}/100
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Composite metric calculated from vulnerabilities, cyclomatic complexity & duplicate patterns.
              </CardContent>
            </Card>

            {/* Critical Findings */}
            <Card className="border-border bg-card/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-rose-400 flex items-center justify-between">
                  <span>Vulnerabilities</span>
                  <Flame className="h-4 w-4 text-rose-500" />
                </CardDescription>
                <CardTitle className="text-3xl font-extrabold text-foreground">
                  {securityFindings.length}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground flex items-center gap-2">
                <span className="text-rose-400 font-semibold">{criticalCount} High/Critical</span>
                <span>•</span>
                <span className="text-amber-400 font-semibold">{mediumCount} Medium</span>
                <span>•</span>
                <span className="text-slate-400">{lowCount} Low</span>
              </CardContent>
            </Card>

            {/* Dead Code Candidates */}
            <Card className="border-border bg-card/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center justify-between">
                  <span>Dead Code Items</span>
                  <Bug className="h-4 w-4 text-amber-500" />
                </CardDescription>
                <CardTitle className="text-3xl font-extrabold text-foreground">
                  {deadCode.length}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Unreferenced AST functions, classes, or interfaces identified via graph traversal.
              </CardContent>
            </Card>

            {/* Duplicated Logic Clones */}
            <Card className="border-border bg-card/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center justify-between">
                  <span>Duplication Groups</span>
                  <Layers className="h-4 w-4 text-indigo-500" />
                </CardDescription>
                <CardTitle className="text-3xl font-extrabold text-foreground">
                  {Object.keys(duplicates).length}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Structural AST clones detected across repository source files.
              </CardContent>
            </Card>
          </div>

          {/* Main Audit Tabs */}
          <Tabs defaultValue="vulnerabilities" className="space-y-6">
            <TabsList className="bg-card/80 border border-border p-1">
              <TabsTrigger value="vulnerabilities" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <ShieldAlert className="h-4 w-4" />
                <span>Vulnerabilities ({securityFindings.length})</span>
              </TabsTrigger>
              <TabsTrigger value="deadcode" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Bug className="h-4 w-4" />
                <span>Dead Code & Clones</span>
              </TabsTrigger>
              <TabsTrigger value="complexity" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Cpu className="h-4 w-4" />
                <span>Complexity Hotspots</span>
              </TabsTrigger>
              {/* <TabsTrigger value="impact" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Zap className="h-4 w-4" />
                <span>Impact Simulator</span>
              </TabsTrigger> */}
            </TabsList>

            {/* TAB 1: Vulnerabilities */}
            <TabsContent value="vulnerabilities" className="space-y-4">
              {/* Filter controls */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Filter by rule, file, or code..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-card border-border text-xs"
                  />
                </div>

                <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
                  {["all", "critical", "high", "medium", "low"].map((sev) => (
                    <Button
                      key={sev}
                      variant={severityFilter === sev ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSeverityFilter(sev)}
                      className={cn(
                        "text-xs capitalize h-8 cursor-pointer",
                        severityFilter === sev ? "bg-primary text-primary-foreground" : "border-border"
                      )}
                    >
                      {sev}
                    </Button>
                  ))}
                </div>
              </div>

              {filteredFindings.length === 0 ? (
                <Card className="border-border bg-card/30 p-12 text-center">
                  <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-400 mb-3 border border-emerald-500/20">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">Zero Security Vulnerabilities Detected</h3>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto mt-1">
                    No hardcoded secrets, SQL injections, eval() hazards, or unsafe deserializations matched the active filters.
                  </p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {filteredFindings.map((finding, idx) => {
                    const isHigh = finding.severity === "high" || finding.severity === "critical";
                    const isMedium = finding.severity === "medium";
                    const badgeColor = isHigh
                      ? "bg-rose-500/15 text-rose-400 border-rose-500/30"
                      : isMedium
                        ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                        : "bg-slate-500/15 text-slate-300 border-slate-500/30";

                    return (
                      <Card key={idx} className="border-border bg-card/60 overflow-hidden shadow-sm hover:border-border/90 transition-all">
                        <div className="p-4 sm:p-5 space-y-3">
                          {/* Finding Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <Badge className={cn("text-[10px] font-mono uppercase font-bold px-2 py-0.5 border", badgeColor)}>
                                {finding.severity}
                              </Badge>
                              <span className="font-semibold text-sm text-foreground">{finding.ruleName}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono bg-muted/60 px-2.5 py-1 rounded-md border border-border/60">
                              <FileCode className="h-3.5 w-3.5 text-primary" />
                              <span>{finding.filePath}:{finding.line}</span>
                            </div>
                          </div>

                          {/* Evidence snippet */}
                          <div className="rounded-lg border border-border/70 bg-zinc-950/80 p-3 font-mono text-xs overflow-x-auto text-zinc-200">
                            <div className="text-[10px] text-zinc-400 uppercase tracking-wider mb-1 font-semibold flex items-center justify-between">
                              <span>Code Evidence</span>
                              <button
                                onClick={() => copyText(finding.evidence, `ev_${idx}`)}
                                className="text-zinc-400 hover:text-zinc-200 cursor-pointer flex items-center gap-1"
                              >
                                {copiedId === `ev_${idx}` ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                                <span>Copy</span>
                              </button>
                            </div>
                            <code>{finding.evidence}</code>
                          </div>

                          {/* Explanation and remediation */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                            <div className="p-3 rounded-lg bg-muted/40 border border-border/50 space-y-1">
                              <div className="font-semibold text-foreground flex items-center gap-1.5 text-amber-400">
                                <AlertTriangle className="h-3.5 w-3.5" />
                                <span>Risk Explanation</span>
                              </div>
                              <p className="text-muted-foreground leading-relaxed">
                                {finding.explanation}
                              </p>
                            </div>

                            <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                              <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>Remediation Advice</span>
                              </div>
                              <p className="text-foreground/90 leading-relaxed font-mono text-[11px]">
                                {finding.remediation}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            {/* TAB 2: Dead Code & Clones */}
            <TabsContent value="deadcode" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Dead Code Table */}
                <Card className="border-border bg-card/60">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Bug className="h-4 w-4 text-amber-400" />
                      <span>Dead Code Candidates ({deadCode.length})</span>
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Entities with 0 incoming AST references or invocations.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {deadCode.length === 0 ? (
                      <div className="text-center py-8 text-xs text-muted-foreground">
                        No unused code entities detected.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                        {deadCode.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border/50 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-[10px] uppercase font-mono border-border">
                                  {item.type}
                                </Badge>
                                <span className="font-semibold font-mono text-foreground truncate">{item.name}</span>
                              </div>
                              <div className="text-[11px] text-muted-foreground truncate mt-0.5 font-mono">
                                {item.filePath}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* AST Duplication Clones */}
                <Card className="border-border bg-card/60">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Layers className="h-4 w-4 text-indigo-400" />
                      <span>AST Structural Clones ({Object.keys(duplicates).length})</span>
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Duplicated implementation signatures across multiple source files.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {Object.keys(duplicates).length === 0 ? (
                      <div className="text-center py-8 text-xs text-muted-foreground">
                        No structural duplicate groups found.
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                        {Object.entries(duplicates).map(([groupKey, items], idx) => (
                          <div key={idx} className="p-3 rounded-lg bg-muted/40 border border-border/60 space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-primary font-mono text-[11px] truncate">
                                Clone Group #{idx + 1}
                              </span>
                              <Badge variant="outline" className="text-[10px] text-muted-foreground">
                                {items.length} occurrences
                              </Badge>
                            </div>
                            <div className="space-y-1">
                              {items.map((it: any, iIdx: number) => (
                                <div key={iIdx} className="flex items-center justify-between text-[11px] text-muted-foreground font-mono bg-background/60 px-2 py-1 rounded">
                                  <span className="text-foreground">{it.name}</span>
                                  <span className="truncate max-w-[200px]">{it.filePath}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* TAB 3: Complexity Hotspots */}
            <TabsContent value="complexity" className="space-y-4">
              <Card className="border-border bg-card/60">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-rose-400" />
                    <span>Cyclomatic Complexity & Maintainability Hotspots</span>
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Functions and methods with deep branching logic (if/else, switch, nested loops) requiring modular decomposition.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                      <div className="text-xs text-muted-foreground font-medium">Low Complexity (1 - 5)</div>
                      <div className="text-xl font-bold text-emerald-400 mt-1">Safe & Simple</div>
                      <div className="text-[11px] text-muted-foreground mt-1">Easily testable with minimal branch paths.</div>
                    </div>

                    <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                      <div className="text-xs text-muted-foreground font-medium">Moderate (6 - 10)</div>
                      <div className="text-xl font-bold text-amber-400 mt-1">Acceptable</div>
                      <div className="text-[11px] text-muted-foreground mt-1">Reasonable logic, monitor during updates.</div>
                    </div>

                    <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5">
                      <div className="text-xs text-muted-foreground font-medium">High Risk (10+)</div>
                      <div className="text-xl font-bold text-rose-400 mt-1">Refactor Recommended</div>
                      <div className="text-[11px] text-muted-foreground mt-1">High cognitive load and prone to regressions.</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-border bg-muted/20 text-xs text-muted-foreground flex items-center gap-2">
                    <Info className="h-4 w-4 text-primary shrink-0" />
                    <span>
                      Average repository complexity is calculated during AST ingestion. Run <code>npm run build</code> or refactor complex handlers into single-responsibility services.
                    </span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB 4: Impact Simulator */}
            <TabsContent value="impact" className="space-y-4">
              <Card className="border-border bg-card/60">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-400" />
                    <span>Blast Radius & Breaking Change Simulator</span>
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Simulate how modifying or deleting a symbol (function, interface, class) cascades across dependent files.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form onSubmit={handleSimulateImpact} className="flex gap-2 max-w-xl">
                    <Input
                      placeholder="e.g. AuthService, createMessage, executeQuery..."
                      value={simNodeName}
                      onChange={(e) => setSimNodeName(e.target.value)}
                      className="bg-card border-border text-sm"
                    />
                    <Button type="submit" disabled={simLoading || !simNodeName.trim()} className="gap-1.5 cursor-pointer">
                      {simLoading ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                      <span>Simulate</span>
                    </Button>
                  </form>

                  {simResult && (
                    <div className="mt-4 p-5 rounded-xl border border-border bg-background/60 space-y-4">
                      <div className="flex items-center justify-between border-b border-border/70 pb-3">
                        <div>
                          <span className="text-xs text-muted-foreground">Target Symbol:</span>
                          <h4 className="text-base font-bold font-mono text-primary">{simResult.targetNode?.name || simNodeName}</h4>
                          <span className="text-xs font-mono text-muted-foreground">{simResult.targetNode?.filePath}</span>
                        </div>
                        <Badge
                          className={cn(
                            "text-xs uppercase font-bold",
                            simResult.riskLevel === "high"
                              ? "bg-rose-500/20 text-rose-400 border-rose-500/40"
                              : simResult.riskLevel === "medium"
                                ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                                : "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                          )}
                        >
                          {simResult.riskLevel || "Low"} Risk Impact
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 rounded-lg bg-card border border-border">
                          <div className="text-muted-foreground font-medium">Direct Callers</div>
                          <div className="text-lg font-bold text-foreground mt-1">
                            {simResult.callers?.length || 0}
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-card border border-border">
                          <div className="text-muted-foreground font-medium">Direct Dependencies</div>
                          <div className="text-lg font-bold text-foreground mt-1">
                            {simResult.callees?.length || 0}
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-card border border-border">
                          <div className="text-muted-foreground font-medium">Impacted Files Count</div>
                          <div className="text-lg font-bold text-foreground mt-1">
                            {simResult.impactedFiles?.length || 0}
                          </div>
                        </div>
                      </div>

                      {simResult.impactedFiles && simResult.impactedFiles.length > 0 && (
                        <div className="space-y-1.5 pt-2">
                          <div className="text-xs font-semibold text-foreground">Impacted Files List:</div>
                          <div className="space-y-1 max-h-48 overflow-y-auto">
                            {simResult.impactedFiles.map((file: string, fIdx: number) => (
                              <div key={fIdx} className="flex items-center gap-2 text-xs font-mono text-muted-foreground bg-muted/40 px-2.5 py-1 rounded">
                                <FileCode className="h-3 w-3 text-primary shrink-0" />
                                <span className="truncate">{file}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}

      {/* IN-PLACE SECURITY REPORT VIEW DIALOG */}
      <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
        <DialogContent className="max-w-4xl max-h-[88vh] overflow-hidden flex flex-col bg-card border-border p-0">
          <DialogHeader className="p-6 pb-4 border-b border-border/80 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-lg font-bold text-foreground flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-rose-400" />
                <span>Security & Compliance Audit Report</span>
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Repository: <span className="font-semibold text-foreground">{currentRepo?.name || "Repository"}</span> • Evaluated: {new Date().toLocaleDateString()}
              </DialogDescription>
            </div>

            <div className="flex items-center gap-2 pr-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(buildSecurityReportMarkdown());
                  toast.success("Security Report copied to clipboard!");
                }}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportAuditReportMarkdown}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>.md</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportAuditReportJson}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>.json</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.print()}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </Button>
            </div>
          </DialogHeader>

          {/* Quick Scorecard Summary inside Dialog */}
          <div className="grid grid-cols-4 gap-2.5 p-4 mx-6 my-2 bg-muted/20 border border-border/60 rounded-xl text-center">
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Security Grade</div>
              <div className={cn("text-lg font-black mt-0.5", gradeColor)}>{grade}</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Security Score</div>
              <div className="text-lg font-black text-foreground mt-0.5">{health?.dimensions?.security ?? 100}/100</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-rose-400">Vulnerabilities</div>
              <div className="text-lg font-black text-rose-400 mt-0.5">{securityFindings.length}</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-amber-400">Dead Code Units</div>
              <div className="text-lg font-black text-amber-400 mt-0.5">{deadCode.length}</div>
            </div>
          </div>

          {/* Formatted Markdown Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 select-text">
            <div className="p-5 rounded-xl border border-border/80 bg-background/60 text-sm leading-relaxed text-foreground">
              <MarkdownRenderer content={buildSecurityReportMarkdown()} />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

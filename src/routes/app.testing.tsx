import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";
import {
  TestTube2, CheckCircle2, AlertTriangle, FileCode2, Sparkles,
  RefreshCw, Search, ArrowRight, ShieldCheck, Layers, Terminal, Copy, Check, Info,
  Download, Loader2, Play, Code2, FileText, CheckCircle, Printer, Eye
} from "lucide-react";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/testing")({
  head: () => ({
    meta: [
      { title: "Testing & QA Studio — YCode" },
      { name: "description", content: "Test suites discovery, coverage estimation, untested critical modules, and in-place AI test generation." },
    ],
  }),
  component: TestingIntelligencePage,
});

export function TestingIntelligencePage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepoId, setSelectedRepoId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [testingData, setTestingData] = useState<any>(null);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // In-Place Test Generation States
  const [activeModule, setActiveModule] = useState<any | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedTestCode, setGeneratedTestCode] = useState<string>("");
  const [generatorSheetOpen, setGeneratorSheetOpen] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Custom Prompt Input
  const [customTestTarget, setCustomTestTarget] = useState<string>("");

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
          loadTestingData(target.id);
        }
      }
    } catch (err) {
      console.error("Failed to load repositories:", err);
      toast.error("Failed to load repositories.");
    } finally {
      setLoading(false);
    }
  };

  const loadTestingData = async (repoId: string) => {
    if (!repoId) return;
    try {
      setLoading(true);
      const res = await apiFetch(`/repositories/${repoId}/testing`);
      const data = await res.json();
      if (data.success && data.testing) {
        setTestingData(data.testing);
      }
    } catch (err) {
      console.error("Error loading testing intelligence:", err);
      toast.error("Failed to load testing data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepositories();
  }, []);

  const handleRepoChange = (repoId: string) => {
    setSelectedRepoId(repoId);
    loadTestingData(repoId);
  };

  // In-Place Test Suite Generation (Does NOT leave the page)
  const handleGenerateTestInPlace = async (module: any) => {
    setActiveModule(module);
    setGeneratorSheetOpen(true);
    setIsGenerating(true);
    setGeneratedTestCode("");

    const prompt = `Please generate a complete, production-grade unit test suite in TypeScript using Vitest / Jest for the ${module.type} "${module.name}" in file \`${module.filePath}\`.
Include:
1. Complete import declarations & mock setup.
2. Positive happy-path test assertions.
3. Edge cases and boundary input checks.
4. Error handling and mocked rejection scenarios.
Output clean, ready-to-run test code with explanations.`;

    try {
      const res = await apiFetch("/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: prompt, repoId: selectedRepoId })
      });
      const data = await res.json();
      if (data.success && data.answer) {
        setGeneratedTestCode(data.answer);
        toast.success(`Unit test suite for ${module.name} generated!`);
      } else {
        toast.error("AI reasoner encountered an error during test generation.");
      }
    } catch (e) {
      toast.error("Failed to generate test code.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateCustomTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTestTarget.trim()) return;

    const dummyModule = {
      name: customTestTarget.trim(),
      type: "module",
      filePath: customTestTarget.trim(),
      complexity: "User Specified"
    };

    handleGenerateTestInPlace(dummyModule);
  };

  const handleDownloadTestFile = () => {
    if (!generatedTestCode || !activeModule) return;
    const cleanFileName = `${activeModule.name.replace(/[^a-zA-Z0-9_-]/g, "_")}.test.ts`;
    const blob = new Blob([generatedTestCode], { type: "text/typescript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = cleanFileName;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Saved ${cleanFileName}`);
  };

  const handleCopyCode = () => {
    if (!generatedTestCode) return;
    navigator.clipboard.writeText(generatedTestCode);
    setCopiedCode(true);
    toast.success("Test code copied to clipboard!");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const copyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPromptId(id);
    toast.success("Test generation prompt copied to clipboard!");
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);

  const buildTestingReportMarkdown = () => {
    const selectedRepo = repos.find((r) => r.id === selectedRepoId);
    const repoName = selectedRepo ? selectedRepo.name : "Repository";

    return `# Testing & QA Intelligence Audit Report
**Repository:** ${repoName}
**Generated At:** ${new Date().toLocaleString()}
**Test Health Score:** ${healthScore}/100 (Grade: ${healthGrade})
**Estimated Coverage:** ${coverage}%

---

## 1. Executive Summary
- **Discovered Test Files:** ${testingData?.testFiles?.length ?? 0} suites
- **Untested Critical Modules:** ${testingData?.untestedCriticalModules?.length ?? 0} high-complexity files
- **Syntactic Code Units Evaluated:** ${testingData?.totalFiles ?? 0} total files

---

## 2. Discovered Test Suites
${testingData?.testFiles?.length === 0 ? "⚠️ No automated unit or integration tests discovered." : testingData?.testFiles?.map((t: any, i: number) => `### ${i + 1}. \`${t.name}\`
- **Location:** \`${t.filePath}\`
- **Inferred Framework:** ${t.framework || "Vitest / Jest"}
`).join("\n")}

---

## 3. Untested High-Risk Critical Components
${testingData?.untestedCriticalModules?.length === 0 ? "✅ All identified critical modules have test coverage." : testingData?.untestedCriticalModules?.map((u: any, i: number) => `### ${i + 1}. \`${u.name}\`
- **Path:** \`${u.filePath}\`
- **Complexity:** ${u.complexity || "High"}
- **Recommended Action:** Generate automated unit tests with mock assertions.
`).join("\n")}

---
*Generated by YCode Testing & Codebase Intelligence Platform.*`;
  };

  const exportTestingReportMarkdown = () => {
    const selectedRepo = repos.find((r) => r.id === selectedRepoId);
    const repoName = selectedRepo ? selectedRepo.name : "Repository";
    const mdContent = buildTestingReportMarkdown();

    const blob = new Blob([mdContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `testing-qa-report-${repoName.toLowerCase().replace(/\s+/g, "-")}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Testing & QA Report (.md) downloaded!");
  };

  const exportTestingReportJson = () => {
    const selectedRepo = repos.find((r) => r.id === selectedRepoId);
    const repoName = selectedRepo ? selectedRepo.name : "Repository";

    const report = {
      repository: repoName,
      generatedAt: new Date().toISOString(),
      healthScore,
      coverageEstimate: coverage,
      testFilesCount: testingData?.testFiles?.length ?? 0,
      untestedCriticalCount: testingData?.untestedCriticalModules?.length ?? 0,
      testFiles: testingData?.testFiles ?? [],
      untestedCriticalModules: testingData?.untestedCriticalModules ?? []
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `testing-qa-report-${repoName.toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Testing & QA Report (.json) downloaded!");
  };

  const filteredTestFiles = testingData?.testFiles?.filter((tf: any) =>
    !searchFilter.trim() ||
    tf.filePath.toLowerCase().includes(searchFilter.toLowerCase()) ||
    tf.name.toLowerCase().includes(searchFilter.toLowerCase())
  ) || [];

  const coverage = testingData?.coverageEstimate ?? 0;
  const healthScore = testingData?.testHealthScore ?? 0;
  const healthGrade = healthScore >= 80 ? "A" : healthScore >= 60 ? "B" : healthScore >= 40 ? "C" : "D";
  const healthColor =
    healthScore >= 80 ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" :
      healthScore >= 60 ? "text-blue-400 border-blue-500/30 bg-blue-500/10" :
        healthScore >= 40 ? "text-amber-400 border-amber-500/30 bg-amber-500/10" :
          "text-rose-400 border-rose-500/30 bg-rose-500/10";

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-glow-sm">
              <TestTube2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Testing & QA Intelligence Studio
                <Badge variant="outline" className="text-xs font-mono border-emerald-500/30 text-emerald-400 bg-emerald-500/5">
                  In-Place AI Test Generator
                </Badge>
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Automated test discovery, coverage estimation, and in-place unit test generation for untested critical components.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {repos.length > 0 && (
            <Select value={selectedRepoId} onValueChange={handleRepoChange}>
              <SelectTrigger className="w-[180px] bg-card border-border text-xs">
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
            onClick={() => loadTestingData(selectedRepoId)}
            disabled={loading}
            className="cursor-pointer gap-1.5 border-border hover:border-primary/40 text-xs"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin text-primary")} />
            <span>Re-Analyze</span>
          </Button>

          <Button
            size="sm"
            onClick={() => setIsReportModalOpen(true)}
            disabled={!selectedRepoId}
            className="cursor-pointer gap-1.5 bg-primary text-primary-foreground shadow-glow-sm hover:opacity-90 text-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Testing Report</span>
          </Button>
        </div>
      </div>

      {repos.length === 0 ? (
        <Card className="border-border bg-card/40 p-12 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-4">
            <TestTube2 className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">No Indexed Repositories</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mt-1 mb-6">
            Index a repository first to discover test suites, compute coverage ratios, and generate in-place unit tests.
          </p>
          <Button asChild className="cursor-pointer">
            <Link to="/app/repositories">Go to Repositories</Link>
          </Button>
        </Card>
      ) : loading ? (
        <div className="flex h-[50vh] flex-col items-center justify-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Scanning repository test files and assertion density...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-border bg-card/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase font-semibold">Test Health Score</CardDescription>
                <CardTitle className={cn("text-3xl font-black flex items-baseline gap-2", healthColor)}>
                  <span>Grade {healthGrade}</span>
                  <span className="text-xs font-mono font-normal text-muted-foreground">({healthScore}/100)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Synthesized from test suites ratio, assertion density, and complex entity coverage.
              </CardContent>
            </Card>

            <Card className="border-border bg-card/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase font-semibold">Coverage Estimate</CardDescription>
                <CardTitle className="text-3xl font-extrabold text-foreground">
                  ~{coverage}%
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Estimated coverage across {testingData?.totalFilesCount || 0} source codebase files.
              </CardContent>
            </Card>

            <Card className="border-border bg-card/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase font-semibold">Discovered Test Files</CardDescription>
                <CardTitle className="text-3xl font-extrabold text-primary">
                  {testingData?.totalTestFiles || 0}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Found {testingData?.totalTestCases || 0} test suite blocks and test assertions.
              </CardContent>
            </Card>

            <Card className="border-border bg-card/60">
              <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase font-semibold">Untested Complex Entities</CardDescription>
                <CardTitle className="text-3xl font-extrabold text-amber-400">
                  {testingData?.untestedCriticalModules?.length || 0}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                High-complexity business functions lacking dedicated unit test assertions.
              </CardContent>
            </Card>
          </div>

          {/* Quick Custom Test Generator Bar */}
          <Card className="border-border bg-gradient-to-r from-card via-card/80 to-muted/20 p-4">
            <form onSubmit={handleGenerateCustomTest} className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground shrink-0">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Instant In-Place Test Generator:</span>
              </div>
              <Input
                placeholder="Enter file path or function name (e.g. server/routes/repositories.ts or authenticate)"
                value={customTestTarget}
                onChange={(e) => setCustomTestTarget(e.target.value)}
                className="text-xs bg-background/80 border-border"
              />
              <Button type="submit" size="sm" className="gap-1.5 text-xs bg-primary text-primary-foreground shrink-0 shadow-glow-sm cursor-pointer">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Generate Test Suite</span>
              </Button>
            </form>
          </Card>

          {/* Main Tabs */}
          <Tabs defaultValue="untested" className="space-y-6">
            <TabsList className="bg-card/80 border border-border p-1">
              <TabsTrigger value="untested" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <AlertTriangle className="h-4 w-4" />
                <span>Untested Critical Modules ({testingData?.untestedCriticalModules?.length || 0})</span>
              </TabsTrigger>
              <TabsTrigger value="suites" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <FileCode2 className="h-4 w-4" />
                <span>Discovered Test Files ({testingData?.totalTestFiles || 0})</span>
              </TabsTrigger>
              {/* <TabsTrigger value="strategy" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Sparkles className="h-4 w-4" />
                <span>QA Recommendations</span>
              </TabsTrigger> */}
            </TabsList>

            {/* TAB 1: Untested Critical Modules */}
            <TabsContent value="untested" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground">Priority Untested Entities</h3>
                  <p className="text-xs text-muted-foreground">
                    Functions with cyclomatic complexity ≥ 3 not referenced in discovered test suites. Click **Generate Test Suite** to create unit tests right on this page.
                  </p>
                </div>
              </div>

              {(!testingData?.untestedCriticalModules || testingData.untestedCriticalModules.length === 0) ? (
                <Card className="border-border bg-card/30 p-12 text-center">
                  <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-400 mb-3 border border-emerald-500/20">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">Comprehensive Test Coverage Detected</h3>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto mt-1">
                    All high-complexity functions in this repository are referenced in unit test suites.
                  </p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {testingData.untestedCriticalModules.map((item: any) => (
                    <Card key={item.id} className="border-border bg-card/60 overflow-hidden hover:border-primary/40 transition-all shadow-sm">
                      <div className="p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-[10px] uppercase font-mono border-amber-500/30 text-amber-400 bg-amber-500/5">
                                {item.type}
                              </Badge>
                              <h4 className="font-bold text-sm font-mono text-foreground">{item.name}</h4>
                            </div>
                            <div className="text-xs text-muted-foreground font-mono mt-1 truncate max-w-sm">
                              {item.filePath}
                            </div>
                          </div>
                          <Badge className="bg-rose-500/15 text-rose-400 border border-rose-500/30 text-[10px] font-mono shrink-0">
                            Complexity: {item.complexity}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-border/60">
                          <Button
                            size="sm"
                            onClick={() => handleGenerateTestInPlace(item)}
                            className="w-full gap-1.5 text-xs bg-primary text-primary-foreground cursor-pointer shadow-glow-sm"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Generate Test Suite In-Place</span>
                          </Button>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyPrompt(item.suggestedTestPrompt, item.id)}
                            className="cursor-pointer border-border shrink-0"
                            title="Copy AI test prompt"
                          >
                            {copiedPromptId === item.id ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* TAB 2: Discovered Test Suites & Files */}
            <TabsContent value="suites" className="space-y-4">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Filter test files by name or path..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="pl-8 bg-card border-border text-xs"
                />
              </div>

              <div className="border border-border rounded-xl divide-y divide-border/40 bg-card/60 overflow-hidden font-mono text-xs">
                {filteredTestFiles.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground text-xs italic">
                    No matching test files discovered.
                  </div>
                ) : (
                  filteredTestFiles.map((tf: any, idx: number) => (
                    <div key={idx} className="p-4 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        <FileCode2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="font-semibold text-foreground truncate">{tf.name}</div>
                          <div className="text-muted-foreground text-[11px] truncate">{tf.filePath}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant="outline" className="text-[10px] border-emerald-500/30 text-emerald-400 bg-emerald-500/5">
                          {tf.testCasesCount || 0} assertions
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleGenerateTestInPlace({ name: tf.name, type: "test-suite", filePath: tf.filePath })}
                          className="h-7 text-xs text-primary hover:bg-primary/10 gap-1 cursor-pointer"
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>Expand Suite</span>
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </TabsContent>

            {/* TAB 3: Strategy & QA Recommendations */}
            <TabsContent value="strategy" className="space-y-4">
              <Card className="border-border bg-card/60 p-6 space-y-4">
                <div>
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span>Automated QA Recommendations</span>
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Actionable steps to reach 85%+ production test coverage for this codebase.
                  </p>
                </div>

                <div className="space-y-3">
                  {testingData?.recommendations?.map((rec: string, idx: number) => (
                    <div key={idx} className="p-3.5 rounded-xl border border-border/80 bg-card/80 flex items-start gap-3 text-xs leading-relaxed text-foreground/90">
                      <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </div>
                  )) || (
                      <div className="text-xs text-muted-foreground">
                        Prioritize writing unit tests for authentication middleware and database controllers.
                      </div>
                    )}
                </div>
              </Card>
            </TabsContent>
          </Tabs>

          {/* IN-PLACE AI TEST SUITE GENERATOR DRAWER / VIEWER */}
          <Sheet open={generatorSheetOpen} onOpenChange={setGeneratorSheetOpen}>
            <SheetContent side="right" className="w-[500px] sm:w-[650px] border-l border-border bg-card flex flex-col justify-between">
              <SheetHeader className="border-b border-border/40 pb-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] font-mono border-emerald-500/40 text-emerald-400 bg-emerald-500/10 uppercase">
                    In-Place QA Studio
                  </Badge>
                </div>
                <SheetTitle className="text-lg font-mono font-bold text-foreground mt-1">
                  {activeModule ? `Unit Tests for ${activeModule.name}` : "Generated Test Suite"}
                </SheetTitle>
                <SheetDescription className="text-xs font-mono text-muted-foreground truncate">
                  {activeModule?.filePath || "Synthesizing test assertions..."}
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 my-4 overflow-hidden flex flex-col">
                {isGenerating ? (
                  <div className="flex flex-col h-full items-center justify-center gap-3 p-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-sm text-foreground font-mono">Writing Vitest/Jest test suites & boundary cases...</p>
                    <p className="text-xs text-muted-foreground text-center max-w-xs">
                      Parsing AST arguments and mocking external service dependencies in real time.
                    </p>
                  </div>
                ) : generatedTestCode ? (
                  <div className="flex-1 overflow-y-auto border border-border/80 rounded-xl bg-background/80 p-4 text-xs leading-relaxed select-text">
                    <MarkdownRenderer content={generatedTestCode} />
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                    Click "Generate Test Suite" to synthesize test cases.
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-border/40 flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => activeModule && handleGenerateTestInPlace(activeModule)}
                  disabled={isGenerating}
                  className="gap-1.5 text-xs border-border cursor-pointer"
                >
                  <RefreshCw className={cn("h-3.5 w-3.5", isGenerating && "animate-spin")} />
                  <span>Regenerate</span>
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyCode}
                    disabled={!generatedTestCode || isGenerating}
                    className="gap-1.5 text-xs border-border cursor-pointer"
                  >
                    {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedCode ? "Copied" : "Copy Code"}</span>
                  </Button>

                  <Button
                    size="sm"
                    onClick={handleDownloadTestFile}
                    disabled={!generatedTestCode || isGenerating}
                    className="gap-1.5 text-xs bg-primary text-primary-foreground shadow-glow-sm cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download .test.ts</span>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}

      {/* IN-PLACE TESTING & QA REPORT VIEW DIALOG */}
      <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
        <DialogContent className="max-w-4xl max-h-[88vh] overflow-hidden flex flex-col bg-card border-border p-0">
          <DialogHeader className="p-6 pb-4 border-b border-border/80 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-lg font-bold text-foreground flex items-center gap-2">
                <TestTube2 className="h-5 w-5 text-emerald-400" />
                <span>Testing & QA Intelligence Audit Report</span>
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                Repository: <span className="font-semibold text-foreground">{repos.find(r => r.id === selectedRepoId)?.name || "Repository"}</span> • Evaluated: {new Date().toLocaleDateString()}
              </DialogDescription>
            </div>

            <div className="flex items-center gap-2 pr-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(buildTestingReportMarkdown());
                  toast.success("Testing Report copied to clipboard!");
                }}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportTestingReportMarkdown}
                className="h-8 text-xs cursor-pointer gap-1"
              >
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>.md</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={exportTestingReportJson}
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
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Test Health Grade</div>
              <div className={cn("text-lg font-black mt-0.5", healthColor)}>{healthGrade}</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Health Score</div>
              <div className="text-lg font-black text-foreground mt-0.5">{healthScore}/100</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-emerald-400">Estimated Coverage</div>
              <div className="text-lg font-black text-emerald-400 mt-0.5">{coverage}%</div>
            </div>
            <div className="p-2">
              <div className="text-[10px] uppercase font-bold text-amber-400">Untested High-Risk</div>
              <div className="text-lg font-black text-amber-400 mt-0.5">{testingData?.untestedCriticalModules?.length ?? 0}</div>
            </div>
          </div>

          {/* Formatted Markdown Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 select-text">
            <div className="p-5 rounded-xl border border-border/80 bg-background/60 text-sm leading-relaxed text-foreground">
              <MarkdownRenderer content={buildTestingReportMarkdown()} />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

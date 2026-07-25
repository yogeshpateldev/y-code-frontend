import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, FileText, Loader2, RefreshCw, AlertCircle, BookOpen, Printer, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/app/docs")({
  head: () => ({
    meta: [
      { title: "Documentation — Codex" },
      { name: "description", content: "AI-generated documentation." }
    ]
  }),
  component: DocsPage,
});

function DocsPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepoId, setSelectedRepoId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("readme");
  
  // Doc states
  const [readmeDoc, setReadmeDoc] = useState<string>("");
  const [readmeGenDoc, setReadmeGenDoc] = useState<string>("");
  const [apiDoc, setApiDoc] = useState<string>("");
  const [archDoc, setArchDoc] = useState<string>("");
  
  // Loading & generation states
  const [reposLoading, setReposLoading] = useState<boolean>(true);
  const [readmeLoading, setReadmeLoading] = useState<boolean>(false);
  const [isGeneratingReadme, setIsGeneratingReadme] = useState<boolean>(false);
  const [isGeneratingApi, setIsGeneratingApi] = useState<boolean>(false);
  const [isGeneratingArch, setIsGeneratingArch] = useState<boolean>(false);
  
  const [lastGeneratedReadme, setLastGeneratedReadme] = useState<Date | null>(null);
  const [lastGeneratedApi, setLastGeneratedApi] = useState<Date | null>(null);
  const [lastGeneratedArch, setLastGeneratedArch] = useState<Date | null>(null);

  const isGeneratingAny = isGeneratingReadme || isGeneratingApi || isGeneratingArch;

  // Fetch repositories on mount
  useEffect(() => {
    async function fetchRepos() {
      try {
        setReposLoading(true);
        const res = await apiFetch("/repositories");
        const data = await res.json();
        if (data.success && data.repositories) {
          // Filter to only show successfully indexed repositories
          const indexed = data.repositories.filter((r: any) => r.status === "indexed");
          setRepos(indexed);
          if (indexed.length > 0) {
            setSelectedRepoId(indexed[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to load repositories:", err);
        toast.error("Failed to retrieve repository lists.");
      } finally {
        setReposLoading(false);
      }
    }
    fetchRepos();
  }, []);

  // Fetch readme and load cached docs when repository selection changes
  useEffect(() => {
    if (!selectedRepoId) return;

    // Load cached AI doc content from localStorage if it exists
    const cachedReadmeGen = localStorage.getItem(`doc_readme_gen_${selectedRepoId}`);
    const cachedApi = localStorage.getItem(`doc_api_${selectedRepoId}`);
    const cachedArch = localStorage.getItem(`doc_arch_${selectedRepoId}`);
    
    const cachedTimeReadme = localStorage.getItem(`doc_readme_time_${selectedRepoId}`);
    const cachedTimeApi = localStorage.getItem(`doc_api_time_${selectedRepoId}`);
    const cachedTimeArch = localStorage.getItem(`doc_arch_time_${selectedRepoId}`);
    
    setReadmeGenDoc(cachedReadmeGen || "");
    setApiDoc(cachedApi || "");
    setArchDoc(cachedArch || "");
    
    setLastGeneratedReadme(cachedTimeReadme ? new Date(cachedTimeReadme) : null);
    setLastGeneratedApi(cachedTimeApi ? new Date(cachedTimeApi) : null);
    setLastGeneratedArch(cachedTimeArch ? new Date(cachedTimeArch) : null);

    async function loadReadme() {
      setReadmeLoading(true);
      setReadmeDoc("");
      try {
        const res = await apiFetch(`/repositories/${selectedRepoId}/files`);
        const data = await res.json();
        if (data.success && data.files) {
          // Look for readme.md
          const readme = data.files.find((f: any) => 
            f.name.toLowerCase() === "readme.md" || 
            f.filePath.toLowerCase().endsWith("readme.md")
          );
          
          if (readme) {
            const fileRes = await apiFetch(`/file?path=${encodeURIComponent(readme.filePath)}`);
            const fileData = await fileRes.json();
            if (fileData.success) {
              setReadmeDoc(fileData.content);
            } else {
              setReadmeDoc("# README\n\nFailed to load content for README file.");
            }
          } else {
            setReadmeDoc("# No README Found\n\nThis repository does not have a `README.md` file in its root folder.\n\nUse the tabs below or click **Generate Description** below to analyze this repository's codebase and create a detailed overview.");
          }
        }
      } catch (err) {
        console.error("Error fetching repository files:", err);
        setReadmeDoc("# Error Loading Documentation\n\nFailed to retrieve files for this repository.");
      } finally {
        setReadmeLoading(false);
      }
    }

    loadReadme();
  }, [selectedRepoId]);

  const getRepoName = () => {
    return repos.find(r => r.id === selectedRepoId)?.name || "codebase";
  };

  const downloadMarkdown = (content: string, filename: string) => {
    if (!content) return;
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Generate README Description
  const handleGenerateReadmeDoc = async () => {
    if (!selectedRepoId) return;
    setIsGeneratingReadme(true);
    const toastId = toast.loading("Analyzing codebase and generating project description...");
    
    try {
      const res = await apiFetch("/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "Analyze this repository codebase and generate a comprehensive, high-level project description. Explain the main purpose of the project, key features, technology stack, project structure, and how to get started. Format the output in clean Markdown.",
          repoId: selectedRepoId
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to generate project description.");
      }
      const text = data.answer;
      
      const now = new Date();
      setReadmeGenDoc(text);
      setLastGeneratedReadme(now);
      
      localStorage.setItem(`doc_readme_gen_${selectedRepoId}`, text);
      localStorage.setItem(`doc_readme_time_${selectedRepoId}`, now.toISOString());
      
      toast.success("Project description generated successfully!", { id: toastId });
    } catch (err: any) {
      console.error("Error generating readme description:", err);
      toast.error(err.message || "Failed to generate project description.", { id: toastId });
    } finally {
      setIsGeneratingReadme(false);
    }
  };

  // Generate API Reference
  const handleGenerateApiDoc = async () => {
    if (!selectedRepoId) return;
    setIsGeneratingApi(true);
    const toastId = toast.loading("Analyzing codebase and generating API reference...");
    
    try {
      const res = await apiFetch("/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "Provide a detailed API Reference listing all routes, controllers, HTTP methods, parameters, and endpoints found in the codebase. Group them logically (e.g., Authentication, Repositories). Format the output in clean Markdown.",
          repoId: selectedRepoId
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to generate API Reference.");
      }
      const text = data.answer;
      
      const now = new Date();
      setApiDoc(text);
      setLastGeneratedApi(now);
      
      localStorage.setItem(`doc_api_${selectedRepoId}`, text);
      localStorage.setItem(`doc_api_time_${selectedRepoId}`, now.toISOString());
      
      toast.success("API reference generated successfully!", { id: toastId });
    } catch (err: any) {
      console.error("Error generating API reference:", err);
      toast.error(err.message || "Failed to generate API reference.", { id: toastId });
    } finally {
      setIsGeneratingApi(false);
    }
  };

  // Generate Architecture Overview
  const handleGenerateArchDoc = async () => {
    if (!selectedRepoId) return;
    setIsGeneratingArch(true);
    const toastId = toast.loading("Analyzing codebase and generating Architecture Overview...");
    
    try {
      const res = await apiFetch("/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: "Analyze the directory layout and code structure, and write a high-level Architecture Overview. Describe key folders, database schema design, system layers (e.g., data, server, presentation), and the runtime request/data flow. Format the output in clean Markdown.",
          repoId: selectedRepoId
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to generate Architecture Overview.");
      }
      const text = data.answer;
      
      const now = new Date();
      setArchDoc(text);
      setLastGeneratedArch(now);
      
      localStorage.setItem(`doc_arch_${selectedRepoId}`, text);
      localStorage.setItem(`doc_arch_time_${selectedRepoId}`, now.toISOString());
      
      toast.success("Architecture overview generated successfully!", { id: toastId });
    } catch (err: any) {
      console.error("Error generating Architecture Overview:", err);
      toast.error(err.message || "Failed to generate Architecture Overview.", { id: toastId });
    } finally {
      setIsGeneratingArch(false);
    }
  };

  // Export current active tab content as a Markdown file
  const handleExportMarkdown = () => {
    let docContent = "";
    let filenameSuffix = activeTab;
    const repoName = getRepoName();
    
    if (activeTab === "readme") {
      if (readmeDoc && readmeGenDoc) {
        docContent = `${readmeDoc}\n\n---\n\n# AI-Generated Project Description\n\n${readmeGenDoc}`;
        filenameSuffix = "readme-full";
      } else {
        docContent = readmeDoc || readmeGenDoc;
      }
    } else if (activeTab === "api") {
      docContent = apiDoc;
    } else if (activeTab === "architecture") {
      docContent = archDoc;
    }

    if (!docContent) return;

    downloadMarkdown(docContent, `${repoName}-${filenameSuffix}.md`);
  };

  // Print documentation as PDF
  const handlePrint = () => {
    window.print();
  };

  // Simple custom Markdown-to-HTML parser
  function parseMarkdown(text: string) {
    if (!text) return [<p key="empty" className="text-muted-foreground italic">No content generated yet.</p>];
    
    const lines = text.split("\n");
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];
    let codeLang = "";
    const renderedElements: React.ReactNode[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Code blocks
      if (line.trim().startsWith("```")) {
        if (inCodeBlock) {
          inCodeBlock = false;
          renderedElements.push(
            <pre key={`code-${i}`} className="my-4 overflow-x-auto rounded-xl border border-border bg-muted/60 p-4 font-mono text-xs text-foreground leading-relaxed">
              {codeLang && <div className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50 pb-1">{codeLang}</div>}
              <code>{codeBlockContent.join("\n")}</code>
            </pre>
          );
          codeBlockContent = [];
          codeLang = "";
        } else {
          inCodeBlock = true;
          codeLang = line.replace("```", "").trim();
        }
        continue;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        continue;
      }

      // Headers
      if (line.startsWith("# ")) {
        renderedElements.push(<h1 key={i} className="mt-8 mb-4 text-3xl font-extrabold tracking-tight text-foreground border-b border-border/30 pb-2">{line.substring(2)}</h1>);
        continue;
      }
      if (line.startsWith("## ")) {
        renderedElements.push(<h2 key={i} className="mt-7 mb-3 text-2xl font-bold tracking-tight text-foreground">{line.substring(3)}</h2>);
        continue;
      }
      if (line.startsWith("### ")) {
        renderedElements.push(<h3 key={i} className="mt-5 mb-2 text-xl font-semibold tracking-tight text-foreground">{line.substring(4)}</h3>);
        continue;
      }

      // Bullet points
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        const content = line.trim().substring(2);
        renderedElements.push(
          <li key={i} className="ml-6 list-disc text-sm text-muted-foreground my-1.5 leading-relaxed">
            {parseInlineMarkdown(content)}
          </li>
        );
        continue;
      }

      // Empty space
      if (line.trim() === "") {
        renderedElements.push(<div key={i} className="h-3" />);
        continue;
      }

      // Horizontal lines
      if (line.trim() === "---") {
        renderedElements.push(<hr key={i} className="my-6 border-border" />);
        continue;
      }

      // Fallback normal text
      renderedElements.push(<p key={i} className="text-sm text-muted-foreground leading-relaxed my-2">{parseInlineMarkdown(line)}</p>);
    }

    // Flush any remaining unclosed code block (e.g. if the LLM output was truncated or formatted loosely)
    if (inCodeBlock && codeBlockContent.length > 0) {
      renderedElements.push(
        <pre key="code-unclosed-end" className="my-4 overflow-x-auto rounded-xl border border-border bg-muted/60 p-4 font-mono text-xs text-foreground leading-relaxed">
          {codeLang && <div className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/50 pb-1">{codeLang}</div>}
          <code>{codeBlockContent.join("\n")}</code>
        </pre>
      );
    }

    return renderedElements;
  }

  // Parses inline bold (**bold**) and inline code (`code`)
  function parseInlineMarkdown(text: string): React.ReactNode[] {
    const regex = /(\*\*.*?\*\*|`.*?`)/g;
    const splitParts = text.split(regex);

    return splitParts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return <code key={index} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-primary font-medium">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  }

  // Loading repositories view
  if (reposLoading) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading repositories...</p>
      </div>
    );
  }

  // Empty repositories view
  if (repos.length === 0) {
    return (
      <div className="mx-auto max-w-xl p-6 text-center space-y-4 mt-20">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-destructive/15 text-destructive mx-auto">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold">No Indexed Repositories Found</h2>
        <p className="text-sm text-muted-foreground">
          You need to successfully index at least one repository before generating documentation. Any repositories that are currently indexing or have failed will not appear here.
        </p>
        <Button asChild className="mt-4">
          <Link to="/app/repositories">Go to Repositories</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      {/* Header and repo selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
              Documentation
            </h1>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              AI-Powered
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Explore workspace APIs, readmes, and codebase architectures.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="w-64">
            <Select value={selectedRepoId} onValueChange={setSelectedRepoId}>
              <SelectTrigger className="w-full bg-background border-border">
                <SelectValue placeholder="Select repository" />
              </SelectTrigger>
              <SelectContent>
                {repos.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExportMarkdown} disabled={readmeLoading || isGeneratingAny}>
              <Download className="mr-1.5 h-3.5 w-3.5" /> Export Markdown
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint} disabled={readmeLoading || isGeneratingAny}>
              <Printer className="mr-1.5 h-3.5 w-3.5" /> Print/PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Docs Tabs */}
      <Card className="border-border/60 shadow-md">
        <CardContent className="p-0">
          <Tabs defaultValue="readme" value={activeTab} onValueChange={setActiveTab}>
            <div className="border-b border-border/80 px-6">
              <TabsList className="h-auto bg-transparent gap-4">
                {[
                  { id: "readme", label: "README.md" },
                  { id: "api", label: "API Reference" },
                  { id: "architecture", label: "Architecture Overview" }
                ].map((t) => (
                  <TabsTrigger
                    key={t.id}
                    value={t.id}
                    className="capitalize py-3 px-1 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none text-sm font-medium"
                  >
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Readme content */}
            <TabsContent value="readme" className="p-8 outline-none space-y-6">
              {readmeLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">Reading repository README.md...</p>
                </div>
              ) : (
                <>
                  {readmeDoc && (
                    <article className="prose prose-invert max-w-none">
                      {parseMarkdown(readmeDoc)}
                    </article>
                  )}

                  <hr className="my-8 border-border/80" />

                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-3">
                      <div className="space-y-0.5">
                        <h3 className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                          AI-Generated Project Description
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          A comprehensive overview of the repository's purpose, features, and usage.
                        </p>
                      </div>
                      
                      <div className="flex gap-2">
                        {readmeGenDoc && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => downloadMarkdown(readmeGenDoc, `${getRepoName()}-description.md`)}
                          >
                            <Download className="mr-1.5 h-3.5 w-3.5" /> Download Description
                          </Button>
                        )}
                        <Button
                          variant={readmeGenDoc ? "outline" : "default"}
                          size="sm"
                          onClick={handleGenerateReadmeDoc}
                          disabled={isGeneratingReadme}
                        >
                          {isGeneratingReadme ? (
                            <>
                              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> Generating...
                            </>
                          ) : (
                            <>
                              <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> 
                              {readmeGenDoc ? "Regenerate Description" : "Generate Description"}
                            </>
                          )}
                        </Button>
                      </div>
                    </div>

                    {isGeneratingReadme ? (
                      <div className="flex flex-col items-center justify-center py-12 gap-3 bg-muted/20 rounded-xl border border-dashed border-border">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                        <p className="text-sm text-muted-foreground">Analyzing codebase and generating description...</p>
                      </div>
                    ) : readmeGenDoc ? (
                      <article className="prose prose-invert max-w-none bg-muted/10 p-6 rounded-xl border border-border">
                        {parseMarkdown(readmeGenDoc)}
                      </article>
                    ) : (
                      <div className="text-center py-8 bg-muted/10 rounded-xl border border-dashed border-border space-y-3">
                        <p className="text-sm text-muted-foreground">
                          No project description generated yet. Click generate to build a full description of the codebase.
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </TabsContent>

            {/* API Docs content */}
            <TabsContent value="api" className="p-8 outline-none space-y-6">
              {isGeneratingApi ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm font-medium text-foreground">Analyzing routers/endpoints and generating API Reference...</p>
                </div>
              ) : apiDoc ? (
                <div className="space-y-4">
                  <div className="flex justify-end gap-2 border-b border-border/40 pb-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadMarkdown(apiDoc, `${getRepoName()}-api-reference.md`)}
                    >
                      <Download className="mr-1.5 h-3.5 w-3.5" /> Download API Reference
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGenerateApiDoc}
                    >
                      <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Regenerate API Reference
                    </Button>
                  </div>
                  <article className="prose prose-invert max-w-none">
                    {parseMarkdown(apiDoc)}
                  </article>
                </div>
              ) : (
                <div className="text-center py-16 space-y-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-base">API Documentation Not Generated</h3>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto">
                    API definitions have not been indexed for this codebase yet. Generate it using the LLM analyzer.
                  </p>
                  <Button size="sm" onClick={handleGenerateApiDoc}>
                    <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Generate API Reference
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Architecture content */}
            <TabsContent value="architecture" className="p-8 outline-none space-y-6">
              {isGeneratingArch ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm font-medium text-foreground">Tracing dependency tree and generating Architecture document...</p>
                </div>
              ) : archDoc ? (
                <div className="space-y-4">
                  <div className="flex justify-end gap-2 border-b border-border/40 pb-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadMarkdown(archDoc, `${getRepoName()}-architecture.md`)}
                    >
                      <Download className="mr-1.5 h-3.5 w-3.5" /> Download Architecture Overview
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGenerateArchDoc}
                    >
                      <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Regenerate Architecture Overview
                    </Button>
                  </div>
                  <article className="prose prose-invert max-w-none">
                    {parseMarkdown(archDoc)}
                  </article>
                </div>
              ) : (
                <div className="text-center py-16 space-y-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground mx-auto">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-base">Architecture Overview Not Generated</h3>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto">
                    Architecture layout details are not generated yet. Trigger LLM scans to build details.
                  </p>
                  <Button size="sm" onClick={handleGenerateArchDoc}>
                    <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Generate Architecture Overview
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Generation Manager */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-center gap-3 pb-3">
          <FileText className="h-5 w-5 text-muted-foreground" />
          <div>
            <CardTitle className="text-base">AI Documentation Status</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              Overview of custom generated documentation assets for the selected repository.
            </p>
          </div>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-foreground">Project Description</p>
                <p className="text-[10px] text-muted-foreground">
                  {lastGeneratedReadme
                    ? `Generated: ${lastGeneratedReadme.toLocaleString()}`
                    : "Not generated yet"}
                </p>
              </div>
              <span className={`inline-flex h-2 w-2 rounded-full ${lastGeneratedReadme ? "bg-emerald-500" : "bg-amber-500"}`} />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-foreground">API Reference</p>
                <p className="text-[10px] text-muted-foreground">
                  {lastGeneratedApi
                    ? `Generated: ${lastGeneratedApi.toLocaleString()}`
                    : "Not generated yet"}
                </p>
              </div>
              <span className={`inline-flex h-2 w-2 rounded-full ${lastGeneratedApi ? "bg-emerald-500" : "bg-amber-500"}`} />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/30">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-foreground">Architecture Overview</p>
                <p className="text-[10px] text-muted-foreground">
                  {lastGeneratedArch
                    ? `Generated: ${lastGeneratedArch.toLocaleString()}`
                    : "Not generated yet"}
                </p>
              </div>
              <span className={`inline-flex h-2 w-2 rounded-full ${lastGeneratedArch ? "bg-emerald-500" : "bg-amber-500"}`} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

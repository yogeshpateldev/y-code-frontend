import type { RepoStatus } from "@/types/repository";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";

export function RepoStatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; icon: any; cls: string; spin?: boolean }> = {
    indexed: { label: "Indexed", icon: CheckCircle2, cls: "text-success bg-success/10 border-success/20" },
    indexing: { label: "Indexing", icon: Loader2, cls: "text-primary bg-primary/10 border-primary/20 animate-pulse", spin: true },
    cloning: { label: "Cloning Repo", icon: Loader2, cls: "text-amber-500 bg-amber-500/10 border-amber-500/20 animate-pulse", spin: true },
    parsing: { label: "Parsing AST", icon: Loader2, cls: "text-sky-500 bg-sky-500/10 border-sky-500/20 animate-pulse", spin: true },
    db: { label: "DB Writing", icon: Loader2, cls: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20 animate-pulse", spin: true },
    embeddings: { label: "Embeddings", icon: Loader2, cls: "text-fuchsia-500 bg-fuchsia-500/10 border-fuchsia-500/20 animate-pulse", spin: true },
    queued: { label: "Queued", icon: Clock, cls: "text-muted-foreground bg-muted/50 border-border" },
    failed: { label: "Failed", icon: XCircle, cls: "text-destructive bg-destructive/10 border-destructive/30" },
  };
  const s = map[status] || { label: status, icon: Loader2, cls: "text-primary bg-primary/10 border-primary/20", spin: true };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium", s.cls)}>
      <s.icon className={cn("h-3 w-3", s.spin && "animate-spin")} /> {s.label}
    </span>
  );
}

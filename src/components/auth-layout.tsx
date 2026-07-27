import { Link } from "@tanstack/react-router";
import { Code2 } from "lucide-react";
import type { ReactNode } from "react";

export function AuthLayout({
  title, subtitle, children, footer,
}: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background bg-grid px-4 py-12 transition-colors duration-200">
      {/* Dynamic ambient backdrops */}
      <div className="absolute inset-0 bg-radial-glow opacity-80" />
      <div className="absolute -top-12 left-[30%] h-64 w-64 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-12 right-[30%] h-64 w-64 rounded-full bg-fuchsia-500/10 blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-md z-10 animate-float">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5 group">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 shadow-glow transition-transform duration-300 group-hover:scale-105">
            <Code2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">YCode</span>
        </Link>
        
        <div className="glass rounded-2xl p-8 shadow-elegant border border-border/80 bg-card/90">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{subtitle}</p>
          <div className="mt-8 space-y-5">{children}</div>
        </div>
        
        <div className="mt-8 text-center text-sm text-muted-foreground font-medium">{footer}</div>
      </div>
    </div>
  );
}

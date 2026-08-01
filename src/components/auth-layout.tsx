import { Link } from "@tanstack/react-router";
import { Code2 } from "lucide-react";
import type { ReactNode } from "react";

export function AuthLayout({
  title, subtitle, children, footer,
}: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background bg-grid px-4 py-12 transition-colors duration-200 overflow-hidden">
      {/* Dynamic ambient backdrops */}
      <div className="absolute inset-0 bg-gradient-mesh" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Floating orbs */}
      <div className="absolute top-[5%] left-[20%] h-80 w-80 rounded-full bg-primary/12 blur-[120px] animate-orb-1 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[100px] animate-orb-2 pointer-events-none" />
      <div className="absolute top-[40%] right-[40%] h-48 w-48 rounded-full bg-cyan-500/8 blur-[80px] animate-orb-3 pointer-events-none" />

      {/* Floating particle stars */}
      <div className="absolute top-[12%] left-[10%] h-1.5 w-1.5 rounded-full bg-primary/40 animate-twinkle pointer-events-none" />
      <div className="absolute top-[30%] right-[12%] h-1 w-1 rounded-full bg-fuchsia-400/40 animate-twinkle pointer-events-none" style={{ animationDelay: '0.7s' }} />
      <div className="absolute bottom-[25%] left-[15%] h-1 w-1 rounded-full bg-cyan-400/30 animate-twinkle pointer-events-none" style={{ animationDelay: '1.4s' }} />
      <div className="absolute top-[65%] right-[30%] h-1.5 w-1.5 rounded-full bg-primary/30 animate-twinkle pointer-events-none" style={{ animationDelay: '2.1s' }} />

      <div className="relative w-full max-w-md z-10 animate-slide-up">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5 group">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 animate-logo-pulse transition-transform duration-300 group-hover:scale-110">
            <Code2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">YCode</span>
        </Link>
        
        <div className="glass rounded-2xl p-8 shadow-elegant border border-border/80 bg-card/90 gradient-border-active noise-overlay">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{subtitle}</p>
            <div className="mt-8 space-y-5">{children}</div>
          </div>
        </div>
        
        <div className="mt-8 text-center text-sm text-muted-foreground font-medium">{footer}</div>
      </div>
    </div>
  );
}

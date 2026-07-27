import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { setToken, setUser } from "@/lib/auth";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/auth/callback")({
  head: () => ({ meta: [{ title: "Authenticating — YCode" }, { name: "description", content: "Finalizing session authentication." }] }),
  component: AuthCallbackPage,
});

function AuthCallbackPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const id = params.get("id");
    const name = params.get("name");
    const email = params.get("email");
    const error = params.get("error");
    const action = params.get("action");

    if (error) {
      toast.error(`Authentication failed: ${error}`);
      if (action === "link_repo") {
        navigate({ to: "/app/repositories" });
      } else {
        navigate({ to: "/login" });
      }
      return;
    }

    if (token && id && name && email) {
      setToken(token);
      setUser({ id, name, email });
      if (action === "link_repo") {
        toast.success("GitHub account connected successfully!");
        window.location.href = "/app/repositories?open_github=true";
      } else if (action === "register") {
        toast.success(`Account created successfully! Welcome, ${name}!`);
        navigate({ to: "/app" });
      } else {
        toast.success(`Welcome back, ${name}!`);
        navigate({ to: "/app" });
      }
    } else {
      toast.error("Invalid authentication callback data.");
      if (action === "link_repo") {
        navigate({ to: "/app/repositories" });
      } else {
        navigate({ to: "/login" });
      }
    }
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background bg-grid px-4 text-center">
      <div className="flex flex-col items-center space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <h2 className="text-xl font-semibold">Completing sign in...</h2>
        <p className="text-sm text-muted-foreground">Please wait while we set up your session.</p>
      </div>
    </div>
  );
}

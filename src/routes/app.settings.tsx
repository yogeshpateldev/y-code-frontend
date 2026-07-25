import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { apiFetch, getUser, setUser } from "@/lib/auth";
import { Loader2, Save, User as UserIcon, Settings2, Key, Sliders, AlertTriangle, Sun, Moon, Laptop, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — Codex" }, { name: "description", content: "Manage your account and integrations." }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const user = getUser();
  const [profileName, setProfileName] = useState(user?.name || "");
  const [profileEmail, setProfileEmail] = useState(user?.email || "");

  // Server LLM / Model configurations
  const [llmProvider, setLlmProvider] = useState("gemini");
  const [geminiModel, setGeminiModel] = useState("gemini-2.0-flash");
  const [groqModel, setGroqModel] = useState("llama-3.3-70b-versatile");

  // API custom key inputs
  const [geminiKey, setGeminiKey] = useState("");
  const [groqKey, setGroqKey] = useState("");
  const [voyageKey, setVoyageKey] = useState("");
  const [openaiKey, setOpenaiKey] = useState("");

  // Existing key presence flags from server
  const [hasGeminiKey, setHasGeminiKey] = useState(false);
  const [hasGroqKey, setHasGroqKey] = useState(false);
  const [hasVoyageKey, setHasVoyageKey] = useState(false);
  const [hasOpenaiKey, setHasOpenaiKey] = useState(false);

  // Spacing & display preferences
  const [compactMode, setCompactMode] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [accentColor, setAccentColor] = useState("indigo");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch settings configurations on mount
  useEffect(() => {
    async function loadSettings() {
      try {
        setLoading(true);
        const res = await apiFetch("/settings");
        const data = await res.json();
        if (data.success && data.settings) {
          setLlmProvider(data.settings.llmProvider);
          setGeminiModel(data.settings.geminiModel);
          setGroqModel(data.settings.groqModel);
          setHasGeminiKey(data.settings.hasGeminiKey);
          setHasGroqKey(data.settings.hasGroqKey);
          setHasVoyageKey(data.settings.hasVoyageKey);
          setHasOpenaiKey(data.settings.hasOpenaiKey);
        }
      } catch (err) {
        console.error("Failed to load settings:", err);
        toast.error("Failed to load server configurations.");
      } finally {
        setLoading(false);
      }
    }

    loadSettings();

    // Read local storage settings UI flags
    const storedCompact = localStorage.getItem("codex_compact_spacing");
    if (storedCompact === "true") setCompactMode(true);

    const storedTheme = localStorage.getItem("codex_theme") || "dark";
    setTheme(storedTheme);

    const storedAccent = localStorage.getItem("codex_accent_color") || "indigo";
    setAccentColor(storedAccent);
  }, []);

  // Update profile handler
  const handleSaveProfile = () => {
    if (!profileName.trim() || !profileEmail.trim()) {
      toast.error("Name and Email cannot be empty.");
      return;
    }

    const updatedUser = {
      ...user!,
      name: profileName.trim(),
      email: profileEmail.trim()
    };

    setUser(updatedUser);
    toast.success("Profile saved locally!");
    
    // Broadcast storage event to notify layout header of changes
    window.dispatchEvent(new Event("storage"));
  };

  // Update backend configurations handler
  const handleSaveConfig = async () => {
    setSaving(true);
    const toastId = toast.loading("Saving settings to server...");

    try {
      const payload: any = {
        llmProvider,
        geminiModel,
        groqModel
      };

      if (geminiKey) payload.geminiKey = geminiKey;
      if (groqKey) payload.groqKey = groqKey;
      if (voyageKey) payload.voyageKey = voyageKey;
      if (openaiKey) payload.openaiKey = openaiKey;

      const res = await apiFetch("/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Settings saved successfully!", { id: toastId });
        
        // Reset secret inputs to blank and toggle presence flags to true
        if (geminiKey) { setGeminiKey(""); setHasGeminiKey(true); }
        if (groqKey) { setGroqKey(""); setHasGroqKey(true); }
        if (voyageKey) { setVoyageKey(""); setHasVoyageKey(true); }
        if (openaiKey) { setOpenaiKey(""); setHasOpenaiKey(true); }
      } else {
        throw new Error(data.error || "Failed to save settings.");
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to save settings.", { id: toastId });
    } finally {
      setSaving(false);
    }
  };

  // Toggle local spacing handler
  const handleToggleCompact = (checked: boolean) => {
    setCompactMode(checked);
    localStorage.setItem("codex_compact_spacing", checked.toString());
    if (checked) {
      document.documentElement.classList.add("compact");
    } else {
      document.documentElement.classList.remove("compact");
    }
    toast.success(checked ? "Compact spacing enabled" : "Compact spacing disabled");
  };

  const isDarkTheme = (themeName: string) => {
    if (themeName === "dark") return true;
    if (themeName === "light") return false;
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true;
  };

  const applyColors = (activeTheme: string, activeAccent: string) => {
    const isDark = isDarkTheme(activeTheme);
    const colors: Record<string, { dark: string; light: string }> = {
      indigo: { dark: "oklch(0.72 0.19 265)", light: "oklch(0.62 0.19 265)" },
      emerald: { dark: "oklch(0.78 0.18 150)", light: "oklch(0.65 0.18 150)" },
      violet: { dark: "oklch(0.70 0.22 300)", light: "oklch(0.58 0.22 300)" },
      rose: { dark: "oklch(0.68 0.20 350)", light: "oklch(0.56 0.20 350)" },
      amber: { dark: "oklch(0.78 0.16 70)", light: "oklch(0.66 0.16 70)" }
    };
    const val = colors[activeAccent] || colors.indigo;
    const primaryVal = isDark ? val.dark : val.light;
    document.documentElement.style.setProperty("--primary", primaryVal);
    document.documentElement.style.setProperty("--sidebar-primary", primaryVal);
    document.documentElement.style.setProperty("--ring", primaryVal);
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("codex_theme", newTheme);

    const isDark = isDarkTheme(newTheme);
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }

    applyColors(newTheme, accentColor);
    toast.success(`Theme set to ${newTheme}`);
  };

  const handleAccentChange = (newAccent: string) => {
    setAccentColor(newAccent);
    localStorage.setItem("codex_accent_color", newAccent);
    applyColors(theme, newAccent);
    toast.success(`Accent color set to ${newAccent}`);
  };

  const userInitials = profileName
    ? profileName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "CX";

  if (loading) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading configurations...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="border-b border-border/40 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your account, API tokens, and AI model parameters.</p>
      </div>

      {/* Profile Card */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-center gap-3 pb-3">
          <UserIcon className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-base">Profile Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border border-border">
              <AvatarFallback className="bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground text-lg font-bold">
                {userInitials}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className="text-sm font-semibold">{profileName || "Anonymous User"}</div>
              <div className="text-xs text-muted-foreground">Changes reflect instantly across headers.</div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name">Name</Label>
              <Input
                id="profile-name"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="profile-email">Email</Label>
              <Input
                id="profile-email"
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                placeholder="Email Address"
              />
            </div>
          </div>
          <Button onClick={handleSaveProfile} size="sm">
            Update Profile
          </Button>
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-center gap-3 pb-3">
          <Sliders className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-base">Appearance & Interface</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Selector */}
          <div className="space-y-3">
            <div>
              <Label className="text-sm font-semibold">Theme Mode</Label>
              <p className="text-xs text-muted-foreground">Select your interface appearance preference.</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "light", label: "Light Mode", icon: Sun },
                { id: "dark", label: "Dark Mode", icon: Moon },
                { id: "system", label: "System", icon: Laptop },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleThemeChange(opt.id)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-center cursor-pointer transition-all hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "border-primary bg-primary/5 text-primary shadow-sm"
                        : "border-border/60 bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs font-semibold">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator className="bg-border/60" />

          {/* Accent Color Selector */}
          <div className="space-y-3">
            <div>
              <Label className="text-sm font-semibold">Accent Color</Label>
              <p className="text-xs text-muted-foreground">Choose a premium theme color for primary accents, buttons, and highlights.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { name: "indigo", label: "Indigo", bgClass: "bg-[#6366f1]" },
                { name: "emerald", label: "Emerald", bgClass: "bg-[#10b981]" },
                { name: "violet", label: "Violet", bgClass: "bg-[#8b5cf6]" },
                { name: "rose", label: "Rose", bgClass: "bg-[#f43f5e]" },
                { name: "amber", label: "Amber", bgClass: "bg-[#f59e0b]" }
              ].map((color) => {
                const active = accentColor === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={() => handleAccentChange(color.name)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg border px-3.5 py-2 text-sm cursor-pointer transition-all hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "border-primary bg-primary/5 font-semibold text-foreground shadow-sm"
                        : "border-border/60 bg-card text-muted-foreground hover:text-foreground"
                    )}
                    title={color.label}
                  >
                    <span className={cn("h-4 w-4 rounded-full ring-2 ring-offset-2 ring-offset-background transition-transform", color.bgClass, active ? "ring-primary scale-110" : "ring-transparent")} />
                    <span>{color.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator className="bg-border/60" />

          {/* Compact Mode Switch */}
          <Row label="Compact Spacing" desc="Compress vertical paddings and layouts to show more content.">
            <Switch checked={compactMode} onCheckedChange={handleToggleCompact} />
          </Row>
        </CardContent>
      </Card>

      {/* LLM & Vector Models Configurations */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-center gap-3 pb-3">
          <Settings2 className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-base">LLM & Embedding Models</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="provider-select">LLM Provider</Label>
              <Select value={llmProvider} onValueChange={setLlmProvider}>
                <SelectTrigger id="provider-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gemini">Google Gemini</SelectItem>
                  <SelectItem value="groq">Groq Inference</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="gemini-select">Gemini Model</Label>
              <Select value={geminiModel} onValueChange={setGeminiModel} disabled={llmProvider !== "gemini"}>
                <SelectTrigger id="gemini-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gemini-2.0-flash">gemini-2.0-flash</SelectItem>
                  <SelectItem value="gemini-1.5-flash">gemini-1.5-flash</SelectItem>
                  <SelectItem value="gemini-1.5-pro">gemini-1.5-pro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="groq-select">Groq Model</Label>
              <Select value={groqModel} onValueChange={setGroqModel} disabled={llmProvider !== "groq"}>
                <SelectTrigger id="groq-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="llama-3.3-70b-versatile">llama-3.3-70b-versatile</SelectItem>
                  <SelectItem value="mixtral-8x7b-32768">mixtral-8x7b-32768</SelectItem>
                  <SelectItem value="llama3-8b-8192">llama3-8b-8192</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="text-xs text-muted-foreground flex items-start gap-1.5 rounded-lg border border-border/80 bg-muted/40 p-3">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
            <span>
              If Gemini quota limits are exceeded, Codex automatically falls back to Groq Llama-3 inference models to continue question answering.
            </span>
          </div>
        </CardContent>
      </Card>

      {/* API Key Tokens */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="flex flex-row items-center gap-3 pb-3">
          <Key className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-base">Secrets & API Keys</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="gemini-key">Gemini API Key</Label>
              <Input
                id="gemini-key"
                type="password"
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                placeholder={hasGeminiKey ? "••••••••••••••••••••••••" : "AIzaSy..."}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="groq-key">Groq API Key</Label>
              <Input
                id="groq-key"
                type="password"
                value={groqKey}
                onChange={(e) => setGroqKey(e.target.value)}
                placeholder={hasGroqKey ? "••••••••••••••••••••••••" : "gsk_..."}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="voyage-key">Voyage API Key (Optional)</Label>
              <Input
                id="voyage-key"
                type="password"
                value={voyageKey}
                onChange={(e) => setVoyageKey(e.target.value)}
                placeholder={hasVoyageKey ? "••••••••••••••••••••••••" : "pa-..."}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="openai-key">OpenAI API Key (Optional)</Label>
              <Input
                id="openai-key"
                type="password"
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                placeholder={hasOpenaiKey ? "••••••••••••••••••••••••" : "sk-..."}
              />
            </div>
          </div>
          <Button onClick={handleSaveConfig} disabled={saving} className="shadow-sm">
            {saving ? (
              <>
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Saving...
              </>
            ) : (
              <>
                <Save className="mr-1.5 h-4 w-4" /> Save Configuration
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      {children}
    </div>
  );
}

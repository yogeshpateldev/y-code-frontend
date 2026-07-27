import { i as __toESM } from "../_runtime.mjs";
import { a as getUser, c as setUser, t as apiFetch } from "./auth-BmoC5qFW.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as cn, t as Button } from "./button-BpE9Czok.mjs";
import { t as Input } from "./input-NvmijQlt.mjs";
import { B as Key, D as Moon, F as LoaderCircle, a as User, b as Save, g as Settings2, o as TriangleAlert, p as SlidersVertical, u as Sun, z as Laptop } from "../_libs/lucide-react.mjs";
import { n as AvatarFallback, t as Avatar } from "./avatar-DpxNuZ9Y.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-Bmhn9hYF.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DxHg2FK2.mjs";
import { t as Label } from "./label-AutfcB-T.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
import { t as Root } from "../_libs/radix-ui__react-separator.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.settings-m9tcKOMZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var Separator = import_react.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	decorative,
	orientation,
	className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className),
	...props
}));
Separator.displayName = Root.displayName;
function SettingsPage() {
	const user = getUser();
	const [profileName, setProfileName] = (0, import_react.useState)(user?.name || "");
	const [profileEmail, setProfileEmail] = (0, import_react.useState)(user?.email || "");
	const [llmProvider, setLlmProvider] = (0, import_react.useState)("gemini");
	const [geminiModel, setGeminiModel] = (0, import_react.useState)("gemini-2.0-flash");
	const [groqModel, setGroqModel] = (0, import_react.useState)("llama-3.3-70b-versatile");
	const [geminiKey, setGeminiKey] = (0, import_react.useState)("");
	const [groqKey, setGroqKey] = (0, import_react.useState)("");
	const [voyageKey, setVoyageKey] = (0, import_react.useState)("");
	const [openaiKey, setOpenaiKey] = (0, import_react.useState)("");
	const [hasGeminiKey, setHasGeminiKey] = (0, import_react.useState)(false);
	const [hasGroqKey, setHasGroqKey] = (0, import_react.useState)(false);
	const [hasVoyageKey, setHasVoyageKey] = (0, import_react.useState)(false);
	const [hasOpenaiKey, setHasOpenaiKey] = (0, import_react.useState)(false);
	const [compactMode, setCompactMode] = (0, import_react.useState)(false);
	const [theme, setTheme] = (0, import_react.useState)("dark");
	const [accentColor, setAccentColor] = (0, import_react.useState)("indigo");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		async function loadSettings() {
			try {
				setLoading(true);
				const data = await (await apiFetch("/settings")).json();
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
		if (localStorage.getItem("ycode_compact_spacing") === "true") setCompactMode(true);
		const storedTheme = localStorage.getItem("ycode_theme") || "dark";
		setTheme(storedTheme);
		const storedAccent = localStorage.getItem("ycode_accent_color") || "indigo";
		setAccentColor(storedAccent);
	}, []);
	const handleSaveProfile = () => {
		if (!profileName.trim() || !profileEmail.trim()) {
			toast.error("Name and Email cannot be empty.");
			return;
		}
		setUser({
			...user,
			name: profileName.trim(),
			email: profileEmail.trim()
		});
		toast.success("Profile saved locally!");
		window.dispatchEvent(new Event("storage"));
	};
	const handleSaveConfig = async () => {
		setSaving(true);
		const toastId = toast.loading("Saving settings to server...");
		try {
			const payload = {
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
				if (geminiKey) {
					setGeminiKey("");
					setHasGeminiKey(true);
				}
				if (groqKey) {
					setGroqKey("");
					setHasGroqKey(true);
				}
				if (voyageKey) {
					setVoyageKey("");
					setHasVoyageKey(true);
				}
				if (openaiKey) {
					setOpenaiKey("");
					setHasOpenaiKey(true);
				}
			} else throw new Error(data.error || "Failed to save settings.");
		} catch (err) {
			console.error(err);
			toast.error(err.message || "Failed to save settings.", { id: toastId });
		} finally {
			setSaving(false);
		}
	};
	const handleToggleCompact = (checked) => {
		setCompactMode(checked);
		localStorage.setItem("ycode_compact_spacing", checked.toString());
		if (checked) document.documentElement.classList.add("compact");
		else document.documentElement.classList.remove("compact");
		toast.success(checked ? "Compact spacing enabled" : "Compact spacing disabled");
	};
	const isDarkTheme = (themeName) => {
		if (themeName === "dark") return true;
		if (themeName === "light") return false;
		if (typeof window !== "undefined") return window.matchMedia("(prefers-color-scheme: dark)").matches;
		return true;
	};
	const applyColors = (activeTheme, activeAccent) => {
		const isDark = isDarkTheme(activeTheme);
		const colors = {
			indigo: {
				dark: "oklch(0.72 0.19 265)",
				light: "oklch(0.62 0.19 265)"
			},
			emerald: {
				dark: "oklch(0.78 0.18 150)",
				light: "oklch(0.65 0.18 150)"
			},
			violet: {
				dark: "oklch(0.70 0.22 300)",
				light: "oklch(0.58 0.22 300)"
			},
			rose: {
				dark: "oklch(0.68 0.20 350)",
				light: "oklch(0.56 0.20 350)"
			},
			amber: {
				dark: "oklch(0.78 0.16 70)",
				light: "oklch(0.66 0.16 70)"
			}
		};
		const val = colors[activeAccent] || colors.indigo;
		const primaryVal = isDark ? val.dark : val.light;
		document.documentElement.style.setProperty("--primary", primaryVal);
		document.documentElement.style.setProperty("--sidebar-primary", primaryVal);
		document.documentElement.style.setProperty("--ring", primaryVal);
	};
	const handleThemeChange = (newTheme) => {
		setTheme(newTheme);
		localStorage.setItem("ycode_theme", newTheme);
		if (isDarkTheme(newTheme)) {
			document.documentElement.classList.add("dark");
			document.documentElement.classList.remove("light");
		} else {
			document.documentElement.classList.add("light");
			document.documentElement.classList.remove("dark");
		}
		applyColors(newTheme, accentColor);
		toast.success(`Theme set to ${newTheme}`);
	};
	const handleAccentChange = (newAccent) => {
		setAccentColor(newAccent);
		localStorage.setItem("ycode_accent_color", newAccent);
		applyColors(theme, newAccent);
		toast.success(`Accent color set to ${newAccent}`);
	};
	const userInitials = profileName ? profileName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "YC";
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[80vh] flex-col items-center justify-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading configurations..."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-6 p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border/40 pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-extrabold tracking-tight",
					children: "Settings"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Manage your account, API tokens, and AI model parameters."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border/60 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center gap-3 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Profile Details"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								className: "h-16 w-16 border border-border",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
									className: "bg-gradient-to-br from-primary to-fuchsia-500 text-primary-foreground text-lg font-bold",
									children: userInitials
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-semibold",
									children: profileName || "Anonymous User"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs text-muted-foreground",
									children: "Changes reflect instantly across headers."
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "profile-name",
									children: "Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "profile-name",
									value: profileName,
									onChange: (e) => setProfileName(e.target.value),
									placeholder: "Name"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "profile-email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "profile-email",
									value: profileEmail,
									onChange: (e) => setProfileEmail(e.target.value),
									placeholder: "Email Address"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: handleSaveProfile,
							size: "sm",
							children: "Update Profile"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border/60 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center gap-3 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Appearance & Interface"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-sm font-semibold",
								children: "Theme Mode"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Select your interface appearance preference."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-3",
								children: [
									{
										id: "light",
										label: "Light Mode",
										icon: Sun
									},
									{
										id: "dark",
										label: "Dark Mode",
										icon: Moon
									},
									{
										id: "system",
										label: "System",
										icon: Laptop
									}
								].map((opt) => {
									const Icon = opt.icon;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleThemeChange(opt.id),
										className: cn("flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-center cursor-pointer transition-all hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", theme === opt.id ? "border-primary bg-primary/5 text-primary shadow-sm" : "border-border/60 bg-card text-muted-foreground hover:text-foreground"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold",
											children: opt.label
										})]
									}, opt.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "bg-border/60" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-sm font-semibold",
								children: "Accent Color"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Choose a premium theme color for primary accents, buttons, and highlights."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-3",
								children: [
									{
										name: "indigo",
										label: "Indigo",
										bgClass: "bg-[#6366f1]"
									},
									{
										name: "emerald",
										label: "Emerald",
										bgClass: "bg-[#10b981]"
									},
									{
										name: "violet",
										label: "Violet",
										bgClass: "bg-[#8b5cf6]"
									},
									{
										name: "rose",
										label: "Rose",
										bgClass: "bg-[#f43f5e]"
									},
									{
										name: "amber",
										label: "Amber",
										bgClass: "bg-[#f59e0b]"
									}
								].map((color) => {
									const active = accentColor === color.name;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleAccentChange(color.name),
										className: cn("flex items-center gap-2.5 rounded-lg border px-3.5 py-2 text-sm cursor-pointer transition-all hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "border-primary bg-primary/5 font-semibold text-foreground shadow-sm" : "border-border/60 bg-card text-muted-foreground hover:text-foreground"),
										title: color.label,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-4 w-4 rounded-full ring-2 ring-offset-2 ring-offset-background transition-transform", color.bgClass, active ? "ring-primary scale-110" : "ring-transparent") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: color.label })]
									}, color.name);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "bg-border/60" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Compact Spacing",
							desc: "Compress vertical paddings and layouts to show more content.",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: compactMode,
								onCheckedChange: handleToggleCompact
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border/60 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center gap-3 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "LLM & Embedding Models"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "provider-select",
									children: "LLM Provider"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: llmProvider,
									onValueChange: setLlmProvider,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "provider-select",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "gemini",
										children: "Google Gemini"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "groq",
										children: "Groq Inference"
									})] })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "gemini-select",
									children: "Gemini Model"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: geminiModel,
									onValueChange: setGeminiModel,
									disabled: llmProvider !== "gemini",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "gemini-select",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "gemini-2.0-flash",
											children: "gemini-2.0-flash"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "gemini-1.5-flash",
											children: "gemini-1.5-flash"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "gemini-1.5-pro",
											children: "gemini-1.5-pro"
										})
									] })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "groq-select",
									children: "Groq Model"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: groqModel,
									onValueChange: setGroqModel,
									disabled: llmProvider !== "groq",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "groq-select",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "llama-3.3-70b-versatile",
											children: "llama-3.3-70b-versatile"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "mixtral-8x7b-32768",
											children: "mixtral-8x7b-32768"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "llama3-8b-8192",
											children: "llama3-8b-8192"
										})
									] })]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs text-muted-foreground flex items-start gap-1.5 rounded-lg border border-border/80 bg-muted/40 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 shrink-0 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "If Gemini quota limits are exceeded, Codex automatically falls back to Groq Llama-3 inference models to continue question answering." })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-border/60 shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center gap-3 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-base",
						children: "Secrets & API Keys"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "gemini-key",
									children: "Gemini API Key"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "gemini-key",
									type: "password",
									value: geminiKey,
									onChange: (e) => setGeminiKey(e.target.value),
									placeholder: hasGeminiKey ? "••••••••••••••••••••••••" : "AIzaSy..."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "groq-key",
									children: "Groq API Key"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "groq-key",
									type: "password",
									value: groqKey,
									onChange: (e) => setGroqKey(e.target.value),
									placeholder: hasGroqKey ? "••••••••••••••••••••••••" : "gsk_..."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "voyage-key",
									children: "Voyage API Key (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "voyage-key",
									type: "password",
									value: voyageKey,
									onChange: (e) => setVoyageKey(e.target.value),
									placeholder: hasVoyageKey ? "••••••••••••••••••••••••" : "pa-..."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "openai-key",
									children: "OpenAI API Key (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "openai-key",
									type: "password",
									value: openaiKey,
									onChange: (e) => setOpenaiKey(e.target.value),
									placeholder: hasOpenaiKey ? "••••••••••••••••••••••••" : "sk-..."
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: handleSaveConfig,
						disabled: saving,
						className: "shadow-sm",
						children: saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-1.5 h-4 w-4 animate-spin" }), " Saving..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-1.5 h-4 w-4" }), " Save Configuration"] })
					})]
				})]
			})
		]
	});
}
function Row({ label, desc, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm font-medium",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs text-muted-foreground",
			children: desc
		})] }), children]
	});
}
//#endregion
export { SettingsPage as component };

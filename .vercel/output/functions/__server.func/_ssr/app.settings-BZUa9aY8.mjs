import { a as require_jsx_runtime, i as __toESM, o as require_react } from "./react-dom-Bg8JldMa.mjs";
import { l as setUser, n as apiFetch, o as getUser, u as toast } from "./auth-DwXkBOsj.mjs";
import { t as createLucideIcon } from "./createLucideIcon-ujavOd5c.mjs";
import { t as LoaderCircle } from "./loader-circle-DFt3Uw1l.mjs";
import { o as useComposedRefs, r as cn, t as Button } from "./button-Be6XNfWQ.mjs";
import { a as useControllableState, n as composeEventHandlers, r as createContextScope } from "./dist-D42RL8Ji.mjs";
import { t as Primitive } from "./dist-B-N9WIqx.mjs";
import { a as useSize } from "./dist-Csq5-O9U.mjs";
import { t as Input } from "./input-Dl1JBjEP.mjs";
import { n as AvatarFallback, t as Avatar } from "./avatar-Dv17Uy-j.mjs";
import { a as SelectItem, i as SelectContent, o as SelectTrigger, r as Select, s as SelectValue } from "./select-BnMVJ1Xz.mjs";
import { a as CardTitle, i as CardHeader, n as CardContent, t as Card } from "./card-iezxgvzl.mjs";
import { t as Label } from "./label-BfyWcdUb.mjs";
import { n as Sun, t as Moon } from "./sun-D6-kxUXk.mjs";
import { t as TriangleAlert } from "./triangle-alert-DZREVFOa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app.settings-BZUa9aY8.js
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Key = createLucideIcon("key", [
	["path", {
		d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",
		key: "g0fldk"
	}],
	["path", {
		d: "m21 2-9.6 9.6",
		key: "1j0ho8"
	}],
	["circle", {
		cx: "7.5",
		cy: "15.5",
		r: "5.5",
		key: "yqb3hr"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Laptop = createLucideIcon("laptop", [["path", {
	d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
	key: "1pdavp"
}], ["path", {
	d: "M20.054 15.987H3.946",
	key: "14rxg9"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Settings2 = createLucideIcon("settings-2", [
	["path", {
		d: "M14 17H5",
		key: "gfn3mx"
	}],
	["path", {
		d: "M19 7h-9",
		key: "6i9tg"
	}],
	["circle", {
		cx: "17",
		cy: "17",
		r: "3",
		key: "18b49y"
	}],
	["circle", {
		cx: "7",
		cy: "7",
		r: "3",
		key: "dfmy0x"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersVertical = createLucideIcon("sliders-vertical", [
	["path", {
		d: "M10 8h4",
		key: "1sr2af"
	}],
	["path", {
		d: "M12 21v-9",
		key: "17s77i"
	}],
	["path", {
		d: "M12 8V3",
		key: "13r4qs"
	}],
	["path", {
		d: "M17 16h4",
		key: "h1uq16"
	}],
	["path", {
		d: "M19 12V3",
		key: "o1uvq1"
	}],
	["path", {
		d: "M19 21v-5",
		key: "qua636"
	}],
	["path", {
		d: "M3 14h4",
		key: "bcjad9"
	}],
	["path", {
		d: "M5 10V3",
		key: "cb8scm"
	}],
	["path", {
		d: "M5 21v-7",
		key: "1w1uti"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp$1 = Object.defineProperty;
var __name$1 = (target, value) => __defProp$1(target, "name", {
	value,
	configurable: true
});
var SWITCH_NAME = "Switch";
var [createSwitchContext, createSwitchScope] = createContextScope(SWITCH_NAME);
var [SwitchProviderImpl, useSwitchContext] = createSwitchContext(SWITCH_NAME);
function SwitchProvider(props) {
	const { __scopeSwitch, checked: checkedProp, children, defaultChecked, disabled, form, name, onCheckedChange, required, value = "on", internal_do_not_use_render } = props;
	const [checked, setChecked] = useControllableState({
		prop: checkedProp,
		defaultProp: defaultChecked ?? false,
		onChange: onCheckedChange,
		caller: SWITCH_NAME
	});
	const [control, setControl] = import_react.useState(null);
	const [bubbleInput, setBubbleInput] = import_react.useState(null);
	const hasConsumerStoppedPropagationRef = import_react.useRef(false);
	const [userInteractionCount, onUserInteraction] = import_react.useReducer((count) => count + 1, 0);
	const context = {
		checked,
		setChecked,
		disabled,
		control,
		setControl,
		name,
		form,
		value,
		hasConsumerStoppedPropagationRef,
		userInteractionCount,
		onUserInteraction,
		required,
		defaultChecked,
		isFormControl: control ? !!form || !!control.closest("form") : true,
		bubbleInput,
		setBubbleInput
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchProviderImpl, {
		scope: __scopeSwitch,
		...context,
		children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
	});
}
__name$1(SwitchProvider, "SwitchProvider");
var TRIGGER_NAME = "SwitchTrigger";
var SwitchTrigger = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function SwitchTrigger2({ __scopeSwitch, onClick, ...switchProps }, forwardedRef) {
	const { control, form, value, disabled, checked, required, setControl, setChecked, hasConsumerStoppedPropagationRef, onUserInteraction, isFormControl, bubbleInput } = useSwitchContext(TRIGGER_NAME, __scopeSwitch);
	const composedRefs = useComposedRefs(forwardedRef, setControl);
	const initialCheckedStateRef = import_react.useRef(checked);
	import_react.useEffect(() => {
		const associatedForm = form ? control?.ownerDocument.getElementById(form) : control?.form;
		if (associatedForm instanceof HTMLFormElement) {
			const reset = /* @__PURE__ */ __name$1(() => setChecked(initialCheckedStateRef.current), "reset");
			associatedForm.addEventListener("reset", reset);
			return () => associatedForm.removeEventListener("reset", reset);
		}
	}, [
		control,
		form,
		setChecked
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.button, {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		"aria-required": required,
		"data-state": getState(checked),
		"data-disabled": disabled ? "" : void 0,
		disabled,
		value,
		...switchProps,
		ref: composedRefs,
		onClick: composeEventHandlers(onClick, (event) => {
			onUserInteraction();
			setChecked((prevChecked) => !prevChecked);
			if (bubbleInput && isFormControl) {
				hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
				if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
			}
		})
	});
}, "SwitchTrigger"));
var Switch$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function Switch2(props, forwardedRef) {
	const { __scopeSwitch, name, checked, defaultChecked, required, disabled, value, onCheckedChange, form, ...switchProps } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchProvider, {
		__scopeSwitch,
		checked,
		defaultChecked,
		disabled,
		required,
		onCheckedChange,
		name,
		form,
		value,
		internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchTrigger, {
			...switchProps,
			ref: forwardedRef,
			__scopeSwitch
		}), isFormControl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchBubbleInput, { __scopeSwitch })] })
	});
}, "Switch"));
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function SwitchThumb2(props, forwardedRef) {
	const { __scopeSwitch, ...thumbProps } = props;
	const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		"data-state": getState(context.checked),
		"data-disabled": context.disabled ? "" : void 0,
		...thumbProps,
		ref: forwardedRef
	});
}, "SwitchThumb"));
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$1(function SwitchBubbleInput2({ __scopeSwitch, onClick, ...props }, forwardedRef) {
	const { control, hasConsumerStoppedPropagationRef, userInteractionCount, checked, defaultChecked, required, disabled, name, value, form, bubbleInput, setBubbleInput } = useSwitchContext(BUBBLE_INPUT_NAME, __scopeSwitch);
	const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
	const controlSize = useSize(control);
	const shouldStopClickPropagationRef = import_react.useRef(false);
	const prevCheckedRef = import_react.useRef(checked);
	const prevUserInteractionCountRef = import_react.useRef(userInteractionCount);
	import_react.useEffect(() => {
		const input = bubbleInput;
		if (!input) return;
		const inputProto = window.HTMLInputElement.prototype;
		const setChecked = Object.getOwnPropertyDescriptor(inputProto, "checked").set;
		const isUserInteraction = userInteractionCount !== prevUserInteractionCountRef.current;
		prevUserInteractionCountRef.current = userInteractionCount;
		const checkedChanged = prevCheckedRef.current !== checked;
		prevCheckedRef.current = checked;
		const bubbles = !(isUserInteraction && hasConsumerStoppedPropagationRef.current);
		if (checkedChanged && setChecked) {
			shouldStopClickPropagationRef.current = !isUserInteraction;
			const event = new Event("click", { bubbles });
			setChecked.call(input, checked);
			input.dispatchEvent(event);
			shouldStopClickPropagationRef.current = false;
		}
	}, [
		bubbleInput,
		checked,
		hasConsumerStoppedPropagationRef,
		userInteractionCount
	]);
	const defaultCheckedRef = import_react.useRef(checked);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.input, {
		type: "checkbox",
		"aria-hidden": true,
		defaultChecked: defaultChecked ?? defaultCheckedRef.current,
		required,
		disabled,
		name,
		value,
		form,
		...props,
		tabIndex: -1,
		ref: composedRefs,
		onClick: composeEventHandlers(onClick, (event) => {
			if (shouldStopClickPropagationRef.current) event.stopPropagation();
		}),
		style: {
			...props.style,
			...controlSize,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
}, "SwitchBubbleInput"));
function isFunction(value) {
	return typeof value === "function";
}
__name$1(isFunction, "isFunction");
function getState(checked) {
	return checked ? "checked" : "unchecked";
}
__name$1(getState, "getState");
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function Separator2(props, forwardedRef) {
	const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
	const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
	const semanticProps = decorative ? { role: "none" } : {
		"aria-orientation": orientation === "vertical" ? orientation : void 0,
		role: "separator"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		"data-orientation": orientation,
		...semanticProps,
		...domProps,
		ref: forwardedRef
	});
}, "Separator"));
function isValidOrientation(orientation) {
	return ORIENTATIONS.includes(orientation);
}
__name(isValidOrientation, "isValidOrientation");
var Root = Separator$1;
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

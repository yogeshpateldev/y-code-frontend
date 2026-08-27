import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-Dw0VHwRC.mjs";
import { t as Input } from "./input-BZsbFwzQ.mjs";
import { c as setUser, r as getApiUrl, s as setToken, t as apiFetch } from "./auth-CIrDDvH1.mjs";
import { Mt as ArrowLeft, V as LoaderCircle, X as Github } from "../_libs/lucide-react.mjs";
import { f as Link, p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-Bi14Oc-S.mjs";
import { t as AuthLayout } from "./auth-layout-B23f0FXZ.mjs";
import { i as InputOTPSlot, n as InputOTPGroup, r as InputOTPSeparator, t as InputOTP } from "./input-otp-N5ywZ3VH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-Df9DH0sz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RegisterPage() {
	const navigate = useNavigate();
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [otp, setOtp] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)(1);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [resending, setResending] = (0, import_react.useState)(false);
	const [emailError, setEmailError] = (0, import_react.useState)("");
	const [passwordError, setPasswordError] = (0, import_react.useState)("");
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	const handleEmailChange = (val) => {
		setEmail(val);
		if (val && !emailRegex.test(val)) setEmailError("Please enter a valid email address.");
		else setEmailError("");
	};
	const handlePasswordChange = (val) => {
		setPassword(val);
		if (val && val.length < 8) setPasswordError("Password must be at least 8 characters long.");
		else setPasswordError("");
	};
	const handleSendOtp = async (e) => {
		e.preventDefault();
		if (loading) return;
		if (!emailRegex.test(email)) {
			setEmailError("Please enter a valid email address.");
			toast.error("Please enter a valid email address.");
			return;
		}
		if (password.length < 8) {
			setPasswordError("Password must be at least 8 characters long.");
			toast.error("Password must be at least 8 characters long.");
			return;
		}
		setLoading(true);
		try {
			const response = await apiFetch("/auth/send-otp", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email })
			});
			const data = await response.json();
			if (response.ok && data.success) {
				toast.success("Verification code sent to your email!");
				if (data.otp) toast.info(`[Dev Mode] Verification Code: ${data.otp}`, { duration: 12e3 });
				setStep(2);
			} else toast.error(data.error || "Failed to send verification code.");
		} catch (err) {
			toast.error("Failed to connect to authentication server.");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};
	const handleVerifyAndRegister = async (e) => {
		e.preventDefault();
		if (loading) return;
		if (otp.length < 6) {
			toast.error("Please enter a valid 6-digit verification code.");
			return;
		}
		setLoading(true);
		try {
			const response = await apiFetch("/auth/register", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name,
					email,
					password,
					otp
				})
			});
			const data = await response.json();
			if (response.ok && data.success) {
				setToken(data.token);
				setUser(data.user);
				toast.success(`Welcome to YCode, ${data.user.name}!`);
				navigate({ to: "/app" });
			} else toast.error(data.error || "Verification failed. Please check the code.");
		} catch (err) {
			toast.error("Failed to connect to authentication server.");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};
	const handleResendOtp = async () => {
		if (resending) return;
		setResending(true);
		try {
			const response = await apiFetch("/auth/send-otp", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email })
			});
			const data = await response.json();
			if (response.ok && data.success) {
				toast.success("A new verification code has been sent!");
				if (data.otp) toast.info(`[Dev Mode] New Code: ${data.otp}`, { duration: 12e3 });
			} else toast.error(data.error || "Failed to resend code.");
		} catch (err) {
			toast.error("Error connecting to server.");
		} finally {
			setResending(false);
		}
	};
	if (step === 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		title: "Verify your email",
		subtitle: `We've sent a 6-digit verification code to ${email}.`,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => setStep(1),
			className: "text-primary hover:underline font-semibold flex items-center justify-center gap-1.5 mx-auto cursor-pointer",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Edit email or password"]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-6",
			onSubmit: handleVerifyAndRegister,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center space-y-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "otp-input",
						className: "text-muted-foreground text-xs font-semibold uppercase tracking-wider",
						children: "Verification Code"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputOTP, {
						maxLength: 6,
						value: otp,
						onChange: (val) => setOtp(val),
						disabled: loading,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputOTPGroup, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 0 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 1 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 2 })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSeparator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputOTPGroup, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 3 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 4 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: 5 })
							] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "w-full shadow-glow btn-shine",
					disabled: loading || otp.length < 6,
					children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Verify & Create Account"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "Didn't receive the code? "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleResendOtp,
						disabled: resending,
						className: "text-primary hover:underline font-bold disabled:opacity-50 cursor-pointer",
						children: resending ? "Resending..." : "Resend code"
					})]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		title: "Create your account",
		subtitle: "Start indexing your first repository in seconds.",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Already have an account? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/login",
			className: "text-primary hover:underline",
			children: "Sign in"
		})] }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "outline",
				className: "w-full btn-shine",
				disabled: loading,
				onClick: () => {
					window.location.href = getApiUrl("/auth/github?action=register");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "mr-2 h-4 w-4" }), " Continue with GitHub"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative py-2 text-center text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "relative z-10 bg-card px-3",
					children: "or"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-1/2 h-px bg-border" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-4",
				onSubmit: handleSendOtp,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "name",
							children: "Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "name",
							placeholder: "Ada Lovelace",
							value: name,
							onChange: (e) => setName(e.target.value),
							required: true,
							disabled: loading,
							className: "input-glow"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "Work email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								placeholder: "you@company.com",
								value: email,
								onChange: (e) => handleEmailChange(e.target.value),
								required: true,
								disabled: loading,
								className: `input-glow ${emailError ? "border-destructive focus-visible:ring-destructive" : ""}`
							}),
							emailError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive mt-1 font-medium",
								children: emailError
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "Password"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "password",
								type: "password",
								placeholder: "At least 8 characters",
								value: password,
								onChange: (e) => handlePasswordChange(e.target.value),
								required: true,
								disabled: loading,
								className: `input-glow ${passwordError ? "border-destructive focus-visible:ring-destructive" : ""}`
							}),
							passwordError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive mt-1 font-medium",
								children: passwordError
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						className: "w-full shadow-glow btn-shine",
						disabled: loading,
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Continue"]
					})
				]
			})
		]
	});
}
//#endregion
export { RegisterPage as component };

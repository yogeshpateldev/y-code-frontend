import { i as __toESM } from "../_runtime.mjs";
import { t as apiFetch } from "./auth-BmoC5qFW.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-BpE9Czok.mjs";
import { t as Input } from "./input-NvmijQlt.mjs";
import { F as LoaderCircle, vt as ArrowLeft } from "../_libs/lucide-react.mjs";
import { f as Link, p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-AutfcB-T.mjs";
import { t as AuthLayout } from "./auth-layout-C7XkyVhN.mjs";
import { i as InputOTPSlot, n as InputOTPGroup, r as InputOTPSeparator, t as InputOTP } from "./input-otp-BBVIDnBm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/forgot-password-IFJnsSps.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ForgotPage() {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [otp, setOtp] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)(1);
	const [loading, setLoading] = (0, import_react.useState)(false);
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
	const handleRequestOtp = async (e) => {
		e.preventDefault();
		if (loading) return;
		if (!emailRegex.test(email)) {
			setEmailError("Please enter a valid email address.");
			toast.error("Please enter a valid email address.");
			return;
		}
		setLoading(true);
		try {
			const response = await apiFetch("/auth/forgot-password", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email })
			});
			const data = await response.json();
			if (response.ok && data.success) {
				toast.success("Verification code sent to your email!");
				if (data.otp) toast.info(`[Dev Mode] Verification Code: ${data.otp}`, { duration: 12e3 });
				setStep(2);
			} else toast.error(data.error || "Failed to send reset code.");
		} catch (err) {
			toast.error("Failed to connect to authentication server.");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};
	const handleResetPassword = async (e) => {
		e.preventDefault();
		if (loading) return;
		if (otp.length < 6) {
			toast.error("Please enter a valid 6-digit verification code.");
			return;
		}
		if (password.length < 8) {
			setPasswordError("Password must be at least 8 characters long.");
			toast.error("Password must be at least 8 characters long.");
			return;
		}
		setLoading(true);
		try {
			const response = await apiFetch("/auth/reset-password", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email,
					otp,
					password
				})
			});
			const data = await response.json();
			if (response.ok && data.success) {
				toast.success("Password has been reset successfully! Please sign in.");
				navigate({ to: "/login" });
			} else toast.error(data.error || "Password reset failed. Please check the code.");
		} catch (err) {
			toast.error("Failed to connect to authentication server.");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};
	if (step === 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		title: "Reset your password",
		subtitle: `Enter the 6-digit verification code sent to ${email} and your new password.`,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setStep(1),
			className: "text-primary hover:underline font-semibold flex items-center justify-center gap-1.5 mx-auto cursor-pointer",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Edit email"]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-4",
			onSubmit: handleResetPassword,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "otp-input",
						className: "text-muted-foreground text-xs font-semibold uppercase tracking-wider",
						children: "Verification Code"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputOTP, {
						id: "otp-input",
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "new-password",
							children: "New Password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "new-password",
							type: "password",
							placeholder: "At least 8 characters",
							value: password,
							onChange: (e) => handlePasswordChange(e.target.value),
							required: true,
							disabled: loading,
							className: passwordError ? "border-destructive focus-visible:ring-destructive" : ""
						}),
						passwordError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive mt-1 font-medium",
							children: passwordError
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "w-full shadow-glow",
					disabled: loading || otp.length < 6,
					children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Reset Password"]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		title: "Reset your password",
		subtitle: "We'll send a 6-digit verification code to your email.",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Remembered it? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/login",
			className: "text-primary hover:underline",
			children: "Sign in"
		})] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-4",
			onSubmit: handleRequestOtp,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "email",
						children: "Email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "email",
						type: "email",
						placeholder: "you@company.com",
						value: email,
						onChange: (e) => handleEmailChange(e.target.value),
						required: true,
						disabled: loading,
						className: emailError ? "border-destructive focus-visible:ring-destructive" : ""
					}),
					emailError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-destructive mt-1 font-medium",
						children: emailError
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				className: "w-full shadow-glow",
				disabled: loading,
				children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Send verification code"]
			})]
		})
	});
}
//#endregion
export { ForgotPage as component };

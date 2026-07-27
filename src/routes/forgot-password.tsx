import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth-layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";
import { apiFetch } from "@/lib/auth";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — YCode" }, { name: "description", content: "Reset your YCode password." }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);

  // Validation states
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (val && !emailRegex.test(val)) {
      setEmailError("Please enter a valid email address.");
    } else {
      setEmailError("");
    }
  };

  const handlePasswordChange = (val: string) => {
    setPassword(val);
    if (val && val.length < 8) {
      setPasswordError("Password must be at least 8 characters long.");
    } else {
      setPasswordError("");
    }
  };

  const handleRequestOtp = async (e: React.FormEvent) => {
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
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        toast.success("Verification code sent to your email!");
        if (data.otp) {
          toast.info(`[Dev Mode] Verification Code: ${data.otp}`, { duration: 12000 });
        }
        setStep(2);
      } else {
        toast.error(data.error || "Failed to send reset code.");
      }
    } catch (err: any) {
      toast.error("Failed to connect to authentication server.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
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
        body: JSON.stringify({ email, otp, password }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        toast.success("Password has been reset successfully! Please sign in.");
        navigate({ to: "/login" });
      } else {
        toast.error(data.error || "Password reset failed. Please check the code.");
      }
    } catch (err: any) {
      toast.error("Failed to connect to authentication server.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (step === 2) {
    return (
      <AuthLayout
        title="Reset your password"
        subtitle={`Enter the 6-digit verification code sent to ${email} and your new password.`}
        footer={<button type="button" onClick={() => setStep(1)} className="text-primary hover:underline font-semibold flex items-center justify-center gap-1.5 mx-auto cursor-pointer"><ArrowLeft className="h-4 w-4" /> Edit email</button>}
      >
        <form className="space-y-4" onSubmit={handleResetPassword}>
          <div className="flex flex-col items-center space-y-3">
            <Label htmlFor="otp-input" className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Verification Code</Label>
            <InputOTP
              id="otp-input"
              maxLength={6}
              value={otp}
              onChange={(val) => setOtp(val)}
              disabled={loading}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="new-password">New Password</Label>
            <Input
              id="new-password"
              type="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              required
              disabled={loading}
              className={passwordError ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {passwordError && (
              <p className="text-xs text-destructive mt-1 font-medium">{passwordError}</p>
            )}
          </div>

          <Button type="submit" className="w-full shadow-glow" disabled={loading || otp.length < 6}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Reset Password
          </Button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="We'll send a 6-digit verification code to your email."
      footer={<>Remembered it? <Link to="/login" className="text-primary hover:underline">Sign in</Link></>}
    >
      <form className="space-y-4" onSubmit={handleRequestOtp}>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            required
            disabled={loading}
            className={emailError ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {emailError && (
            <p className="text-xs text-destructive mt-1 font-medium">{emailError}</p>
          )}
        </div>
        <Button type="submit" className="w-full shadow-glow" disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Send verification code
        </Button>
      </form>
    </AuthLayout>
  );
}

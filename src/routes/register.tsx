import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth-layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Github, Loader2, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { setToken, setUser, apiFetch, getApiUrl } from "@/lib/auth";
import { toast } from "sonner";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — YCode" }, { name: "description", content: "Create a YCode account to start indexing repositories." }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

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

  const handleSendOtp = async (e: React.FormEvent) => {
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
        toast.error(data.error || "Failed to send verification code.");
      }
    } catch (err: any) {
      toast.error("Failed to connect to authentication server.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndRegister = async (e: React.FormEvent) => {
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
        body: JSON.stringify({ name, email, password, otp }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setToken(data.token);
        setUser(data.user);
        toast.success(`Welcome to YCode, ${data.user.name}!`);
        navigate({ to: "/app" });
      } else {
        toast.error(data.error || "Verification failed. Please check the code.");
      }
    } catch (err: any) {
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
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        toast.success("A new verification code has been sent!");
        if (data.otp) {
          toast.info(`[Dev Mode] New Code: ${data.otp}`, { duration: 12000 });
        }
      } else {
        toast.error(data.error || "Failed to resend code.");
      }
    } catch (err: any) {
      toast.error("Error connecting to server.");
    } finally {
      setResending(false);
    }
  };

  if (step === 2) {
    return (
      <AuthLayout
        title="Verify your email"
        subtitle={`We've sent a 6-digit verification code to ${email}.`}
        footer={<button onClick={() => setStep(1)} className="text-primary hover:underline font-semibold flex items-center justify-center gap-1.5 mx-auto cursor-pointer"><ArrowLeft className="h-4 w-4" /> Edit email or password</button>}
      >
        <form className="space-y-6" onSubmit={handleVerifyAndRegister}>
          <div className="flex flex-col items-center space-y-3.5">
            <Label htmlFor="otp-input" className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">Verification Code</Label>
            <InputOTP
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
          
          <Button type="submit" className="w-full shadow-glow btn-shine" disabled={loading || otp.length < 6}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Verify & Create Account
          </Button>
          
          <div className="text-center text-xs">
            <span className="text-muted-foreground">Didn't receive the code? </span>
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={resending}
              className="text-primary hover:underline font-bold disabled:opacity-50 cursor-pointer"
            >
              {resending ? "Resending..." : "Resend code"}
            </button>
          </div>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start indexing your first repository in seconds."
      footer={<>Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link></>}
    >
      <Button 
        type="button"
        variant="outline" 
        className="w-full btn-shine" 
        disabled={loading}
        onClick={() => { window.location.href = getApiUrl("/auth/github?action=register"); }}
      >
        <Github className="mr-2 h-4 w-4" /> Continue with GitHub
      </Button>
      <div className="relative py-2 text-center text-xs text-muted-foreground">
        <span className="relative z-10 bg-card px-3">or</span>
        <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
      </div>
      <form className="space-y-4" onSubmit={handleSendOtp}>
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input 
            id="name" 
            placeholder="Ada Lovelace" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required 
            disabled={loading}
            className="input-glow"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Work email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="you@company.com" 
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            required 
            disabled={loading}
            className={`input-glow ${emailError ? "border-destructive focus-visible:ring-destructive" : ""}`}
          />
          {emailError && (
            <p className="text-xs text-destructive mt-1 font-medium">{emailError}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input 
            id="password" 
            type="password" 
            placeholder="At least 8 characters" 
            value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
            required 
            disabled={loading}
            className={`input-glow ${passwordError ? "border-destructive focus-visible:ring-destructive" : ""}`}
          />
          {passwordError && (
            <p className="text-xs text-destructive mt-1 font-medium">{passwordError}</p>
          )}
        </div>
        <Button type="submit" className="w-full shadow-glow btn-shine" disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Continue
        </Button>
      </form>
    </AuthLayout>
  );
}

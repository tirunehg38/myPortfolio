import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import { useAdminLogin, useAdminSession } from "../hooks/useAdminAuth";

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: existingAdmin, isLoading: checkingSession } = useAdminSession();
  const loginMutation = useAdminLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const redirectTo = location.state?.from || "/admin/dashboard";

  if (!checkingSession && existingAdmin) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setFormError("Please enter both your email address and password.");
      return;
    }

    try {
      await loginMutation.mutateAsync({ email: trimmedEmail, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setFormError(
        err?.message || "Unable to sign in. Please verify your credentials."
      );
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#17161e] px-4 py-12 text-[#f5f5f8]">
      {/* Subtle ambient glow matching portfolio theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(248,212,154,0.09)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-[#b4b3c0] transition-colors hover:text-[#f8d49a]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Public Portfolio</span>
        </Link>

        <div className="rounded-3xl border border-white/10 bg-[#201f29]/95 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-9">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#f8d49a]/35 bg-[#f8d49a]/12 text-[#f8d49a]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d9a49c]">
                Private CMS
              </p>
              <h1 className="text-xl font-extrabold tracking-tight text-[#f5f5f8]">
                Admin Sign In
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#a8a7b5]">
            Sign in with your administrator credentials to manage portfolio
            projects, skills, journey milestones, and site settings.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
              >
                Admin Email
              </label>
              <div className="relative mt-2">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8999]" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#17161e] py-3 pl-10 pr-4 text-sm text-[#f5f5f8] placeholder-[#6f6e80] focus:border-[#f8d49a]/60 focus:outline-none focus:ring-1 focus:ring-[#f8d49a]/40"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b4b3c0]"
              >
                Password
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8999]" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/10 bg-[#17161e] py-3 pl-10 pr-11 text-sm text-[#f5f5f8] placeholder-[#6f6e80] focus:border-[#f8d49a]/60 focus:outline-none focus:ring-1 focus:ring-[#f8d49a]/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#8a8999] hover:text-[#f8d49a]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-[#e06c5a]/35 bg-[#e06c5a]/10 px-4 py-2.5 text-xs font-medium text-[#ea8a7b]"
              >
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f8d49a] px-5 py-3 text-sm font-bold text-[#17161e] shadow-[0_10px_28px_rgba(248,212,154,0.22)] transition-all hover:bg-[#fbe0b3] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loginMutation.isPending ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

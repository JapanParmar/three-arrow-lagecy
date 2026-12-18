"use client";

import { AlertCircle, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your admin email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to sign in. Please verify your credentials.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error communicating with authentication server.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="craft-shell max-w-md mx-auto py-12">
      <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 sm:p-9 shadow-[var(--shadow-xl)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#9bd8a9]/45 px-3.5 py-1 text-xs font-semibold text-[#030302]">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Authorized Personnel Only</span>
        </div>

        <h1 className="mt-4 font-serif-display text-3xl font-medium tracking-tight text-[#030302]">
          Admin Sign In
        </h1>
        <p className="mt-2 text-sm text-[#41413f]">
          Sign in to manage dynamic FAQs, IPO listings, client testimonials, and lead notifications.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-[14px] border border-[#ff4500]/35 bg-[#ff4500]/10 px-4 py-3 text-sm text-[#030302]"
          >
            <AlertCircle className="w-4 h-4 text-[#ff4500] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#030302] mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-[#41413f] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@threearrowlegacy.com"
                required
                className="w-full rounded-[14px] pl-10 pr-4 py-3 bg-[#f7f7f7] border border-[#e1e1e1] text-sm text-[#030302] focus:bg-[#ffffff] focus:border-[#030302] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-[#030302] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[#41413f] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-[14px] pl-10 pr-4 py-3 bg-[#f7f7f7] border border-[#e1e1e1] text-sm text-[#030302] focus:bg-[#ffffff] focus:border-[#030302] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-6 py-3.5 text-sm font-semibold hover:bg-[#41413f] disabled:opacity-60 craft-transition cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            <span>{submitting ? "Verifying Credentials..." : "Sign In to Admin Panel"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

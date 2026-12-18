"use client";

import { ArrowRight, CheckCircle2, Loader2, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { validateAndNormalizeMobile } from "@/lib/phone";

export function HeroPhoneCallback() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const check = validateAndNormalizeMobile(phone);
    if (!check.valid) {
      setError(check.error);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: check.normalized, source: "hero_callback" }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to register your mobile number right now.");
        return;
      }

      setSuccessMsg(
        json.message ||
          "Thank you! Your number has been saved. Redirecting to open your Demat account..."
      );
      setPhone("");

      const targetUrl: string = json.redirectUrl || "/open-account";
      window.setTimeout(() => {
        if (targetUrl.startsWith("/")) {
          router.push(targetUrl);
        } else {
          window.location.assign(targetUrl);
        }
      }, 900);
    } catch {
      setError("Network error submitting your mobile number. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-7 max-w-md mx-auto">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#ffffff] border border-[#e1e1e1] p-1.5 pl-3.5 sm:pl-4 shadow-[var(--shadow-xl)] focus-within:border-[#030302] craft-transition"
      >
        <Phone className="w-4 h-4 text-[#41413f] shrink-0" aria-hidden="true" />
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (error) setError("");
            if (successMsg) setSuccessMsg("");
          }}
          placeholder="Enter mobile number"
          aria-label="Enter your mobile number"
          disabled={submitting}
          className="flex-1 min-w-0 bg-transparent py-2 text-[16px] text-[#030302] placeholder:text-[#bebbba] focus:outline-none"
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#030302] text-[#ffffff] px-4 sm:px-6 py-2.5 text-sm font-semibold hover:bg-[#41413f] hover:shadow-[var(--shadow-sm)] disabled:opacity-60 craft-transition cursor-pointer shrink-0 min-h-[40px]"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <>
              <span>Go</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-[#ff4500]">
          {error}
        </p>
      )}
      {successMsg && (
        <p
          role="status"
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#9bd8a9]/45 px-3.5 py-1.5 text-xs font-semibold text-[#030302]"
        >
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{successMsg}</span>
        </p>
      )}
    </div>
  );
}

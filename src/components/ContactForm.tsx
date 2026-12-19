"use client";

import confetti from "canvas-confetti";
import { CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { financialServices } from "@/data/services";
import { prefersReducedMotion } from "@/lib/motion";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const initialPhone = searchParams.get("phone") || "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState(initialPhone);
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService || "Wealth Management");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (initialPhone) {
      setPhone(initialPhone);
    }
  }, [initialPhone]);

  const serviceOptions = [
    ...financialServices.map((s) => s.title),
    "Account Opening (INDIVIDUAL)",
    "Account Opening (JOINT / FAMILY)",
    "Account Opening (HUF & CORPORATE)",
    "Account Opening (NRI)",
    "General Financial Advisory",
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setServerError("");
    setSuccessMessage("");

    const clientErrors: Record<string, string> = {};
    if (name.trim().length < 2) clientErrors.name = "Please enter your full name.";
    if (!/^[+\d\s()-]{8,18}$/.test(phone.trim()))
      clientErrors.phone = "Please enter a valid 10+ digit phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      clientErrors.email = "Please enter a valid email address.";
    if (!service) clientErrors.service = "Please select a service.";
    if (message.trim().length < 10)
      clientErrors.message = "Please describe your requirement (at least 10 characters).";
    if (!consent)
      clientErrors.consent = "Please accept the privacy consent to submit your enquiry.";

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, service, message, consent }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setServerError(json.error || "Please review the highlighted fields.");
        return;
      }

      setSuccessMessage(json.message);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setConsent(false);
      if (!prefersReducedMotion() && typeof window !== "undefined") {
        confetti({
          particleCount: 42,
          spread: 65,
          origin: { y: 0.65 },
          colors: ["#9bd8a9", "#fde99b", "#0087ff", "#9ed4ef"],
          disableForReducedMotion: true,
        });
      }
    } catch {
      setServerError("Network error submitting your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-[14px] px-4 py-3 bg-[#f7f7f7] border border-[#e1e1e1] text-[#030302] text-base placeholder:text-[#bebbba] focus:bg-[#ffffff] focus:border-[#030302] focus:shadow-[0_0_0_4px_rgba(253,233,155,0.45)] focus:outline-none craft-transition";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AnimatePresence mode="wait">
        {successMessage && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            role="status"
            className="rounded-[16px] bg-[#9bd8a9]/35 border border-[#9bd8a9] p-4 text-sm text-[#030302] flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-[#030302] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Enquiry Submitted</p>
              <p className="mt-1 text-[#41413f]">{successMessage}</p>
            </div>
          </motion.div>
        )}

        {serverError && (
          <motion.div
            key="error"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="alert"
            className="rounded-[14px] border border-[#ff4500]/50 bg-[#ff4500]/10 p-3.5 text-sm text-[#ff4500] font-medium"
          >
            {serverError}
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-[#030302] mb-1.5">
          Full Name *
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className={inputClass}
          required
        />
        {errors.name && <p className="mt-1 text-xs font-medium text-[#ff4500]">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-[#030302] mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={inputClass}
            required
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-[#ff4500]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#030302] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className={inputClass}
            required
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-[#ff4500]">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-service"
          className="block text-sm font-medium text-[#030302] mb-1.5"
        >
          Service Interested In *
        </label>
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={inputClass}
        >
          {!serviceOptions.includes(service) && service && (
            <option value={service}>{service}</option>
          )}
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-1 text-xs font-medium text-[#ff4500]">{errors.service}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#030302] mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your investment goals, Demat query, or preferred callback time..."
          className={inputClass}
          required
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-[#ff4500]">{errors.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded accent-[#030302]"
          />
          <span className="text-xs leading-5 text-[#41413f]">
            I authorise Three Arrow Legacy to contact me via phone, WhatsApp, or email regarding my
            enquiry in accordance with the{" "}
            <Link
              href="/regulatory#privacy-policy"
              className="text-[#030302] font-semibold underline"
            >
              Privacy Policy
            </Link>
            . (Do not submit PAN, Aadhaar, or passwords here.)
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs font-medium text-[#ff4500]">{errors.consent}</p>
        )}
      </div>

      <Magnetic strength={0.14} className="w-full" cursorLabel="Send →">
        <button
          type="submit"
          disabled={submitting}
          className="tal-magnetic-btn w-full rounded-full py-3.5 px-6 bg-[#030302] text-[#ffffff] font-medium text-base hover:bg-[#41413f] hover:shadow-[var(--shadow-md)] active:scale-[0.99] craft-transition cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin relative z-10" />
              <span className="relative z-10">Submitting Enquiry...</span>
            </>
          ) : (
            <span className="relative z-10">Send Advisory Enquiry →</span>
          )}
        </button>
      </Magnetic>
    </form>
  );
}

"use client";

import confetti from "canvas-confetti";
import { Check, FileText, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { DematActionButton } from "@/components/DematActionButton";
import { prefersReducedMotion } from "@/lib/motion";

const KYC_DOCS = [
  "PAN Card (mandatory for all capital market accounts)",
  "Aadhaar Card (linked to mobile number for Aadhaar e-Sign)",
  "Bank Proof (Cancelled personalised cheque or latest bank statement)",
  "Passport-size Photograph & Scanned Signature on white paper",
  "Income Proof (ITR / Form 16 / 6-month bank statement — required only for F&O / Derivatives activation)",
  "Nominee Details (recommended under SEBI nomination norms)",
];

export function KycChecklistInteractive() {
  const [checked, setChecked] = useState<number[]>([]);

  const toggle = (idx: number) => {
    setChecked((prev) => {
      const exists = prev.includes(idx);
      const next = exists ? prev.filter((i) => i !== idx) : [...prev, idx];
      if (!exists && next.length === KYC_DOCS.length && !prefersReducedMotion()) {
        confetti({
          particleCount: 36,
          spread: 60,
          origin: { y: 0.7 },
          colors: ["#9bd8a9", "#fde99b", "#0087ff"],
          disableForReducedMotion: true,
        });
      }
      return next;
    });
  };

  const pct = Math.round((checked.length / KYC_DOCS.length) * 100);

  return (
    <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-8 shadow-[var(--shadow-xl)]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#0087ff]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
            Interactive Readiness Checklist
          </span>
        </div>
        <span className="rounded-full bg-[#fde99b]/70 px-2.5 py-0.5 text-[11px] font-bold text-[#030302]">
          {checked.length}/{KYC_DOCS.length} Ready
        </span>
      </div>

      <h2 className="mt-2 craft-heading-sm text-[#030302]">Individual KYC Checklist</h2>

      {/* Live animated progress bar */}
      <div className="mt-4 h-2 w-full rounded-full bg-[#efefef] overflow-hidden">
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className={`h-full rounded-full ${
            pct === 100 ? "bg-[#0b6e27]" : "bg-[#0087ff]"
          }`}
        />
      </div>

      <ul className="mt-5 space-y-2.5 text-sm text-[#41413f]">
        {KYC_DOCS.map((doc, idx) => {
          const isChecked = checked.includes(idx);
          return (
            <li key={doc}>
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-pressed={isChecked}
                className={`w-full text-left rounded-[12px] border p-2.5 flex items-start gap-2.5 craft-transition cursor-pointer ${
                  isChecked
                    ? "bg-[#9bd8a9]/20 border-[#9bd8a9] text-[#030302]"
                    : "bg-transparent border-transparent hover:bg-[#f7f7f7]"
                }`}
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded-[5px] border flex items-center justify-center shrink-0 craft-transition ${
                    isChecked
                      ? "bg-[#030302] border-[#030302] text-[#ffffff]"
                      : "border-[#bebbba] bg-[#ffffff]"
                  }`}
                >
                  {isChecked ? (
                    <Check className="w-3 h-3" strokeWidth={2.75} />
                  ) : (
                    <ShieldCheck className="w-3 h-3 text-[#41413f]/50" />
                  )}
                </span>
                <span className={isChecked ? "font-medium text-[#030302]" : ""}>{doc}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 pt-5 border-t border-[#efefef] space-y-3">
        <DematActionButton
          label={pct === 100 ? "All Docs Ready — Proceed!" : "Proceed to Open Account"}
          variant="pill"
          celebrate
          className="w-full"
          redirectOnlyIfConfigured
        />
        <Link
          href="/downloads"
          className="block text-center text-xs font-semibold text-[#0087ff] hover:underline"
        >
          Download Offline KYC &amp; Account Forms →
        </Link>
      </div>
    </div>
  );
}

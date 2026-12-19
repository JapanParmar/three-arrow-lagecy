"use client";

import confetti from "canvas-confetti";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { siteConfig } from "@/config/siteConfig";
import { prefersReducedMotion } from "@/lib/motion";

interface DematActionButtonProps {
  label?: string;
  variant?: "pill" | "ghost" | "soft" | "gold" | "navy" | "outline" | "header" | "lime" | "forest";
  className?: string;
  redirectOnlyIfConfigured?: boolean;
  celebrate?: boolean;
}

function triggerMicroConfetti(e: React.MouseEvent<HTMLElement>) {
  if (prefersReducedMotion() || typeof window === "undefined") return;
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (rect.left + rect.width / 2) / window.innerWidth;
  const y = (rect.top + rect.height / 2) / window.innerHeight;
  confetti({
    particleCount: 24,
    spread: 52,
    startVelocity: 24,
    scalar: 0.72,
    ticks: 90,
    origin: { x, y },
    colors: ["#fde99b", "#9bd8a9", "#9ed4ef", "#0087ff"],
    disableForReducedMotion: true,
  });
}

export function DematActionButton({
  label = "Open Demat Account",
  variant = "pill",
  className = "",
  redirectOnlyIfConfigured = false,
  celebrate = false,
}: DematActionButtonProps) {
  const [showNotice, setShowNotice] = useState(false);
  const officialUrl = siteConfig.urls.accountOpeningUrl;

  const baseStyles =
    variant === "ghost" || variant === "outline"
      ? "tal-magnetic-btn group inline-flex items-center justify-center gap-2 rounded-[14px] px-7 py-3.5 text-[15px] font-medium bg-transparent text-[#030302] border border-[#e1e1e1] hover:bg-[#ffffff] hover:shadow-[var(--shadow-sm)] active:scale-[0.98] craft-transition cursor-pointer"
      : variant === "header"
      ? "tal-magnetic-btn group inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold bg-[#030302] text-[#ffffff] hover:bg-[#41413f] hover:shadow-[var(--shadow-md)] active:scale-[0.97] craft-transition cursor-pointer whitespace-nowrap"
      : variant === "soft" || variant === "gold" || variant === "lime"
      ? "tal-magnetic-btn group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold bg-[#fde99b] text-[#030302] hover:bg-[#9bd8a9] hover:shadow-[var(--shadow-md)] active:scale-[0.98] craft-transition cursor-pointer"
      : "tal-magnetic-btn group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium bg-[#030302] text-[#ffffff] hover:bg-[#41413f] hover:shadow-[var(--shadow-md)] active:scale-[0.98] craft-transition cursor-pointer";

  const iconMotion = (
    <ArrowUpRight
      className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  );

  if (officialUrl) {
    return (
      <Magnetic strength={variant === "header" ? 0.18 : 0.28} cursorLabel={variant === "header" ? undefined : "Open ↗"}>
        <a
          href={officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={celebrate ? triggerMicroConfetti : undefined}
          className={`${baseStyles} ${className}`}
        >
          <span className="relative z-10">{label}</span>
          <ExternalLink
            className="w-4 h-4 shrink-0 relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </Magnetic>
    );
  }

  if (!redirectOnlyIfConfigured) {
    return (
      <Magnetic strength={variant === "header" ? 0.18 : 0.28} cursorLabel={variant === "header" ? undefined : "Start ↗"}>
        <Link
          href="/open-account"
          onClick={celebrate ? triggerMicroConfetti : undefined}
          className={`${baseStyles} ${className}`}
        >
          <span className="relative z-10">{label}</span>
          <span className="relative z-10 inline-flex">{iconMotion}</span>
        </Link>
      </Magnetic>
    );
  }

  return (
    <>
      <Magnetic strength={0.28} cursorLabel="Start ↗">
        <button
          type="button"
          onClick={(e) => {
            if (celebrate) triggerMicroConfetti(e);
            setShowNotice(true);
          }}
          className={`${baseStyles} ${className}`}
        >
          <span className="relative z-10">{label}</span>
          <span className="relative z-10 inline-flex">{iconMotion}</span>
        </button>
      </Magnetic>

      <AnimatePresence>
        {showNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowNotice(false);
            }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-[#030302]/45 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demat-portal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-5 sm:p-6 md:p-8 text-[#41413f] shadow-[var(--shadow-xl)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#efefef] pb-4">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#9bd8a9]/45 px-3 py-1 text-[12px] font-medium text-[#030302]">
                    Nuvama Wealth – Franchise Onboarding
                  </span>
                  <h3
                    id="demat-portal-modal-title"
                    className="mt-2.5 text-xl font-semibold text-[#030302]"
                  >
                    Official Demat Link Configuration
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotice(false)}
                  aria-label="Close onboarding notice"
                  className="w-9 h-9 rounded-full border border-[#e1e1e1] bg-[#f7f7f7] flex items-center justify-center hover:bg-[#efefef] craft-transition cursor-pointer"
                >
                  <X className="w-4 h-4 text-[#030302]" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-6 text-[#41413f]">
                <p>
                  The direct franchise Demat onboarding URL (
                  <code className="rounded-[8px] bg-[#fff3e7] border border-[#e1e1e1] px-1.5 py-0.5 text-xs text-[#030302]">
                    NEXT_PUBLIC_DEMAT_ACCOUNT_URL
                  </code>
                  ) has not been configured yet.
                </p>
                <p>
                  For security and SEBI KYC compliance, Three Arrow Legacy does not collect PAN,
                  Aadhaar, or banking credentials directly on unverified forms. You can request
                  assisted onboarding from our team right away.
                </p>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact?service=Demat+Accounts"
                  onClick={() => setShowNotice(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 bg-[#030302] text-[#ffffff] text-sm font-medium hover:bg-[#41413f] hover:shadow-[var(--shadow-md)] craft-transition"
                >
                  Request Assisted Onboarding
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={siteConfig.urls.officialPartnerPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[14px] px-5 py-3 border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] text-sm font-medium hover:bg-[#efefef] craft-transition"
                >
                  Visit Nuvama Wealth
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

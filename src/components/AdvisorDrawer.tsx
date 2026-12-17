"use client";

import { ArrowUpRight, MessageSquare, PhoneCall, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/siteConfig";

interface AdvisorDrawerProps {
  open: boolean;
  onClose: () => void;
}

const quickAnswers = [
  {
    q: "How do I open a Demat account?",
    a: "Visit our Open Account page to review the 4-step process and document checklist, or connect with our onboarding desk for assisted 2-in-1 Nuvama Wealth franchise KYC.",
    href: "/open-account",
    cta: "Go to Open Account",
  },
  {
    q: "What is Three Arrows Legacy's relationship with Nuvama Wealth?",
    a: "Three Arrows Legacy is an associated franchise partner of Nuvama Wealth, combining institutional market & custody infrastructure with dedicated local wealth advisory.",
    href: "/about",
    cta: "Read About Us",
  },
  {
    q: "Where can I check Open & Upcoming IPOs?",
    a: "Explore our IPO Centre for live Mainboard & SME issue status, UPI/ASBA guidance, and official NSE/BSE issue portals.",
    href: "/ipo-centre",
    cta: "Open IPO Centre",
  },
];

export function AdvisorDrawer({ open, onClose }: AdvisorDrawerProps) {
  const [tab, setTab] = useState<"guide" | "links" | "callback">("guide");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[260] flex justify-end bg-[#030302]/35 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Three Arrows Legacy Advisor Desk"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full max-w-[430px] flex-col bg-[#fff3e7] text-[#41413f] shadow-[var(--shadow-xl)] border-l border-[#e1e1e1]"
          >
            <div className="flex items-center justify-between border-b border-[#e1e1e1] bg-[#ffffff] px-6 h-[72px]">
              <div>
                <p className="text-[12px] font-medium text-[#41413f]">Three Arrows Legacy</p>
                <p className="text-base font-bold text-[#030302]">Advisor Quick Desk</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Advisor Quick Desk"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e1e1e1] bg-[#f7f7f7] text-[#030302] hover:bg-[#efefef] craft-transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 py-3.5 border-b border-[#e1e1e1] bg-[#ffffff]/60">
              <div className="grid grid-cols-3 rounded-full bg-[#efefef] p-1 gap-1">
                {(
                  [
                    { id: "guide", label: "Quick Help" },
                    { id: "links", label: "Key Pages" },
                    { id: "callback", label: "Connect" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    aria-selected={tab === item.id}
                    className={`relative py-2 rounded-full text-[13px] font-medium craft-transition cursor-pointer ${
                      tab === item.id
                        ? "text-[#ffffff]"
                        : "text-[#41413f] hover:text-[#030302]"
                    }`}
                  >
                    {tab === item.id && (
                      <motion.span
                        layoutId="advisorDrawerTab"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#030302] shadow-[var(--shadow-subtle)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <AnimatePresence mode="wait">
                {tab === "guide" && (
                  <motion.div
                    key="guide"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3.5"
                  >
                    {quickAnswers.map((item, idx) => (
                      <div
                        key={item.q}
                        className="rounded-[16px] border border-[#e1e1e1] p-5 bg-[#ffffff] shadow-[var(--shadow-md-2)]"
                      >
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#030302] mb-2 ${
                            idx === 0
                              ? "bg-[#9bd8a9]/55"
                              : idx === 1
                              ? "bg-[#fde99b]/70"
                              : "bg-[#b8caf5]/65"
                          }`}
                        >
                          Note 0{idx + 1}
                        </span>
                        <h4 className="text-[15px] font-bold text-[#030302] leading-snug">
                          {item.q}
                        </h4>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#41413f]">{item.a}</p>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0087ff] hover:underline underline-offset-4"
                        >
                          {item.cta}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </motion.div>
                )}

                {tab === "links" && (
                  <motion.div
                    key="links"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-[16px] border border-[#e1e1e1] bg-[#ffffff] shadow-[var(--shadow-md-2)] divide-y divide-[#efefef] overflow-hidden"
                  >
                    {[
                      { label: "All 12 Financial Services", href: "/services" },
                      { label: "IPO Centre (Open / Upcoming / Closed)", href: "/ipo-centre" },
                      { label: "Open Demat & Trading Account", href: "/open-account" },
                      { label: "Pricing & Brokerage Schedule", href: "/pricing", hidden: true },
                      { label: "Downloads & KYC Forms", href: "/downloads" },
                      { label: "FAQs & Investor Guide", href: "/faqs" },
                      { label: "Regulatory & Investor Charter", href: "/regulatory" },
                    ]
                      .filter((link) => !("hidden" in link && link.hidden))
                      .map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#030302] hover:bg-[#fff3e7] craft-transition"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#41413f]" />
                      </Link>
                    ))}
                  </motion.div>
                )}

                {tab === "callback" && (
                  <motion.div
                    key="callback"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="rounded-[16px] bg-[#fde99b]/60 border border-[#e1e1e1] p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#030302]">
                        Direct Advisory Desk
                      </p>
                      <p className="mt-1.5 text-sm text-[#41413f] leading-relaxed">
                        Speak with our team for Demat onboarding, mutual fund reviews, IPO guidance,
                        or PMS/AIF enquiries.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {siteConfig.contact.phoneConfigured ? (
                        <a
                          href={siteConfig.contact.phoneHref}
                          className="flex items-center justify-between rounded-[14px] border border-[#e1e1e1] bg-[#ffffff] px-4 py-3.5 text-sm font-medium text-[#030302] hover:shadow-[var(--shadow-sm)] craft-transition"
                        >
                          <span className="flex items-center gap-2.5">
                            <PhoneCall className="w-4 h-4 text-[#0087ff]" />
                            Call {siteConfig.contact.phoneDisplay}
                          </span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <div className="rounded-[14px] border border-dashed border-[#bebbba] bg-[#ffffff] px-4 py-3 text-xs text-[#41413f]">
                          Phone: {siteConfig.contact.phoneDisplay}
                        </div>
                      )}

                      {siteConfig.contact.whatsappConfigured ? (
                        <a
                          href={siteConfig.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-[14px] border border-[#e1e1e1] bg-[#ffffff] px-4 py-3.5 text-sm font-medium text-[#030302] hover:shadow-[var(--shadow-sm)] craft-transition"
                        >
                          <span className="flex items-center gap-2.5">
                            <MessageSquare className="w-4 h-4 text-[#0087ff]" />
                            WhatsApp Desk
                          </span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <div className="rounded-[14px] border border-dashed border-[#bebbba] bg-[#ffffff] px-4 py-3 text-xs text-[#41413f]">
                          WhatsApp: {siteConfig.contact.whatsappDisplay}
                        </div>
                      )}
                    </div>

                    <Link
                      href="/contact"
                      onClick={onClose}
                      className="block w-full text-center rounded-full bg-[#030302] text-[#ffffff] py-3.5 text-sm font-medium hover:bg-[#41413f] hover:shadow-[var(--shadow-md)] craft-transition"
                    >
                      Open Full Enquiry Form
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-[#e1e1e1] bg-[#ffffff] px-6 py-4 flex items-center justify-between">
              <span className="text-xs text-[#41413f]">Nuvama Wealth – Franchise Partner</span>
              <Link
                href="/open-account"
                onClick={onClose}
                className="text-xs font-semibold text-[#030302] hover:text-[#0087ff] underline underline-offset-4"
              >
                Open Account →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

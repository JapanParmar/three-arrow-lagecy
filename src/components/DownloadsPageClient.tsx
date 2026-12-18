"use client";

import { AlertCircle, Download, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { siteConfig, type DownloadResource } from "@/config/siteConfig";

const categories: Array<"All" | DownloadResource["category"]> = [
  "All",
  "Account Opening",
  "KYC Documents",
  "Investor Documents",
  "Advisory & Other",
];

export function DownloadsPageClient() {
  const [selected, setSelected] = useState<"All" | DownloadResource["category"]>("All");

  const items =
    selected === "All"
      ? siteConfig.downloads
      : siteConfig.downloads.filter((d) => d.category === selected);

  return (
    <div className="bg-[#fff3e7]">
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20">
          <HeroEntrance delay={0}>
            <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
              Investor Forms &amp; Documents
            </span>
          </HeroEntrance>
          <HeroEntrance delay={0.08}>
            <h1 className="mt-4 craft-heading-lg text-[#030302]">Downloads &amp; KYC Forms</h1>
          </HeroEntrance>
          <HeroEntrance delay={0.16}>
            <p className="mt-4 text-[18px] leading-relaxed text-[#41413f] max-w-2xl">
              Access approved account opening booklets, CKYC/KRA modification forms, SEBI Investor
              Charter documents, and risk disclosures—plus pre-onboarding checklist guidance.
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.24}>
            <div
              className="mt-8 grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-1.5 rounded-[18px] sm:rounded-full bg-[#ffffff]/90 border border-[#e1e1e1] p-1.5 shadow-[var(--shadow-sm)] w-full sm:w-auto"
              role="tablist"
              aria-label="Download Categories"
            >
              {categories.map((cat) => {
                const isSelected = selected === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelected(cat)}
                    className={`relative rounded-[12px] sm:rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-center craft-transition cursor-pointer ${
                      isSelected
                        ? "text-[#ffffff]"
                        : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="downloadsTabPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-[12px] sm:rounded-full bg-[#030302]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      <section className="py-16 md:py-24">
        <div className="craft-shell space-y-6">
          <Reveal>
            <div className="rounded-[16px] border border-[#e1e1e1] bg-[#fde99b]/70 p-4 md:p-5 flex items-start gap-3 shadow-[var(--shadow-sm)]">
              <AlertCircle className="w-5 h-5 text-[#030302] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-[#030302]">
                <strong>Official Documentation:</strong> Only verified principal-approved KYC
                booklets and regulatory charters are distributed. Request any form directly from
                our onboarding desk for immediate digital dispatch or visit{" "}
                <Link href="/open-account" className="underline font-semibold">
                  Open Account
                </Link>{" "}
                for document checklists.
              </p>
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {items.map((doc, idx) => (
                <motion.article
                  key={doc.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 flex flex-col justify-between shadow-[var(--shadow-xl)] craft-transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#efefef]">
                      <span className="rounded-full bg-[#9bd8a9]/45 px-3 py-0.5 text-xs font-semibold text-[#030302]">
                        {doc.category}
                      </span>
                      <span className="text-xs font-medium text-[#41413f]">
                        {doc.fileType} • {doc.fileSize}
                      </span>
                    </div>
                    <div className="mt-4 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-[12px] bg-[#f7f7f7] border border-[#e1e1e1] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-[#030302]" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="font-sans text-lg font-bold text-[#030302]">{doc.title}</h2>
                        <p className="mt-1.5 text-sm leading-6 text-[#41413f]">
                          {doc.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#efefef] flex flex-wrap items-center justify-between gap-3">
                    {doc.fileUrl ? (
                      <a
                        href={doc.fileUrl}
                        download
                        className="inline-flex items-center gap-2 rounded-full bg-[#030302] text-[#ffffff] px-5 py-2.5 text-xs font-medium hover:bg-[#41413f] craft-transition"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    ) : (
                      <>
                        <span className="text-xs text-[#41413f]">{doc.statusNote}</span>
                        <Link
                          href={`/contact?service=${encodeURIComponent(`Document Request: ${doc.title}`)}`}
                          className="inline-flex items-center gap-1.5 rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-2 text-xs font-semibold text-[#030302] hover:bg-[#efefef] craft-transition"
                        >
                          Request Form via Desk →
                        </Link>
                      </>
                    )}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          <Reveal>
            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-9 shadow-[var(--shadow-xl)] grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h2 className="text-lg font-bold text-[#030302]">CKYC &amp; KRA Verification</h2>
                <p className="mt-2 text-sm leading-6 text-[#41413f]">
                  Ensure your name, date of birth, and address match across PAN, Aadhaar, and bank proof before submitting KRA/CKYC modification requests.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#030302]">Nomination Best Practices</h2>
                <p className="mt-2 text-sm leading-6 text-[#41413f]">
                  SEBI encourages registering up to three nominees with clear percentage allocations to simplify future transmission for families.
                </p>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#030302]">Non-Individual Accounts</h2>
                <p className="mt-2 text-sm leading-6 text-[#41413f]">
                  HUF, Partnership, and Corporate mandates require Karta/Partner/Board resolution annexures—our onboarding desk prepares tailored checklists on request.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

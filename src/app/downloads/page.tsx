"use client";

import { AlertCircle, Download, FileText } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { siteConfig, type DownloadResource } from "@/config/siteConfig";

const categories: Array<"All" | DownloadResource["category"]> = [
  "All",
  "Account Opening",
  "KYC Documents",
  "Investor Documents",
  "Advisory & Other",
];

export default function DownloadsPage() {
  const [selected, setSelected] = useState<"All" | DownloadResource["category"]>("All");

  const items =
    selected === "All"
      ? siteConfig.downloads
      : siteConfig.downloads.filter((d) => d.category === selected);

  return (
    <div className="bg-[#fff3e7]">
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20">
          <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
            Investor Forms &amp; Documents
          </span>
          <h1 className="mt-4 craft-heading-lg text-[#030302]">Downloads</h1>
          <p className="mt-4 text-[18px] leading-relaxed text-[#41413f] max-w-2xl">
            Access approved account opening booklets, CKYC/KRA modification forms, SEBI Investor
            Charter documents, and risk disclosures.
          </p>

          <div
            className="mt-8 inline-flex flex-wrap gap-1.5 rounded-full bg-[#ffffff]/90 border border-[#e1e1e1] p-1.5 shadow-[var(--shadow-sm)]"
            role="tablist"
            aria-label="Download Categories"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected === cat}
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium craft-transition cursor-pointer ${
                  selected === cat
                    ? "bg-[#030302] text-[#ffffff]"
                    : "text-[#41413f] hover:bg-[#efefef] hover:text-[#030302]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      <section className="py-16 md:py-24">
        <div className="craft-shell space-y-6">
          <div className="rounded-[16px] border border-[#e1e1e1] bg-[#fde99b]/70 p-4 md:p-5 flex items-start gap-3 shadow-[var(--shadow-sm)]">
            <AlertCircle className="w-5 h-5 text-[#030302] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#030302]">
              <strong>Approved Document Notice:</strong> Only verified principal-approved PDFs
              should be distributed here. Items marked <em>Pending upload</em> await official PDF
              files in{" "}
              <code className="rounded-[6px] bg-[#ffffff] px-1.5 py-0.5 text-xs">
                /public/downloads/
              </code>{" "}
              and configuration in{" "}
              <code className="rounded-[6px] bg-[#ffffff] px-1.5 py-0.5 text-xs">
                src/config/siteConfig.ts
              </code>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((doc) => (
              <article
                key={doc.id}
                className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 md:p-7 flex flex-col justify-between shadow-[var(--shadow-xl)]"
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
                      <FileText className="w-5 h-5 text-[#030302]" />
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
                      <Download className="w-3.5 h-3.5" />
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

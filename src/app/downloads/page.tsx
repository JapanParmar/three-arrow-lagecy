"use client";

import { AlertCircle, Download, FileText } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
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
    <div className="bg-white">
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell">
          <span className="font-mono-micro text-[#174EA6]">INVESTOR FORMS &amp; DOCUMENTS</span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F3A]">
            Downloads
          </h1>
          <p className="mt-4 text-lg leading-7 text-[#525B6C] max-w-2xl">
            Access approved account opening booklets, CKYC/KRA modification forms, SEBI Investor
            Charter documents, and risk disclosures.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Download Categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected === cat}
                onClick={() => setSelected(cat)}
                className={`px-4 py-2 font-mono-micro border tal-transition-micro cursor-pointer ${
                  selected === cat
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-white text-[#252B36] border-[#D6DCE5] hover:border-[#0B1F3A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell space-y-6">
          <div className="border border-[#C9A34A] bg-[#FBF7EC] p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#0B1F3A]">
              <strong>Approved Document Notice:</strong> Only verified principal-approved PDFs
              should be distributed here. Items marked <em>Pending upload</em> await official PDF
              files in <code className="bg-white px-1.5 py-0.5 text-xs">/public/downloads/</code>{" "}
              and configuration in <code className="bg-white px-1.5 py-0.5 text-xs">src/config/siteConfig.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {items.map((doc) => (
              <article
                key={doc.id}
                className="border border-[#D6DCE5] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E7ECF2]">
                    <span className="font-mono-micro text-[#174EA6]">{doc.category}</span>
                    <span className="font-mono-micro text-[#525B6C]">
                      {doc.fileType} • {doc.fileSize}
                    </span>
                  </div>
                  <div className="mt-4 flex items-start gap-3">
                    <FileText className="w-5 h-5 text-[#0B1F3A] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-lg font-semibold text-[#0B1F3A]">{doc.title}</h2>
                      <p className="mt-1.5 text-sm leading-6 text-[#525B6C]">
                        {doc.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E7ECF2] flex flex-wrap items-center justify-between gap-3">
                  {doc.fileUrl ? (
                    <a
                      href={doc.fileUrl}
                      download
                      className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-4 py-2.5 font-mono-micro hover:bg-[#174EA6] tal-transition-micro"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  ) : (
                    <>
                      <span className="text-xs text-[#7A8496]">{doc.statusNote}</span>
                      <Link
                        href={`/contact?service=${encodeURIComponent(`Document Request: ${doc.title}`)}`}
                        className="inline-flex items-center gap-1.5 border border-[#0B1F3A] px-3.5 py-2 font-mono-micro text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white tal-transition-micro"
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

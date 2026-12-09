import type { Metadata } from "next";
import { AlertTriangle, ExternalLink, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { regulatorySections } from "@/data/regulatory";

export const metadata: Metadata = {
  title: "Regulatory Information",
  description:
    "Investor Charter, Grievance Redressal, Regulatory Disclosures, Risk Disclosure, Privacy Policy, and Terms & Conditions for Three Arrow Legacy.",
};

export default function RegulatoryPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#D6DCE5] bg-[#F5F7FA] py-14 md:py-20 bg-hairline-grid">
        <div className="tal-shell">
          <div className="max-w-3xl">
            <span className="font-mono-micro text-[#174EA6]">COMPLIANCE &amp; INVESTOR RIGHTS</span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0B1F3A]">
              Regulatory Information
            </h1>
            <p className="mt-4 text-lg leading-7 text-[#525B6C]">
              Governance disclosures, SEBI Investor Charter framework, grievance escalation
              channels, risk disclosures, and legal policies for Three Arrow Legacy.
            </p>
          </div>
        </div>
      </section>

      {/* Registration Matrix */}
      <section className="py-12 border-b border-[#D6DCE5]">
        <div className="tal-shell">
          <div className="border border-[#0B1F3A] bg-[#0B1F3A] text-white p-6 md:p-8">
            <div className="flex items-center gap-2 text-[#C9A34A]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <span className="font-mono-micro">FRANCHISE &amp; COMPLIANCE IDENTIFIERS</span>
            </div>
            <p className="mt-2 text-sm text-white/80 max-w-3xl">
              {siteConfig.regulatoryIds.sebiPrincipalPartnerNote} Populate verified registration
              numbers below in <code className="text-[#C9A34A]">src/config/siteConfig.ts</code>{" "}
              prior to commercial launch.
            </p>
            <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              {[
                ["Authorised Person / Franchise Code", siteConfig.regulatoryIds.authorisedPersonCode],
                ["AMFI ARN (If Applicable)", siteConfig.regulatoryIds.amfiArnCode],
                ["Legal Entity CIN / Registration", siteConfig.regulatoryIds.cinOrEntityNumber],
                ["Designated Compliance Contact", siteConfig.regulatoryIds.complianceOfficerName],
                ["Compliance / Grievance Email", siteConfig.regulatoryIds.complianceEmail],
                ["Compliance Helpline", siteConfig.regulatoryIds.compliancePhone],
              ].map(([label, val]) => (
                <div key={label} className="border border-[#213757] bg-[#071528] p-4">
                  <dt className="font-mono-micro text-[#C9A34A]">{label}</dt>
                  <dd className="mt-1.5 text-white/90 text-xs sm:text-sm break-words">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Main Split Anchor Layout (Blueprint FeatureTabRail pattern) */}
      <section className="py-16 border-b border-[#D6DCE5]">
        <div className="tal-shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Left Anchor Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[90px] border border-[#D6DCE5] bg-[#F5F7FA] p-6">
            <span className="font-mono-micro text-[#174EA6]">REGULATORY INDEX</span>
            <nav aria-label="Regulatory Sections" className="mt-4 space-y-1.5">
              {regulatorySections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block border border-[#D6DCE5] bg-white px-4 py-2.5 text-sm font-medium text-[#0B1F3A] hover:border-[#0B1F3A] tal-transition-micro"
                >
                  {sec.label} — {sec.title.split(" ")[0]}
                  {sec.title.split(" ")[1] ? ` ${sec.title.split(" ")[1]}` : ""}
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-5 border-t border-[#D6DCE5] space-y-2.5">
              <p className="font-mono-micro text-[#525B6C]">STATUTORY PORTALS</p>
              <a
                href={siteConfig.urls.scoresPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-mono text-[#174EA6] hover:underline"
              >
                <span>SEBI SCORES 2.0 Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={siteConfig.urls.smartOdrPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-mono text-[#174EA6] hover:underline"
              >
                <span>SMART ODR Conciliation Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>

          {/* Right Detailed Sections */}
          <div className="lg:col-span-8 space-y-8">
            {regulatorySections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 border border-[#D6DCE5] bg-white p-7 md:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7ECF2]">
                  <span className="font-mono-micro text-[#174EA6]">{sec.label}</span>
                  <span className="border border-[#D6DCE5] bg-[#F5F7FA] px-2.5 py-1 font-mono-micro text-[#525B6C]">
                    {sec.statusTag}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-[#0B1F3A]">
                  {sec.title}
                </h2>
                <p className="mt-2 text-base font-medium text-[#252B36]">{sec.summary}</p>

                <div className="mt-4 space-y-3 text-sm md:text-base leading-7 text-[#525B6C]">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {sec.bullets && (
                  <ul className="mt-5 border-t border-[#E7ECF2] pt-5 space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#252B36]">
                        <AlertTriangle
                          className="w-4 h-4 text-[#C9A34A] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            <div className="border border-[#D6DCE5] bg-[#F5F7FA] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#0B1F3A]">
                  Need approved Investor Charter or Risk Disclosure PDFs?
                </p>
                <p className="text-sm text-[#525B6C]">
                  Visit the Downloads hub or reach our compliance contact desk.
                </p>
              </div>
              <Link
                href="/downloads"
                className="bg-[#0B1F3A] text-white px-5 py-3 font-mono-micro hover:bg-[#174EA6] tal-transition-micro shrink-0"
              >
                Go to Downloads →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

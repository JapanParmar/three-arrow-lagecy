import type { Metadata } from "next";
import { AlertTriangle, ExternalLink, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { TornPaperEdge } from "@/components/ScrapbookElements";
import { siteConfig } from "@/config/siteConfig";
import { regulatorySections } from "@/data/regulatory";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Regulatory Information & Investor Charter",
  description:
    "Investor Charter, Grievance Redressal matrix, SEBI SCORES & SMART ODR links, Risk Disclosure, Privacy Policy, and Terms & Conditions for Three Arrows Legacy.",
  path: "/regulatory",
  keywords: ["SEBI Investor Charter", "Grievance Redressal", "Risk Disclosure", "SMART ODR"],
});

export default function RegulatoryPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Regulatory Information", path: "/regulatory" },
  ]);

  return (
    <div className="bg-[#fff3e7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {/* Header */}
      <section className="bg-craft-hero pt-28 md:pt-32 overflow-hidden">
        <div className="craft-shell pb-14 md:pb-20">
          <div className="max-w-3xl">
            <HeroEntrance delay={0}>
              <span className="inline-block rounded-full bg-[#ffffff]/85 border border-[#e1e1e1] px-3.5 py-1 text-xs font-semibold text-[#030302]">
                Compliance &amp; Investor Rights
              </span>
            </HeroEntrance>
            <HeroEntrance delay={0.08}>
              <h1 className="mt-4 craft-heading-lg text-[#030302]">Regulatory Information</h1>
            </HeroEntrance>
            <HeroEntrance delay={0.16}>
              <p className="mt-4 text-[18px] leading-relaxed text-[#41413f]">
                Governance disclosures, SEBI Investor Charter framework, grievance escalation
                channels, risk disclosures, and legal policies for Three Arrows Legacy.
              </p>
            </HeroEntrance>
          </div>
        </div>
        <TornPaperEdge fill="#fff3e7" />
      </section>

      {/* Registration Matrix */}
      <section className="py-12">
        <Reveal className="craft-shell">
          <div className="rounded-[24px] bg-[#030302] text-[#ffffff] p-7 md:p-10 shadow-[var(--shadow-xl)]">
            <div className="flex items-center gap-2 text-[#fde99b]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Franchise &amp; Compliance Identifiers
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[#bebbba] max-w-3xl">
              {siteConfig.regulatoryIds.sebiPrincipalPartnerNote} Contact our compliance desk for
              statutory registration copies or verification queries.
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
                <div
                  key={label}
                  className="rounded-[16px] border border-[#ffffff]/15 bg-[#41413f]/25 p-4"
                >
                  <dt className="text-xs font-semibold text-[#9bd8a9]">{label}</dt>
                  <dd className="mt-1.5 text-[#ffffff]/90 text-xs sm:text-sm break-words">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* Main Split Anchor Layout */}
      <section className="py-12 md:py-20">
        <div className="craft-shell grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Left Anchor Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[96px] rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-xl)]">
            <span className="inline-block rounded-full bg-[#b8caf5]/60 px-3 py-1 text-xs font-semibold text-[#030302]">
              Regulatory Index
            </span>
            <nav aria-label="Regulatory Sections" className="mt-4 space-y-2">
              {regulatorySections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block rounded-[14px] border border-[#e1e1e1] bg-[#f7f7f7] px-4 py-2.5 text-sm font-medium text-[#030302] hover:bg-[#fff3e7] craft-transition"
                >
                  {sec.label} — {sec.title.split(" ")[0]}
                  {sec.title.split(" ")[1] ? ` ${sec.title.split(" ")[1]}` : ""}
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-5 border-t border-[#efefef] space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#41413f]">
                Statutory Portals
              </p>
              <a
                href={siteConfig.urls.scoresPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-semibold text-[#0087ff] hover:underline"
              >
                <span>SEBI SCORES 2.0 Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={siteConfig.urls.smartOdrPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-semibold text-[#0087ff] hover:underline"
              >
                <span>SMART ODR Conciliation Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>

          {/* Right Detailed Sections */}
          <div className="lg:col-span-8 space-y-6">
            {regulatorySections.map((sec, idx) => (
              <Reveal key={sec.id} delayMs={Math.min(idx * 60, 240)}>
                <article
                  id={sec.id}
                  className="scroll-mt-24 rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 md:p-9 shadow-[var(--shadow-xl)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#efefef]">
                    <span className="rounded-full bg-[#9bd8a9]/45 px-3 py-1 text-xs font-semibold text-[#030302]">
                      {sec.label}
                    </span>
                    <span className="rounded-full bg-[#f7f7f7] border border-[#e1e1e1] px-3 py-1 text-xs font-medium text-[#41413f]">
                      {sec.statusTag}
                    </span>
                  </div>

                  <h2 className="mt-4 craft-heading-sm text-[#030302]">{sec.title}</h2>
                  <p className="mt-2 text-base font-medium text-[#030302]">{sec.summary}</p>

                  <div className="mt-4 space-y-3 text-sm md:text-base leading-7 text-[#41413f]">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {sec.bullets && (
                    <ul className="mt-5 border-t border-[#efefef] pt-5 space-y-2.5">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#41413f]">
                          <AlertTriangle
                            className="w-4 h-4 text-[#ff4500] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}

            <div className="rounded-[24px] border border-[#e1e1e1] bg-[#ffffff] p-7 shadow-[var(--shadow-xl)] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-[#030302]">
                    Need approved Investor Charter or Risk Disclosure PDFs?
                  </p>
                  <p className="text-sm text-[#41413f]">
                    Visit the Downloads hub or reach our compliance contact desk.
                  </p>
                </div>
                <Link
                  href="/downloads"
                  className="rounded-full bg-[#030302] text-[#ffffff] px-5 py-3 text-xs font-semibold hover:bg-[#41413f] craft-transition shrink-0"
                >
                  Go to Downloads →
                </Link>
              </div>
              <div className="pt-4 border-t border-[#efefef] text-xs leading-6 text-[#41413f]">
                <strong className="text-[#030302]">Investor Anti-Fraud Reminder:</strong> Never share your Demat TPIN, OTP, or trading password with anyone—including relationship personnel. Always verify contract notes and fund transfers directly against official exchange and depository alerts.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
